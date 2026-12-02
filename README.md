# 한국의 美 — The Beauty of Korea

코드로 실시간으로 그리는 100초 모션그래픽입니다. 영상 파일 없이 브라우저가 매 프레임 직접 그립니다.

- `app.html` 에 그림 코드, 배경음악, 종소리가 모두 들어 있습니다.
- `index.html` 은 브라우저 캐시를 건너뛰고 항상 최신 `app.html` 을 불러오는 작은 로더입니다. 내용 수정은 `app.html` 에만 하면 됩니다.
- `main` 브랜치에 올리면 GitHub Actions가 GitHub Pages로 자동 배포합니다.

## 처음 한 번만 할 일
저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿔 주세요.

## 보는 방법
- 화면이나 ▶ 를 누르면 전체화면으로 재생됩니다 (F 키 / ⛶ 버튼으로 전환).
- 휴대폰은 가로로 돌려서 보시면 화면을 꽉 채웁니다.
