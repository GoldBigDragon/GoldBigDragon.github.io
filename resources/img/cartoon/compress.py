#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
image_compressor.py
================================================================================
TinyPNG 스타일 이미지 압축 스크립트

기능 요약
    - 지정한 디렉터리를 재귀 탐색하여 PNG / JPEG / JPG / WEBP / GIF 처리
    - 색상 수 감소(팔레트 양자화) + 인접 색상 병합 + 메타데이터 제거 → 용량 축소
    - GIF / 애니메이션 WEBP: 프레임별로 압축 후, 원본과 동일한 프레임 시간 · 반복
      설정을 유지한 새 애니메이션으로 재구성
    - 배경 제거 옵션:
        * PNG / WEBP  → 배경 영역을 투명(Transparent)으로 교체
        * JPEG / JPG  → 배경 영역을 #FFFFFF(흰색)으로 채움
    - 실행 흐름: (1) 디렉터리 리스팅 → (2) 현재 CPU 유휴도·가용 메모리를 측정해
      워커 수 자동 산정 → (3) asyncio로 프로세스 풀을 비동기 구동하여 병렬 처리.
      처리 중 가용 메모리가 바닥나면 신규 작업 투입을 자동으로 조절(백프레셔)함.

의존성
    pip install pillow numpy
    (선택) pip install scipy    # 배경 제거의 연결영역 판정을 가속(없으면 순수 파이썬 대체)
    (선택) pip install psutil   # CPU/메모리 측정 정확도 향상(없으면 loadavg·sysconf로 대체)

사용법
    1) 아래 "사용자 조정 가능한 전역 변수" 블록에서 값을 수정
    2) python image_compressor.py
