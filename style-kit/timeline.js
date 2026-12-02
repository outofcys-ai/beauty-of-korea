// 100 s film, paced to the music (~72 BPM). Each cut lands on a strong beat.
const DUR = 100.5;
const CUTS = [0.0, 5.53, 10.89, 16.16, 21.73, 26.63, 31.53, 36.18, 40.57, 46.09, 50.83, 55.98, 60.4, 68.27, 72.82, 77.14, 81.64, 86.05, 90.51, DUR];
const LINES = [   // sijo-style lines (edited by the user)
  '천년 세월 고요히 숨 쉬는 나라',
  '해와 달이 봉우리를 나란히 비추이며',
  '지붕 위 수호신 밤새 달을 지키고',
  '항아리 달을 품어 비움으로 채웠어라',
  '푸른 연꽃 번뇌 끊고 홀로 피어나고',
  '붉은 비단 금빛 용이 구름 타고 승천하네',
  '한 문양 그 안에서 온 우주가 도는구나',
  '옥빛 향로 천년 향기 은은히 머무르며',
  '처마 끝 고운 선이 하늘 향해 춤을 추고',
  '기와 한 장 한 장마다 바람 소리 새겼어라',
  '단청 빛 고운 결이 우리 선조 마음이라',
  '붉은 기둥 사잇길로 옛 시간을 건너가니',
  '종소리 타종하여 마음깊이 발원하네',
  '연꽃 위 맑은 구슬 고운 빛을 품었어라',
  '여의주를 물고 하늘높이 올라',
  '구름결 파도결이 한 줄기로 이어지네',
  '학 날아 드는 곳에 산과 물이 어우러져',
  '붉은 해 다시 솟아 다섯 봉을 비추노라',
];
// one line per scene, starting 0.6 s after the cut and ending 0.9 s before the next
const SUBS = LINES.map((s, i) => [CUTS[i] + 0.6, CUTS[i + 1] - 0.9, s]);
SUBS.push([92.1, 95.9, '이것이 대한민국 신선세계 아닐련가']);
const XF = 1.2;          // slow dissolve, centred on each cut
const BELL_HIT = 61.42;              // first strike, on a beat
const BELL_HITS = [BELL_HIT, BELL_HIT + 3.25];   // the sample strikes twice
const BELL_FILE_LEAD = 0.07;         // silence before the first strike in the file
const BELL_FADE = [65.8, 67.9];      // ring fully, then fade (with its reverb) before the next scene
const MUSIC_VOL = 0.5, BELL_VOL = 1.2;
const TITLE_BELL = 93.62;            // one strike as the title turns gold; only its long reverb lingers to the end
const BEAT = 0.833;
