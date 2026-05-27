# 오프닝 개발 로그

애니 입문자를 위한 큐레이션 서비스 **오프닝** 개발 기록입니다.

---

## 2026-05-27 — 초기 구현 및 UI 완성

### 작업 내용

#### 전체 페이지 구현
디자인 번들을 기반으로 서비스 전체 페이지를 React + Babel Standalone으로 구현했습니다 (빌드 툴 없이 CDN으로 바로 실행).

- **Nav** — 스크롤 감지 sticky 헤더, 메뉴 active 상태
- **Hero** — 포스터 스택 애니메이션, 입문 유도 CTA
- **SearchSection** — 인기 검색어 태그, 검색 입력창
- **TasteTest (홈 섹션)** — 취향 유형 4가지 카드 미리보기
- **Recommendations** — 가로 스크롤 큐레이터 추천 카드 (8편)
- **Features** — 오프닝 서비스 특징 3가지
- **GenreCourses** — 분위기별 입문 코스 6개 그리드
- **DetailPreview** — 상세 페이지 UI 목업 (장송의 프리렌)
- **FinalCTA** — 하단 전환 유도 섹션
- **Footer** — 링크 그리드 + 저작권

#### 실서버 실행 환경
`serve` 패키지로 정적 파일 서빙, HTTP 요청 로그 억제.
```
npm install && npm start   # http://localhost:3000
```

#### AniList API 실제 포스터 이미지 연동
SVG 직접 그린 폴백 → AniList GraphQL API 커버 이미지로 교체.
- 앱 로드 시 15개 애니 ID를 단일 배치 쿼리로 한 번만 요청
- 전역 캐시(`_cache`)로 중복 요청 방지
- URL 기반 표시 (이미지 서버 저장 없음), `© AniList` 출처 표기
- 이미지 로딩 전까지는 SVG 폴백 유지

연동 애니 (theme → AniList ID):
`frieren(154587)`, `haikyu(20464)`, `spy(140960)`, `yourname(21519)`, `kimetsu(101922)`, `jujutsu(113415)`, `silentvoice(20954)`, `bocchi(130003)`, `cyberpunk(120377)`, `springday(20665)`, `ocean(16067)`, `mecha(2001)`, `violet(21827)`, `horimiya(124080)`, `mha(21459)`

#### 큐레이터 추천 순서 확정
1. 스파이 패밀리 · 2. 장송의 프리렌 · 3. 하이큐!! · 4. 바이올렛 에버가든  
5. 귀멸의 칼날 · 6. 호리미야 · 7. 나의 히어로 아카데미아 · 8. 4월은 너의 거짓말

#### 3분 취향 테스트 전체 구현 (`taste-test.jsx`)
홈에서 버튼 클릭 시 별도 페이지로 전환 (React `page` state 라우팅).

**질문 구성 (8개)**
| # | 질문 주제 |
|---|-----------|
| Q1 | 오늘 보고 싶은 이야기 분위기 |
| Q2 | 평소 즐겨 보는 콘텐츠 유형 |
| Q3 | 복잡한 세계관 허용 범위 |
| Q4 | 선호하는 분량 |
| Q5 | 어두운 분위기 허용 정도 |
| Q6 | 끌리는 캐릭터 유형 |
| Q7 | 애니에서 가장 중요하게 보는 것 |
| Q8 | 첫 애니에 원하는 느낌 |

**결과 유형 (5가지)**

| 유형 | 조건 |
|------|------|
| 몰입형 액션 입문자 | action ≥ 5, violence ≥ 3 |
| 성장 서사 선호형 | growth ≥ 6 (또는 ≥ 4) |
| 감성적인 여운형 | emotion ≥ 5 (또는 emotion ≥ 3 & romance ≥ 3) |
| 잔잔한 판타지형 | fantasy ≥ 4, action < 4 |
| 가볍게 시작하는 입문자 | 위 조건 미해당 |

각 결과에 추천 애니 **5편** 수록.

**흐름**: 인트로 → 질문 8개 (이전 질문 이동 가능) → 로딩 (2초) → 결과 + 추천 카드

#### UI polish
- 큐레이터 추천 포스터 크기 수정 — `position: absolute` 240×340px 고정값을 `width/height: 100%`로 교체, 카드 프레임(280×400px) 꽉 채우기
- 포스터 내부 제목 텍스트 제거 — 큐레이터 추천 카드 / 취향 테스트 결과 카드 모두 적용 (`hideTitle` prop)
- "자세히 보기" 버튼 줄바꿈 수정 — `white-space: nowrap` 추가

### 현재 파일 구조

```
Opening/
├── index.html          # 앱 진입점, React App 컴포넌트
├── styles.css          # 전체 CSS (디자인 토큰 포함)
├── poster.jsx          # Poster 컴포넌트 + AniList API
├── sections-a.jsx      # Nav, Hero, SearchSection, TasteTest(홈)
├── sections-b.jsx      # Recommendations, Features, GenreCourses, DetailPreview, FinalCTA, Footer
├── taste-test.jsx      # 취향 테스트 전체 페이지
├── tweaks-panel.jsx    # 디자인 트윅 패널 UI
├── tweaks-opening.jsx  # 오프닝 트윅 설정값
├── package.json        # npm start (serve)
└── README.md           # 서비스 소개 및 실행 방법
```