"""

import io
import os
import sys
import math
import shutil
import asyncio
from collections import deque
from concurrent.futures import ProcessPoolExecutor

try:
    from PIL import Image, ImageSequence
except ImportError:
    sys.exit("[오류] Pillow가 필요합니다.  설치:  pip install pillow")

try:
    import numpy as np
except ImportError:
    sys.exit("[오류] numpy가 필요합니다.  설치:  pip install numpy")

try:
    from scipy import ndimage          # noqa: F401
    _HAS_SCIPY = True
except ImportError:
    _HAS_SCIPY = False

try:
    import psutil                       # 선택: CPU/메모리 측정 정확도 향상(없으면 자동 대체)
    _HAS_PSUTIL = True
except ImportError:
    _HAS_PSUTIL = False


# =============================================================================
#                     사용자 조정 가능한 전역 변수 (CONFIG)
#           아래 값만 바꾸면 별도 코드 수정 없이 동작을 제어할 수 있습니다.
# =============================================================================

# ---- 입출력 --------------------------------------------------------------
TARGET_DIRECTORY   = "./"   # 압축 대상 루트 디렉터리 (하위 폴더까지 재귀 탐색)
OUTPUT_DIRECTORY   = None          # None → 원본과 같은 위치에 저장
                                   # 경로 지정 → 원본 폴더 구조를 그대로 복제하여 저장
OUTPUT_SUFFIX      = "_min"        # 결과 파일에 붙일 접미사 (예: photo.png → photo_min.png)
OVERWRITE_ORIGINAL = True         # True → 원본을 결과로 덮어씀 (접미사·출력폴더 무시, 주의!)
SKIP_IF_LARGER     = True          # 압축 결과가 원본보다 크면 원본을 그대로 유지

# ---- 색상 수 감소(양자화) -------------------------------------------------
ENABLE_COLOR_QUANTIZATION = True
MAX_COLORS         = 512           # 최종 팔레트 최대 색상 수 (2~256). 작을수록 용량↓, 품질↓
QUANTIZATION_METHOD = "MEDIANCUT"  # MEDIANCUT / MAXCOVERAGE / FASTOCTREE / LIBIMAGEQUANT
ENABLE_DITHERING   = False         # True → 밴딩 완화(품질↑) 하지만 파일 크기↑

# ---- 인접 색상 병합 (Adjacent Color Merging) ------------------------------
# 색 공간(0~255)을 이 값 크기의 격자로 양자화하여 "비슷한 색"을 하나로 합칩니다.
# 값이 클수록 더 많은 인접 색이 병합됨 → 압축률↑, 디테일↓  (0 또는 1 이면 병합 안 함)
#   예)  8  → 미세한 그라데이션 정리(권장 시작값)
#       16 → 눈에 띄게 색이 단순화
#       32 → 포스터라이즈 느낌(강한 압축)
ENABLE_COLOR_MERGE   = True
COLOR_MERGE_THRESHOLD = 4

# ---- 리사이즈 (선택) ------------------------------------------------------
ENABLE_RESIZE = False              # True → 아래 최대 해상도를 넘으면 비율 유지 축소
MAX_WIDTH     = 1280
MAX_HEIGHT    = 1800

# ---- 포맷별 저장 품질 -----------------------------------------------------
JPEG_QUALITY      = 82             # JPEG 품질 (0~100)
JPEG_PROGRESSIVE  = True           # 프로그레시브 JPEG(웹에서 점진 로딩, 보통 더 작음)
PNG_COMPRESS_LEVEL = 9             # PNG zlib 압축 레벨 (0~9, 클수록 작지만 느림)
WEBP_QUALITY      = 80             # WEBP 품질 (0~100)
WEBP_METHOD       = 6              # WEBP 인코딩 노력 (0~6, 클수록 느리지만 작음)
WEBP_LOSSLESS     = False          # True → WEBP 무손실 저장

# ---- 메타데이터 -----------------------------------------------------------
STRIP_METADATA = True              # EXIF / ICC / 텍스트 청크 등 부가정보 제거

# ---- 배경 제거 ------------------------------------------------------------
ENABLE_BACKGROUND_REMOVAL = False  # True → 배경 영역 제거(PNG/WEBP 투명, JPEG 흰색)
BG_TOLERANCE       = 30            # 배경 색으로 볼 색상 허용 오차(0~255). 클수록 넓게 제거
BG_CORNER_PATCH    = 5             # 네 모서리에서 배경색을 추정할 때 참조할 픽셀 크기(px)
BG_FILL_COLOR_JPEG = (255, 255, 255)  # JPEG 배경 채움 색 (#FFFFFF)

# ---- GIF / 애니메이션 -----------------------------------------------------
GIF_OPTIMIZE          = True       # GIF 저장 시 Pillow 내부 최적화 사용
GIF_ALPHA_THRESHOLD   = 128        # 이 값보다 알파가 작은 픽셀을 GIF 투명으로 처리
DEFAULT_FRAME_DURATION = 100       # 프레임 재생 시간 정보가 없을 때 기본값(ms)

# ---- 성능 / 워커 자동 스케일링 -------------------------------------------
# 실행 시점의 CPU 유휴도와 사용 가능한 메모리를 측정하여 워커 수를 자동 산정합니다.
AUTO_SCALE_WORKERS = True          # True → CPU·메모리 기반 자동 산정 / False → MANUAL_WORKERS 사용
MANUAL_WORKERS     = 4             # AUTO_SCALE_WORKERS=False 일 때 사용할 고정 워커 수
MAX_WORKERS_LIMIT  = None          # 자동 산정 결과의 상한 (None → 상한 없음)

CPU_USAGE_FRACTION = 0.85          # "현재 유휴 코어" 중 사용할 비율 (0~1). 클수록 공격적
MEMORY_USAGE_FRACTION = 0.70       # "사용 가능 메모리" 중 워커에 배정할 비율 (0~1)
MEMORY_ESTIMATE_MULTIPLIER = 1.0   # 이미지 1장 처리 시 예상 피크 메모리에 곱할 안전계수
MIN_MEMORY_FLOOR_MB = 512          # 처리 중 가용 메모리가 이 값 미만이면 신규 작업 투입을 잠시 보류
                                   #   (백프레셔). 0 이면 비활성화.

VERBOSE     = True                 # 파일별 진행 상황 출력

# ---- 대상 확장자 ----------------------------------------------------------
SUPPORTED_EXTS = (".png", ".jpg", ".jpeg", ".webp", ".gif")

# =============================================================================
#                    (이하 구현부 — 일반적으로 수정 불필요)
# =============================================================================

# --- Pillow 버전 호환용 상수 매핑 -------------------------------------------
try:
    _RESAMPLE_LANCZOS = Image.Resampling.LANCZOS
except AttributeError:                     # 구버전 Pillow
    _RESAMPLE_LANCZOS = Image.LANCZOS       # type: ignore[attr-defined]


def _quant_const(name, default):
    try:
        return getattr(Image.Quantize, name)
    except Exception:
        return default


_QUANT_METHODS = {
    "MEDIANCUT":     _quant_const("MEDIANCUT", 0),
    "MAXCOVERAGE":   _quant_const("MAXCOVERAGE", 1),
    "FASTOCTREE":    _quant_const("FASTOCTREE", 2),
    "LIBIMAGEQUANT": _quant_const("LIBIMAGEQUANT", 3),
}

try:
    _DITHER_NONE = Image.Dither.NONE
    _DITHER_FS = Image.Dither.FLOYDSTEINBERG
except AttributeError:                     # 구버전 Pillow
    _DITHER_NONE = Image.NONE               # type: ignore[attr-defined]
    _DITHER_FS = Image.FLOYDSTEINBERG       # type: ignore[attr-defined]


# --- 작은 유틸 --------------------------------------------------------------
def _human(n):
    """바이트 → 사람이 읽기 쉬운 문자열."""
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024 or unit == "GB":
            return f"{n:,.1f}{unit}" if unit != "B" else f"{n:,}B"
        n /= 1024


def iter_image_files(root):
    """root 하위(재귀)에서 지원 확장자 파일 경로를 순차 반환."""
    suffix_stem = OUTPUT_SUFFIX and not OVERWRITE_ORIGINAL and OUTPUT_DIRECTORY is None
    for dirpath, _dirs, files in os.walk(root):
        for name in files:
            stem, ext = os.path.splitext(name)
            if ext.lower() not in SUPPORTED_EXTS:
                continue
            # 이전 실행이 만든 결과물(_suffix)을 다시 처리하지 않도록 건너뜀
            if suffix_stem and OUTPUT_SUFFIX and stem.endswith(OUTPUT_SUFFIX):
                continue
            yield os.path.join(dirpath, name)


def _quantize(img, colors, method, dither):
    """Pillow 버전 차이(quantize dither 인자)까지 흡수한 안전 양자화."""
    try:
        return img.quantize(colors=colors, method=method, dither=dither)
    except TypeError:
        return img.quantize(colors=colors, method=method)


# --- 색상 처리 --------------------------------------------------------------
def merge_adjacent_colors(rgb_arr, threshold):
    """색 공간을 threshold 크기의 격자로 반올림하여 인접(유사) 색을 병합."""
    if not threshold or threshold <= 1:
        return rgb_arr
    t = float(threshold)
    merged = np.round(rgb_arr.astype(np.float32) / t) * t
    return np.clip(merged, 0, 255).astype(np.uint8)


def reduce_colors(img):
    """인접 색 병합 + 팔레트 양자화. 알파가 있으면 유지한다.
    반환: 알파 있으면 'RGBA', 없으면 'P'(팔레트) 이미지."""
    if not (ENABLE_COLOR_MERGE or ENABLE_COLOR_QUANTIZATION):
        return img

    has_alpha = (img.mode in ("RGBA", "LA")
                 or (img.mode == "P" and "transparency" in img.info))
    if has_alpha:
        src = img.convert("RGBA")
        alpha = src.getchannel("A")
        rgb = np.asarray(src.convert("RGB"))
    else:
        rgb = np.asarray(img.convert("RGB"))
        alpha = None

    if ENABLE_COLOR_MERGE:
        rgb = merge_adjacent_colors(rgb, COLOR_MERGE_THRESHOLD)

    out = Image.fromarray(rgb, "RGB")

    if ENABLE_COLOR_QUANTIZATION:
        method = _QUANT_METHODS.get(QUANTIZATION_METHOD.upper(), _QUANT_METHODS["MEDIANCUT"])
        dither = _DITHER_FS if ENABLE_DITHERING else _DITHER_NONE
        colors = max(2, min(256, MAX_COLORS))
        out = _quantize(out, colors, method, dither)   # 'P' 모드

    if alpha is not None:
        out = out.convert("RGBA")
        out.putalpha(alpha)          # 원본 알파를 그대로 복원
    return out


# --- 배경 제거 --------------------------------------------------------------
def _estimate_background_color(rgb_uint8):
    """네 모서리 픽셀을 표본으로 가장 흔한 색을 배경색으로 추정."""
    h, w = rgb_uint8.shape[:2]
    p = max(1, min(BG_CORNER_PATCH, h // 2, w // 2))
    corners = [
        rgb_uint8[:p, :p], rgb_uint8[:p, w - p:],
        rgb_uint8[h - p:, :p], rgb_uint8[h - p:, w - p:],
    ]
    pixels = np.concatenate([c.reshape(-1, 3) for c in corners], axis=0)
    colors, counts = np.unique(pixels, axis=0, return_counts=True)
    return tuple(int(v) for v in colors[counts.argmax()])


def _connected_border_mask(similar):
    """'배경색과 유사' 마스크 중, 이미지 테두리와 연결된 영역만 남긴다.
    (내부에 우연히 같은 색이 있어도 배경으로 오인 제거하지 않기 위함)"""
    if not similar.any():
        return similar
    if _HAS_SCIPY:
        labeled, _n = ndimage.label(similar)
        border = np.concatenate([
            labeled[0, :], labeled[-1, :], labeled[:, 0], labeled[:, -1]
        ])
        keep = {int(v) for v in np.unique(border) if v != 0}
        if not keep:
            return np.zeros_like(similar)
        return np.isin(labeled, list(keep))

    # scipy 미설치 시: 테두리 시드 BFS 플러드필
    h, w = similar.shape
    visited = np.zeros_like(similar)
    dq = deque()
    for x in range(w):
        if similar[0, x]:
            dq.append((0, x))
        if similar[h - 1, x]:
            dq.append((h - 1, x))
    for y in range(h):
        if similar[y, 0]:
            dq.append((y, 0))
        if similar[y, w - 1]:
            dq.append((y, w - 1))
    while dq:
        y, x = dq.popleft()
        if visited[y, x] or not similar[y, x]:
            continue
        visited[y, x] = True
        if y > 0:
            dq.append((y - 1, x))
        if y < h - 1:
            dq.append((y + 1, x))
        if x > 0:
            dq.append((y, x - 1))
        if x < w - 1:
            dq.append((y, x + 1))
    return visited


def remove_background(img, target_is_jpeg):
    """배경(테두리 연결 영역)을 제거. JPEG→흰색 채움, 그 외→투명 처리."""
    rgb_i16 = np.asarray(img.convert("RGB"), dtype=np.int16)
    bg = _estimate_background_color(rgb_i16.astype(np.uint8))
    diff = np.abs(rgb_i16 - np.array(bg, dtype=np.int16))
    similar = np.all(diff <= BG_TOLERANCE, axis=-1)
    mask = _connected_border_mask(similar)      # True = 배경

    if target_is_jpeg:
        out = np.asarray(img.convert("RGB")).copy()
        out[mask] = np.array(BG_FILL_COLOR_JPEG, dtype=np.uint8)
        return Image.fromarray(out, "RGB")
    else:
        rgba = np.asarray(img.convert("RGBA")).copy()
        rgba[mask, 3] = 0
        return Image.fromarray(rgba, "RGBA")


# --- 기타 변환 --------------------------------------------------------------
def _resize_keep_ratio(img, max_w, max_h):
    w, h = img.size
    if w <= max_w and h <= max_h:
        return img
    ratio = min(max_w / w, max_h / h)
    new = (max(1, int(w * ratio)), max(1, int(h * ratio)))
    return img.resize(new, _RESAMPLE_LANCZOS)


def _flatten_to_rgb(img, bg):
    """알파를 배경색 위에 합성하여 불투명 RGB로 만든다(JPEG용)."""
    img = img.convert("RGBA")
    background = Image.new("RGBA", img.size, tuple(bg) + (255,))
    background.alpha_composite(img)
    return background.convert("RGB")


# --- 정지 이미지 파이프라인 -------------------------------------------------
def optimize_still_image(img, ext):
    target_is_jpeg = ext in (".jpg", ".jpeg")

    if ENABLE_RESIZE:
        img = _resize_keep_ratio(img, MAX_WIDTH, MAX_HEIGHT)

    if ENABLE_BACKGROUND_REMOVAL:
        img = remove_background(img, target_is_jpeg)

    # JPEG은 알파를 지원하지 않으므로 배경색 위에 평탄화
    if target_is_jpeg and img.mode in ("RGBA", "LA", "P"):
        img = _flatten_to_rgb(img, BG_FILL_COLOR_JPEG)

    img = reduce_colors(img)

    if target_is_jpeg and img.mode != "RGB":
        img = img.convert("RGB")
    return img


def _save_still_to(img, fileobj, ext):
    """정지 이미지를 file-like 객체에 포맷별 옵션으로 저장(메타데이터 제거 포함)."""
    if STRIP_METADATA:
        img.info = {}     # EXIF/ICC/텍스트 청크 등 제거

    if ext in (".jpg", ".jpeg"):
        img.convert("RGB").save(
            fileobj, format="JPEG",
            quality=JPEG_QUALITY, optimize=True, progressive=JPEG_PROGRESSIVE,
        )
    elif ext == ".png":
        img.save(fileobj, format="PNG", optimize=True, compress_level=PNG_COMPRESS_LEVEL)
    elif ext == ".webp":
        if img.mode == "P":
            img = img.convert("RGBA" if "transparency" in img.info else "RGB")
        img.save(
            fileobj, format="WEBP",
            quality=WEBP_QUALITY, method=WEBP_METHOD, lossless=WEBP_LOSSLESS,
        )
    else:
        img.save(fileobj, format=(img.format or "PNG"))


# --- 애니메이션(GIF / 애니 WEBP) --------------------------------------------
def _read_animation(im):
    """프레임(RGBA)·재생시간·반복 정보를 원본 그대로 수집.
    주의: WEBP는 각 프레임을 load() 한 뒤에야 info['duration']가 채워지므로
          프레임별로 seek + load 를 명시적으로 수행한다(GIF/WEBP 모두 안전)."""
    frames, durations, disposals = [], [], []
    loop = im.info.get("loop", 0)
    n = getattr(im, "n_frames", 1)
    for i in range(n):
        im.seek(i)
        im.load()
        durations.append(int(im.info.get("duration", DEFAULT_FRAME_DURATION)))
        disposals.append(int(im.info.get("disposal", 2)))
        frames.append(im.convert("RGBA"))        # 부분 프레임을 전체 프레임으로 합성
    return frames, durations, disposals, loop


def _prepare_gif_frame(rgba):
    """RGBA 프레임을 GIF용 'P'(팔레트) 프레임으로. 필요 시 투명 인덱스 예약."""
    colors = max(2, min(256, MAX_COLORS))
    rgb = np.asarray(rgba.convert("RGB"))
    if ENABLE_COLOR_MERGE:
        rgb = merge_adjacent_colors(rgb, COLOR_MERGE_THRESHOLD)
    base = Image.fromarray(rgb, "RGB")

    alpha = np.asarray(rgba.getchannel("A"))
    transparent = alpha < GIF_ALPHA_THRESHOLD
    need_trans = bool(transparent.any())

    method = _QUANT_METHODS.get(QUANTIZATION_METHOD.upper(), _QUANT_METHODS["MEDIANCUT"])
    dither = _DITHER_FS if ENABLE_DITHERING else _DITHER_NONE
    n = max(2, colors - 1) if need_trans else colors
    pal = _quantize(base, n, method, dither)     # 'P'

    if not need_trans:
        return pal

    idx = np.asarray(pal).copy()
    trans_index = n                              # 다음 빈 팔레트 인덱스를 투명으로 사용
    idx[transparent] = trans_index
    out = Image.fromarray(idx.astype(np.uint8), "P")
    palette = pal.getpalette() or []
    # 팔레트 길이를 (trans_index+1)*3 이상으로 보장
    if len(palette) < (trans_index + 1) * 3:
        palette = palette + [0] * ((trans_index + 1) * 3 - len(palette))
    out.putpalette(palette)
    out.info["transparency"] = trans_index
    return out


def _save_animation_to(im, fileobj, ext):
    frames, durations, disposals, loop = _read_animation(im)

    if ext == ".gif":
        gif_frames = [_prepare_gif_frame(f) for f in frames]
        first, rest = gif_frames[0], gif_frames[1:]
        save_kwargs = dict(
            format="GIF", save_all=True, append_images=rest,
            duration=durations, loop=loop, disposal=2, optimize=GIF_OPTIMIZE,
        )
        if "transparency" in first.info:
            save_kwargs["transparency"] = first.info["transparency"]
        first.save(fileobj, **save_kwargs)

    else:  # 애니메이션 WEBP (알파 전체 지원)
        webp_frames = [reduce_colors(f).convert("RGBA") for f in frames]
        first, rest = webp_frames[0], webp_frames[1:]
        first.save(
            fileobj, format="WEBP", save_all=True, append_images=rest,
            duration=durations, loop=loop,
            quality=WEBP_QUALITY, method=WEBP_METHOD, lossless=WEBP_LOSSLESS,
            minimize_size=True,
        )


# --- 출력 경로 --------------------------------------------------------------
def _output_path_for(src, ext):
    if OVERWRITE_ORIGINAL:
        return src
    if OUTPUT_DIRECTORY:
        rel = os.path.relpath(src, TARGET_DIRECTORY)
        base = os.path.join(OUTPUT_DIRECTORY, rel)
    else:
        base = src
    root, e = os.path.splitext(base)
    out = f"{root}{OUTPUT_SUFFIX}{e}"
    # 접미사·출력폴더가 없어 원본과 동일해지면 실수로 덮어쓰지 않도록 강제 접미사
    if out == src:
        out = f"{root}_min{e}"
    return out


# --- 파일 단위 처리 ---------------------------------------------------------
def process_file(path):
    ext = os.path.splitext(path)[1].lower()
    out_path = _output_path_for(path, ext)
    result = {"path": path, "out_path": out_path,
              "status": "ok", "original": 0, "new": 0, "error": ""}
    try:
        result["original"] = os.path.getsize(path)
        buf = io.BytesIO()
        with Image.open(path) as im:
            im.load()
            animated = (getattr(im, "is_animated", False)
                        and getattr(im, "n_frames", 1) > 1
                        and ext in (".gif", ".webp"))
            if animated:
                _save_animation_to(im, buf, ext)
            else:
                out_img = optimize_still_image(im, ext)
                _save_still_to(out_img, buf, ext)

        data = buf.getvalue()
        result["new"] = len(data)

        # 압축이 오히려 커진 경우 → 원본 유지
        if SKIP_IF_LARGER and result["new"] >= result["original"]:
            result["status"] = "skipped"
            result["new"] = result["original"]
            if not OVERWRITE_ORIGINAL and out_path != path:
                os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)
                shutil.copy2(path, out_path)
            return result

        os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)
        with open(out_path, "wb") as f:
            f.write(data)
        return result

    except Exception as e:  # noqa: BLE001 - 개별 파일 실패가 전체를 멈추지 않도록
        result["status"] = "error"
        result["error"] = f"{type(e).__name__}: {e}"
        return result


# --- 요약 출력 --------------------------------------------------------------
def _print_summary(results):
    ok = [r for r in results if r["status"] == "ok"]
    skipped = [r for r in results if r["status"] == "skipped"]
    errors = [r for r in results if r["status"] == "error"]

    handled = ok + skipped
    total_o = sum(r["original"] for r in handled)
    total_n = sum(r["new"] for r in handled)
    saved = total_o - total_n
    pct = (saved / total_o * 100) if total_o else 0.0

    print("\n" + "=" * 64)
    print(" 압축 요약")
    print("=" * 64)
    print(f"  처리 완료 : {len(ok):>5} 개")
    print(f"  건너뜀    : {len(skipped):>5} 개 (압축 시 오히려 커져 원본 유지)")
    print(f"  오류      : {len(errors):>5} 개")
    print(f"  원본 총합 : {_human(total_o)}")
    print(f"  결과 총합 : {_human(total_n)}")
    print(f"  절감량    : {_human(saved)}  ({pct:.1f}%)")

    if ok:
        top = sorted(ok, key=lambda r: r["original"] - r["new"], reverse=True)[:5]
        print("\n  절감 상위 파일:")
        for r in top:
            d = r["original"] - r["new"]
            p = (d / r["original"] * 100) if r["original"] else 0
            print(f"    {os.path.basename(r['path'])}: "
                  f"{_human(r['original'])} → {_human(r['new'])} (-{p:.0f}%)")

    if errors:
        print("\n  오류 파일:")
        for r in errors:
            print(f"    {r['path']}  →  {r['error']}")
    print("=" * 64)


# =============================================================================
#              워커 자동 스케일링 (CPU/메모리 측정) + 비동기 실행
# =============================================================================

# 워커 프로세스로 그대로 전파할 CONFIG 키 목록
# (fork/spawn 어느 방식이든 부모의 '현재' 설정값을 워커가 동일하게 사용하도록 함)
_CONFIG_KEYS = (
    "TARGET_DIRECTORY", "OUTPUT_DIRECTORY", "OUTPUT_SUFFIX", "OVERWRITE_ORIGINAL",
    "SKIP_IF_LARGER", "ENABLE_COLOR_QUANTIZATION", "MAX_COLORS", "QUANTIZATION_METHOD",
    "ENABLE_DITHERING", "ENABLE_COLOR_MERGE", "COLOR_MERGE_THRESHOLD", "ENABLE_RESIZE",
    "MAX_WIDTH", "MAX_HEIGHT", "JPEG_QUALITY", "JPEG_PROGRESSIVE", "PNG_COMPRESS_LEVEL",
    "WEBP_QUALITY", "WEBP_METHOD", "WEBP_LOSSLESS", "STRIP_METADATA",
    "ENABLE_BACKGROUND_REMOVAL", "BG_TOLERANCE", "BG_CORNER_PATCH", "BG_FILL_COLOR_JPEG",
    "GIF_OPTIMIZE", "GIF_ALPHA_THRESHOLD", "DEFAULT_FRAME_DURATION",
    "VERBOSE", "SUPPORTED_EXTS",
)


def _collect_config():
    g = globals()
    return {k: g[k] for k in _CONFIG_KEYS if k in g}


def _init_worker(config):
    """워커 프로세스 시작 시 부모의 현재 설정을 주입."""
    globals().update(config)


# --- 시스템 자원 측정 -------------------------------------------------------
def _available_memory_bytes():
    """현재 사용 가능한 물리 메모리(bytes). 측정 불가 시 None."""
    if _HAS_PSUTIL:
        try:
            return int(psutil.virtual_memory().available)
        except Exception:
            pass
    try:                                   # POSIX (Linux/macOS)
        return os.sysconf("SC_PAGE_SIZE") * os.sysconf("SC_AVPHYS_PAGES")
    except (ValueError, AttributeError, OSError):
        pass
    try:                                   # Linux /proc
        with open("/proc/meminfo") as f:
            for line in f:
                if line.startswith("MemAvailable:"):
                    return int(line.split()[1]) * 1024
    except OSError:
        pass
    return None


def _cpu_capacity():
    """(전체 논리코어 수, 현재 유휴로 추정되는 코어 수)."""
    total = os.cpu_count() or 1
    if _HAS_PSUTIL:
        try:
            busy = psutil.cpu_percent(interval=0.15) / 100.0
            return total, max(1, int(round(total * (1.0 - busy))))
        except Exception:
            pass
    try:                                   # Unix load average(1분)
        load1 = os.getloadavg()[0]
        return total, max(1, int(round(total - load1)))
    except (OSError, AttributeError):
        return total, total


def _under_memory_floor(floor_bytes):
    if not floor_bytes:
        return False
    avail = _available_memory_bytes()
    if avail is None:                      # 측정 불가 시 백프레셔 비활성
        return False
    return avail < floor_bytes


# --- 디렉터리 리스팅 & 메모리 추정 -----------------------------------------
def list_image_files(root):
    """대상 파일을 나열하고 헤더만 읽어 해상도·프레임 수·크기를 수집(전체 디코드 X)."""
    items = []
    for path in iter_image_files(root):
        info = {"path": path, "w": 0, "h": 0, "frames": 1, "size": 0, "error": ""}
        try:
            info["size"] = os.path.getsize(path)
            with Image.open(path) as im:
                info["w"], info["h"] = im.size
                info["frames"] = int(getattr(im, "n_frames", 1))
        except Exception as e:             # 손상 파일 등은 처리 단계에서 오류로 집계
            info["error"] = f"{type(e).__name__}: {e}"
        items.append(info)
    return items


def _estimate_peak_bytes(w, h, frames):
    """이미지 1장 처리 시 예상 피크 메모리(bytes) 근사치."""
    px = max(1, w) * max(1, h)
    still = px * 4 * 6                      # 디코드 + numpy 중간 사본 여유분
    if frames and frames > 1:              # 애니메이션: 전 프레임 RGBA 상주 + 처리 여유
        return px * 4 * frames + still
    return still


def compute_worker_count(items):
    """현재 CPU 유휴도와 가용 메모리를 바탕으로 워커 수를 산정."""
    cpu_total, cpu_free = _cpu_capacity()
    cpu_workers = max(1, int(math.floor(cpu_free * CPU_USAGE_FRACTION)))

    mem_avail = _available_memory_bytes()
    valid = [it for it in items if it.get("w")]
    if mem_avail and valid:
        peak = max(_estimate_peak_bytes(it["w"], it["h"], it["frames"]) for it in valid)
        peak = int(peak * MEMORY_ESTIMATE_MULTIPLIER)
        peak = max(peak, 64 * 1024 * 1024)          # 하한 64MB (과도한 병렬 방지)
        budget = int(mem_avail * MEMORY_USAGE_FRACTION)
        mem_workers = max(1, budget // peak)
    else:
        mem_workers = cpu_workers                    # 메모리 측정 불가 → CPU 기준만
        peak = None

    workers = max(1, min(cpu_workers, mem_workers, len(items)))
    if MAX_WORKERS_LIMIT:
        workers = min(workers, MAX_WORKERS_LIMIT)

    info = dict(cpu_total=cpu_total, cpu_free=cpu_free, cpu_workers=cpu_workers,
                mem_avail=mem_avail, per_worker_peak=peak,
                mem_workers=mem_workers, workers=workers)
    return workers, info


# --- 비동기 실행 (프로세스 풀 오케스트레이션) -------------------------------
async def _run_async(paths, workers, mem_floor_bytes):
    """asyncio로 프로세스 풀을 구동. 진행 중 작업 수를 workers 이하로 유지하고,
    가용 메모리가 바닥(MIN_MEMORY_FLOOR_MB) 미만이면 신규 투입을 잠시 보류(백프레셔)."""
    loop = asyncio.get_running_loop()
    total = len(paths)
    results, pending = [], set()
    idx = done_count = 0
    config = _collect_config()

    with ProcessPoolExecutor(max_workers=workers,
                             initializer=_init_worker, initargs=(config,)) as pool:

        def submit_next():
            nonlocal idx
            if idx >= total:
                return False
            pending.add(loop.run_in_executor(pool, process_file, paths[idx]))
            idx += 1
            return True

        for _ in range(workers):                    # 초기 채움
            if not submit_next():
                break

        while pending:
            done, pending = await asyncio.wait(pending, return_when=asyncio.FIRST_COMPLETED)
            for fut in done:
                r = fut.result()
                results.append(r)
                done_count += 1
                if VERBOSE:
                    _progress_line(done_count, total, r)
            # 리필: 메모리 여유가 있을 때만 추가. 단, 진행 중 작업이 0이면 무조건 1개 투입.
            while len(pending) < workers and idx < total:
                if pending and _under_memory_floor(mem_floor_bytes):
                    break
                if not submit_next():
                    break
    return results


# --- 엔트리포인트 -----------------------------------------------------------
def main():
    root = TARGET_DIRECTORY
    if not os.path.isdir(root):
        sys.exit(f"[오류] 디렉터리를 찾을 수 없습니다: {root}")

    # [1/3] 디렉터리 리스팅
    print(f"[1/3] '{root}' 리스팅 중...")
    items = list_image_files(root)
    if not items:
        print("처리할 이미지가 없습니다.")
        return
    total_bytes = sum(it["size"] for it in items)
    valid = [it for it in items if it.get("w")]
    biggest = max(valid, key=lambda it: it["w"] * it["h"], default=None)
    line = f"      파일 {len(items)}개 · 합계 {_human(total_bytes)}"
    if biggest:
        line += (f" · 최대 {biggest['w']}x{biggest['h']}"
                 f" ({os.path.basename(biggest['path'])})")
    print(line)

    # [2/3] 현재 자원 수준에 맞춰 워커 수 산정
    print("[2/3] CPU·메모리 측정 후 워커 수 산정 중...")
    if AUTO_SCALE_WORKERS:
        workers, info = compute_worker_count(items)
        mem_txt = _human(info["mem_avail"]) if info["mem_avail"] else "측정불가"
        peak_txt = _human(info["per_worker_peak"]) if info["per_worker_peak"] else "-"
        print(f"      CPU {info['cpu_total']}코어(유휴≈{info['cpu_free']}) "
              f"→ CPU기준 {info['cpu_workers']}")
        print(f"      가용메모리 {mem_txt} (장당 피크≈{peak_txt}) "
              f"→ 메모리기준 {info['mem_workers']}")
        print(f"      → 최종 워커 {workers}  "
              f"[psutil {'O' if _HAS_PSUTIL else 'X'} · scipy {'O' if _HAS_SCIPY else 'X'}]")
    else:
        workers = max(1, min(MANUAL_WORKERS, len(items)))
        print(f"      수동 설정 워커 {workers}")

    # [3/3] 처리
    print(f"[3/3] 처리 시작 (워커 {workers})")
    mem_floor = MIN_MEMORY_FLOOR_MB * 1024 * 1024 if MIN_MEMORY_FLOOR_MB else 0
    total = len(items)

    if workers <= 1:                        # IPC 오버헤드 없이 순차 처리
        results = []
        for i, it in enumerate(items, 1):
            r = process_file(it["path"])
            results.append(r)
            if VERBOSE:
                _progress_line(i, total, r)
    else:                                   # asyncio 기반 프로세스 풀
        paths = [it["path"] for it in items]
        results = asyncio.run(_run_async(paths, workers, mem_floor))

    _print_summary(results)


def _progress_line(i, total, r):
    tag = {"ok": "OK   ", "skipped": "SKIP ", "error": "ERR  "}[r["status"]]
    if r["status"] == "ok":
        d = r["original"] - r["new"]
        p = (d / r["original"] * 100) if r["original"] else 0
        info = f"{_human(r['original'])} → {_human(r['new'])} (-{p:.0f}%)"
    elif r["status"] == "skipped":
        info = "원본 유지"
    else:
        info = r["error"]
    print(f"[{i:>4}/{total}] {tag} {os.path.basename(r['path'])}  {info}")


if __name__ == "__main__":
    main()