// 홈 화면 설치를 위한 최소 서비스 워커입니다. 내용을 저장하지 않으므로 항상 최신 화면을 받습니다.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
