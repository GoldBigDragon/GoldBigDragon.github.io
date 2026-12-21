/** 원본(kr) 외 언어로 만화를 볼 때 AI 번역 안내 문구를 표시한다. */
(function () {
  "use strict";

  GBD.I18N.cxAiNote = {
    en: "This comic was translated with AI, so some meaning may not come across fully.",
    kr: "AI 번역을 진행하여, 의미가 온전히 전달 되지 않을 수도 있습니다.",
    jp: "AIで翻訳しているため、意味が正しく伝わらない場合があります。",
    cn: "本漫画由AI翻译，可能无法完整传达原意。",
    ru: "Комикс переведён с помощью ИИ, поэтому смысл может передаваться не полностью."
  };

  function apply() {
    const hide = GBD.getLang() === "kr";
    const text = hide ? "" : GBD.t("cxAiNote");
    for (const id of ["seriesAiNote", "readerAiNote"]) {
      const el = document.getElementById(id);
      if (el) { el.hidden = hide; el.textContent = text; }
    }
  }

  document.addEventListener("gbd:lang", apply);
  apply();
})();
