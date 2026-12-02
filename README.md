# 한국의 美 — The Beauty of Korea

코드로 실시간으로 그리는 100초 모션그래픽입니다. 영상 파일 없이 브라우저가 매 프레임 직접 그립니다.

- `app.html` 에 그림 코드와 자막이 들어 있습니다 (약 70KB).
- `soundtrack-<해시>.m4a` 는 배경음악과 종소리를 미리 섞어 둔 완성 음원입니다. 내용이 바뀌면 파일 이름도 바뀌므로 브라우저가 안전하게 재사용합니다.
- `index.html` 은 브라우저 캐시를 건너뛰고 항상 최신 `app.html` 을 불러오는 작은 로더입니다. 내용 수정은 `app.html` 에만 하면 됩니다.
- `main` 브랜치에 올리면 GitHub Actions가 GitHub Pages로 자동 배포합니다.

## 처음 한 번만 할 일
저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿔 주세요.

## 보는 방법
- 화면이나 ▶ 를 누르면 전체화면으로 재생됩니다 (F 키 / ⛶ 버튼으로 전환).
- 휴대폰은 가로로 돌려서 보시면 화면을 꽉 채웁니다.

## 일월오봉도 버전
- `irworobongdo/` 폴더: 같은 영상에서 2번 일월오봉도 장면만 실제 병풍을 참고한 새 그림으로 바꾼 버전입니다.
- 주소: https://outofcys-ai.github.io/beauty-of-korea/irworobongdo/
- 음원은 위 폴더의 `soundtrack-*.m4a` 를 함께 씁니다.
