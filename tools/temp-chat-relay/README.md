# 임시 채팅방 전송 중계(Cloudflare Worker) 배포 방법

ntfy.sh는 2026-12-16부터 다른 사이트의 웹 페이지가 브라우저에서 직접 메시지를 게시하는 요청을 403으로 거부합니다. 구독(수신)은 계속 허용됩니다. 이 Worker는 브라우저 대신 서버에서 ntfy.sh로 게시합니다.

- 참고: https://blog.ntfy.sh/2026/12/16/abuse-cross-site-publishing/
- 참고: https://github.com/binwiederhier/ntfy/issues/2324

## 1. Worker 만들기

1. https://dash.cloudflare.com 에 로그인합니다(계정이 없으면 무료로 가입).
2. 왼쪽 메뉴에서 **Workers & Pages**를 누르고 **Create** 버튼을 누릅니다.
3. **Start with Hello World!**(또는 Create Worker)를 고릅니다.
4. 이름을 `gbd-chat-relay`로 입력하고 **Deploy**를 누릅니다.

## 2. 코드 붙여 넣기

1. 배포가 끝나면 **Edit code**를 누릅니다.
2. 편집기의 기존 코드를 모두 지우고 `worker.js` 내용을 그대로 붙여 넣습니다.
3. 오른쪽 위 **Deploy**를 누릅니다.

## 3. 주소 전달

배포된 주소(예: `https://gbd-chat-relay.<계정이름>.workers.dev`)를 복사해 스레드에 보내 주세요. `temp-chat.r12.js`의 `RELAY` 값에 넣으면 전송이 다시 동작합니다.

## 동작 방식

- `https://goldbigdragon.github.io`(그리고 로컬 테스트용 `http://localhost`)에서 온 요청만 받습니다.
- 주제 이름 형식(`gbd` + 16진수 40자)과 암호문 형식을 검사한 뒤 ntfy.sh로 전달합니다. 3,500자를 넘는 메시지는 첨부 파일 형태로 보냅니다.
- 무료 플랜 한도는 하루 100,000건입니다.
