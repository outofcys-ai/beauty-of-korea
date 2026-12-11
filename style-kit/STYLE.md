# 한국의 美 스타일 키트

https://outofcys-ai.github.io/beauty-of-korea/ 의 모션그래픽을 만든 원본입니다. 새 작품은 이 폴더를 복사해서
`timeline.js`(자막·장면 시간)와 장면 목록만 바꾸면 같은 스타일로 만들어집니다.

## 스타일 규칙
- 표현: 영상 파일 없이 캔버스에 코드로 실시간 그리는 2D 벡터. 모든 화면은 `seek(t)` 하나로 결정됨.
- 분위기: 어두운 배경 위 전통 모티프 한 장면에 하나, 금빛 빛 번짐, 은은한 먼지 입자.
- 색: 금 `#D9A441`/`#F3D98B`, 옥 `#2E7D5B`/`#7FC3A2`, 단청 적 `#A8322D`, 청 `#2A4F8F`, 상아 `#F2EEE6`, 먹 `#07080C`.
- 글꼴: 궁서체 (Windows 궁서, Mac GungSeo, 없으면 바탕).
- 자막: 화면 아래 중앙, 아래쪽 검은 그라데이션 띠 위 상아색 글씨, 장면 시작 0.6초 뒤 ~ 다음 장면 0.9초 전. 시조체(3·4·3·4).
- 템포: 배경음악 박자를 분석(librosa)해 강박에 장면 전환. 장면 약 4.5~5초, 1.2초 디졸브, 섬광은 약하게.
- 카메라: 장면마다 천천히 밀거나 빠지기(배율 1.0↔1.06~1.25). 튀는(spring) 움직임은 바닥선이 드러날 수 있어 등장에는 outExp 사용.
- 소리: 배경음악 50%, 종소리 120%, 종소리에 큰 잔향 후 다음 장면 전에 페이드. 북소리 없음.
- 마지막: 금빛 입자가 모여 "한국의 美 / THE BEAUTY OF KOREA" → 입자는 사라지고 글자는 끝까지 남음(페이드아웃 없음).

## 장면 목록 (scene.js / extras.js / newscenes.js / irwo2.js)
sHall 전각 · sIrwo 일월오봉도(단순) · sIrwo2 일월오봉도(병풍풍) · sRidge 잡상 · sJar 달항아리 · sLotusCrown 푸른 연꽃 ·
sDragonSilk 금빛 용 · sMandala 옥 만다라 · sCenser 향로 · sEaves 처마·청사초롱 · sTiles 기와 막새 · sCeiling 단청 천장 ·
sCorridor 붉은 기둥 회랑 · sBell 범종 · sPearl 연꽃 구슬 · sWhiteDragon 여의주 문 흰 용 · sWaves 구름·파도·학 ·
sSansu 산수·학 · sSunPeaks 붉은 해 봉우리 · sTitle 금빛 제목 · sGwanghwamun 광화문 · sBangasayu 반가사유상 ·
국립중앙박물관: sMuseum 박물관 건물·거울못 · sComb 빗살무늬토기 · sGoldCrown 신라 금관 · sHorseRider 기마인물형 토기 ·
sCeladon 청자 상감 매병 · sPagoda 경천사지 십층석탑 · sSayu 사유의 방

## 플레이어 (build_full.py가 붙임)
재생 전 미리보기 화면 + "소리가 함께 나와요" 안내, 첫 재생 시 전체화면(안드로이드는 가로 고정), 아이폰 세로일 때 가로 안내,
재생바 0.5초 무입력 시 숨김, 일시정지 중 표시, 마스터 리미터, 소리가 막혀도 무음으로 영상 재생.

## 만들기와 배포
```
pip install playwright librosa && playwright install chromium   # ffmpeg 필요
python build_full.py      # 단일 HTML(beauty_of_korea_full_live.html, 음원 내장) + check.html
python check_full.py 3,30,95 sheet.png   # 시점별 화면 확인
python make_deploy.py     # 저장소 루트에 app.html + soundtrack-<키>.m4a (음원 분리, 빠른 로딩)
python make_variant.py    # irworobongdo/ 하위 버전
```
루트 `index.html`은 캐시를 건너뛰고 항상 최신 `app.html`을 불러오는 로더. main에 푸시하면 GitHub Pages로 자동 배포.

## 자동으로 새 작품 만들기 (make_piece.py)
`piece.example.json` 을 복사해 고친 뒤:
```
python style-kit/make_piece.py my_piece.json            # 만들기 + style-kit/_build/<slug>/check_sheet.png 확인 화면
python style-kit/make_piece.py my_piece.json --publish  # 커밋·푸시·배포 확인까지
```
- 음악 박자를 분석해 장면 전환을 강박에 맞추고, sBell 이 있으면 종이 다 울릴 때까지 장면을 늘림. 제목 장면은 10초.
- 결과: `<slug>/index.html`(항상 최신 로더) + `app.html` + `soundtrack-<키>.m4a` → https://outofcys-ai.github.io/beauty-of-korea/<slug>/
- 단독 실행 파일(음원 내장)은 `style-kit/_build/<slug>/live.html`.
- 장면 이름은 위 목록, sTitle 은 마지막에 한 번. lines 는 sTitle 을 뺀 장면 수만큼.

## 지난번에 실제로 겪은 실수 (반복 금지)
- 한 줄 끝에 `// 주석`을 붙이며 같은 줄 뒤의 코드까지 주석 처리 → 학 색깔 사라짐, 스크립트 오류. 주석은 줄을 나눠서.
- 길이를 늘릴 때 `Math.min(30, …)` 같은 고정값이 남아 종소리가 사라짐. 시간은 항상 DUR·상수로.
- 날아가는 방향과 그림 방향이 반대(학이 뒤로 남). 왼쪽으로 가면 좌우 반전.
- 용을 서서히 그리면 머리가 늦게 나옴. 머리는 처음부터.
- 무작위 잔향 때문에 음원이 매번 새 파일로 만들어짐 → 음원 이름은 소리 입력값으로 정함(make_deploy.py).
