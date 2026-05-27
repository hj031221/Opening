/* global React */

// AniList GraphQL API — 비상업적 MVP 용도, URL 기반 표시 (이미지 서버 저장 없음)
// 출처: https://anilist.co  |  AniList API: https://anilist.gitbook.io/anilist-apiv2-docs
const ANILIST_ENDPOINT = 'https://graphql.anilist.co';

// 테마 → AniList 미디어 ID 매핑
const THEME_TO_ID = {
  frieren:      154587,  // 장송의 프리렌
  haikyu:        20464,  // 하이큐!!
  spy:          140960,  // 스파이 패밀리
  yourname:      21519,  // 너의 이름은.
  kimetsu:      101922,  // 귀멸의 칼날
  jujutsu:      113415,  // 주술회전
  silentvoice:   20954,  // 목소리의 형태
  bocchi:       130003,  // 보치 더 록!
  cyberpunk:    120377,  // 사이버펑크: 엣지러너
  springday:     20665,  // 4월은 너의 거짓말
  ocean:         16067,  // 나기노아스카라
  mecha:          2001,  // 천원돌파 그렌라간
  violet:        21827,  // 바이올렛 에버가든
  horimiya:     124080,  // 호리미야
  mha:           21459,  // 나의 히어로 아카데미아
};

// 전역 이미지 캐시 (테마 → URL)
const _cache = {};
let _promise = null;

function fetchAllCovers() {
  if (_promise) return _promise;
  const ids = Object.values(THEME_TO_ID);
  _promise = fetch(ANILIST_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      query: `query ($ids: [Int]) {
        Page(perPage: 50) {
          media(id_in: $ids, type: ANIME) {
            id
            coverImage { extraLarge large }
          }
        }
      }`,
      variables: { ids },
    }),
  })
    .then(r => r.json())
    .then(data => {
      const idToTheme = Object.fromEntries(
        Object.entries(THEME_TO_ID).map(([theme, id]) => [id, theme])
      );
      (data?.data?.Page?.media || []).forEach(m => {
        const theme = idToTheme[m.id];
        if (theme) _cache[theme] = m.coverImage.extraLarge || m.coverImage.large;
      });
      return _cache;
    })
    .catch(() => _cache);
  return _promise;
}

// 훅: 테마의 커버 이미지 URL 반환 (없으면 null → SVG 폴백)
function usePosterImage(theme) {
  const [url, setUrl] = React.useState(_cache[theme] || null);
  React.useEffect(() => {
    if (_cache[theme]) { setUrl(_cache[theme]); return; }
    fetchAllCovers().then(() => {
      if (_cache[theme]) setUrl(_cache[theme]);
    });
  }, [theme]);
  return url;
}

// ── SVG 폴백 테마 정의 ──────────────────────────────────────────────────────
const POSTER_THEMES = {
  frieren:     { bg: ['#E8E0FF','#C8C5F5'], sky: ['#F4ECFF','#D7CFFF'], accent: '#8C76FF', mood: 'forest' },
  haikyu:      { bg: ['#FFE3B8','#FF9D72'], sky: ['#FFF1D6','#FFBC8B'], accent: '#F26A3D', mood: 'sport' },
  spy:         { bg: ['#FFD3DF','#E9A8FF'], sky: ['#FFE8F0','#F1D7FF'], accent: '#C656B2', mood: 'city' },
  yourname:    { bg: ['#A4C8FF','#5C72E8'], sky: ['#D2E2FF','#8B9DEC'], accent: '#3D52C7', mood: 'comet' },
  kimetsu:     { bg: ['#FFCBB8','#FF6E73'], sky: ['#FFE3D8','#FFA29F'], accent: '#D63D5C', mood: 'bamboo' },
  jujutsu:     { bg: ['#3B3870','#1B1F4E'], sky: ['#7268B6','#3B3870'], accent: '#FFC85C', mood: 'storm' },
  silentvoice: { bg: ['#D8F0E5','#9DD9C2'], sky: ['#ECFAF4','#C2EAD8'], accent: '#4FA589', mood: 'water' },
  bocchi:      { bg: ['#FFE0E6','#FFB0CC'], sky: ['#FFF1F4','#FFCAD9'], accent: '#E7679C', mood: 'guitar' },
  cyberpunk:   { bg: ['#FFB3D9','#7A4FFF'], sky: ['#FFD1E8','#A07FFF'], accent: '#FFC85C', mood: 'night' },
  springday:   { bg: ['#FFE5B8','#FFAAB8'], sky: ['#FFF2D6','#FFCAD2'], accent: '#E76F8E', mood: 'petals' },
  ocean:       { bg: ['#BFDBFF','#7AB0F0'], sky: ['#DFEFFF','#A4CCF7'], accent: '#3675BD', mood: 'wave' },
  mecha:       { bg: ['#DCDCEC','#7E839E'], sky: ['#EFEFF7','#A8ADC4'], accent: '#E84853', mood: 'tech' },
  violet:      { bg: ['#EDE0FF','#C5B4F5'], sky: ['#F7F0FF','#DCCEFF'], accent: '#7C4FCF', mood: 'water' },
  horimiya:    { bg: ['#FFE5EA','#FFB8C6'], sky: ['#FFF0F2','#FFCDD5'], accent: '#E85980', mood: 'petals' },
  mha:         { bg: ['#D6EEFF','#4A90D9'], sky: ['#EBF5FF','#87BEE8'], accent: '#E63946', mood: 'sport' },
};

// ── Poster 컴포넌트 ─────────────────────────────────────────────────────────
function Poster({ theme, title, titleEn, badge, style, className, hideTitle }) {
  const url = usePosterImage(theme);
  const t = POSTER_THEMES[theme] || POSTER_THEMES.frieren;
  const id = React.useId();

  return (
    <div className={'poster ' + (className || '')} style={style}>
      {url ? (
        <img
          src={url}
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <svg viewBox="0 0 240 340" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id={'g-bg-' + id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.sky[0]} />
              <stop offset="60%" stopColor={t.sky[1]} />
              <stop offset="100%" stopColor={t.bg[1]} />
            </linearGradient>
            <radialGradient id={'g-sun-' + id} cx="0.5" cy="0.3" r="0.55">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="340" fill={`url(#g-bg-${id})`} />
          <circle cx="160" cy="100" r="46" fill="#FFFFFF" opacity="0.55" />
          <circle cx="160" cy="100" r="32" fill="#FFFFFF" opacity="0.7" />
          <PosterMood mood={t.mood} accent={t.accent} bg={t.bg} idPrefix={id} />
          <rect width="240" height="340" fill={`url(#g-sun-${id})`} opacity="0.7" />
          <Sparkles seed={theme} />
          <rect x="0" y="220" width="240" height="120" fill="url(#g-bot-)" />
          <defs>
            <linearGradient id="g-bot-" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(20,15,50,0)" />
              <stop offset="100%" stopColor="rgba(20,15,50,0.6)" />
            </linearGradient>
          </defs>
        </svg>
      )}
      {badge && <span className="badge">{badge}</span>}
      {!hideTitle && (
        <div className="meta">
          <div className="title-ko">{title}</div>
          {titleEn && <div className="title-en">{titleEn}</div>}
        </div>
      )}
      {url && (
        <a
          className="poster-credit"
          href="https://anilist.co"
          target="_blank"
          rel="noreferrer"
          onClick={e => e.stopPropagation()}
        >
          © AniList
        </a>
      )}
    </div>
  );
}

// ── PosterMood (SVG 폴백 장면) ───────────────────────────────────────────────
function PosterMood({ mood, accent, bg }) {
  if (mood === 'forest') return (
    <g>
      <path d="M-10 220 L40 160 L80 200 L120 150 L170 210 L220 170 L250 220 Z" fill={bg[0]} opacity="0.6" />
      <path d="M-10 240 L30 200 L70 230 L110 190 L160 240 L210 200 L250 240 Z" fill={bg[1]} opacity="0.7" />
      {[20,50,75,110,145,175,205,225].map((x,i) => (
        <g key={i} transform={`translate(${x} ${250+(i%3)*4})`}>
          <polygon points="0,30 -10,0 10,0" fill={accent} opacity="0.7" />
          <polygon points="0,18 -8,-8 8,-8" fill={accent} opacity="0.85" />
        </g>
      ))}
      <g transform="translate(120 250)">
        <rect x="-5" y="0" width="10" height="32" rx="2" fill={accent} opacity="0.9" />
        <circle cx="0" cy="-6" r="6" fill={accent} />
        <path d="M-8 -2 Q-12 -14 -2 -16 Q8 -18 10 -8 Z" fill="#FFFFFF" opacity="0.7" />
      </g>
    </g>
  );
  if (mood === 'sport') return (
    <g>
      <rect x="0" y="240" width="240" height="100" fill={bg[1]} opacity="0.5" />
      <line x1="0" y1="270" x2="240" y2="270" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6" />
      <circle cx="120" cy="190" r="46" fill="#FFFFFF" opacity="0.85" />
      <path d="M84 175 Q120 200 156 175" stroke={accent} strokeWidth="2" fill="none" />
      <path d="M84 205 Q120 180 156 205" stroke={accent} strokeWidth="2" fill="none" />
      <circle cx="120" cy="190" r="46" fill="none" stroke={accent} strokeWidth="2" />
      {[40,60,80,200,180].map((x,i) => (
        <line key={i} x1={x} y1="80" x2={x-20} y2="60" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
      ))}
    </g>
  );
  if (mood === 'city') return (
    <g>
      {[[10,240,30,60],[42,220,24,80],[70,230,36,70],[110,200,28,100],[142,230,30,70],[176,215,26,85],[206,235,28,65]].map(([x,y,w,h],i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={bg[1]} opacity="0.7" />
      ))}
      <g transform="translate(90 230)"><circle cx="0" cy="0" r="9" fill={accent} /><rect x="-7" y="8" width="14" height="22" rx="3" fill={accent} /></g>
      <g transform="translate(120 245)"><circle cx="0" cy="0" r="6" fill={accent} opacity="0.8" /><rect x="-5" y="5" width="10" height="14" rx="2" fill={accent} opacity="0.8" /></g>
      <g transform="translate(150 232)"><circle cx="0" cy="0" r="8" fill={accent} opacity="0.9" /><rect x="-6" y="7" width="12" height="20" rx="3" fill={accent} opacity="0.9" /></g>
    </g>
  );
  if (mood === 'comet') return (
    <g>
      <path d="M30 60 L220 200" stroke="#FFFFFF" strokeWidth="3" opacity="0.5" />
      <circle cx="220" cy="200" r="6" fill="#FFFFFF" />
      <circle cx="220" cy="200" r="14" fill="#FFFFFF" opacity="0.3" />
      <ellipse cx="120" cy="290" rx="120" ry="20" fill={bg[1]} opacity="0.4" />
      <g transform="translate(80 240)"><rect x="-3" y="0" width="6" height="40" fill="#1B1730" opacity="0.7" /><circle cx="0" cy="-6" r="6" fill="#1B1730" opacity="0.7" /></g>
      <g transform="translate(160 240)"><rect x="-3" y="0" width="6" height="40" fill="#1B1730" opacity="0.7" /><circle cx="0" cy="-6" r="6" fill="#1B1730" opacity="0.7" /></g>
    </g>
  );
  if (mood === 'bamboo') return (
    <g>
      {[20,50,78,165,195,222].map((x,i) => (
        <g key={i}>
          <rect x={x} y="50" width="6" height="280" fill={accent} opacity="0.85" />
          {[80,130,180,230].map((y,j) => <rect key={j} x={x-1} y={y} width="8" height="3" fill="#1B1730" opacity="0.3" />)}
        </g>
      ))}
      <line x1="60" y1="240" x2="180" y2="120" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.9" />
      <line x1="180" y1="120" x2="195" y2="105" stroke={accent} strokeWidth="3" />
    </g>
  );
  if (mood === 'storm') return (
    <g>
      <path d="M130 60 L100 160 L130 160 L100 260" stroke={accent} strokeWidth="3" fill="none" />
      {[80,140,200].map((y,i) => <path key={i} d={`M0 ${y} Q120 ${y-30} 240 ${y}`} stroke="#FFFFFF" strokeWidth="1.5" fill="none" opacity="0.3" />)}
      <circle cx="120" cy="200" r="40" fill={accent} opacity="0.3" />
    </g>
  );
  if (mood === 'water') return (
    <g>
      {[200,220,240,260,280].map((y,i) => <path key={i} d={`M-10 ${y} Q60 ${y-8} 120 ${y} T260 ${y}`} stroke="#FFFFFF" strokeWidth="1.5" fill="none" opacity={0.4+i*0.1} />)}
      <circle cx="120" cy="160" r="3" fill={accent} />
      <circle cx="120" cy="160" r="14" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.6" />
      <circle cx="120" cy="160" r="28" fill="none" stroke={accent} strokeWidth="1" opacity="0.3" />
    </g>
  );
  if (mood === 'guitar') return (
    <g>
      <circle cx="120" cy="180" r="60" fill="#FFFFFF" opacity="0.5" />
      <ellipse cx="120" cy="200" rx="32" ry="42" fill={accent} opacity="0.85" />
      <rect x="116" y="100" width="8" height="100" fill={accent} />
      <circle cx="120" cy="200" r="10" fill="#1B1730" opacity="0.4" />
      <text x="50" y="100" fontSize="24" fill={accent}>♪</text>
      <text x="180" y="130" fontSize="20" fill={accent}>♫</text>
    </g>
  );
  if (mood === 'night') return (
    <g>
      {[40,80,130,170,200].map((x,i) => <rect key={i} x={x-8} y={130+(i%2)*20} width="16" height={120-(i%2)*20} fill="#1B1730" opacity="0.6" />)}
      <rect x="20" y="180" width="200" height="2" fill={accent} opacity="0.8" />
      <rect x="20" y="200" width="200" height="1" fill="#FFFFFF" opacity="0.6" />
    </g>
  );
  if (mood === 'petals') return (
    <g>
      <path d="M-10 80 Q40 60 80 90 Q140 50 240 70" stroke="#7A4F3D" strokeWidth="3" fill="none" />
      {[30,60,90,120,150,180,210].map((x,i) => <circle key={i} cx={x} cy={70+(i%3)*8} r="6" fill={accent} opacity="0.8" />)}
      {[50,100,150,190,70,170].map((x,i) => <circle key={i} cx={x} cy={130+i*22} r="3" fill={accent} opacity="0.6" />)}
    </g>
  );
  if (mood === 'wave') return (
    <g>
      <path d="M-10 200 Q40 160 100 200 T240 200 L240 340 L-10 340 Z" fill={bg[1]} opacity="0.7" />
      <path d="M-10 220 Q60 180 120 220 T240 220" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.7" />
      <circle cx="180" cy="120" r="24" fill="#FFFFFF" opacity="0.85" />
    </g>
  );
  if (mood === 'tech') return (
    <g>
      <rect x="90" y="160" width="60" height="80" fill={bg[1]} opacity="0.85" rx="4" />
      <rect x="100" y="130" width="40" height="36" fill={bg[1]} opacity="0.95" rx="4" />
      <rect x="108" y="142" width="24" height="6" fill={accent} />
      <rect x="70" y="170" width="20" height="60" fill={bg[1]} opacity="0.8" rx="3" />
      <rect x="150" y="170" width="20" height="60" fill={bg[1]} opacity="0.8" rx="3" />
      {[60,100,140,180].map((x,i) => <line key={i} x1={x} y1="60" x2={x} y2="120" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.3" />)}
    </g>
  );
  return null;
}

function Sparkles({ seed }) {
  let s = 0;
  for (let i = 0; i < (seed || '').length; i++) s = (s * 31 + seed.charCodeAt(i)) | 0;
  const rand = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return (s % 1000) / 1000; };
  const points = Array.from({ length: 6 }, () => ({ x: rand() * 240, y: rand() * 200, r: 1 + rand() * 2 }));
  return (
    <g>
      {points.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <path d={`M0 -${p.r*2} L${p.r*0.4} -${p.r*0.4} L${p.r*2} 0 L${p.r*0.4} ${p.r*0.4} L0 ${p.r*2} L-${p.r*0.4} ${p.r*0.4} L-${p.r*2} 0 L-${p.r*0.4} -${p.r*0.4} Z`} fill="#FFFFFF" opacity="0.7" />
        </g>
      ))}
    </g>
  );
}

// ── 상세 페이지 포스터 (장송의 프리렌) ────────────────────────────────────────
function DetailPoster() {
  const url = usePosterImage('frieren');
  if (url) {
    return (
      <React.Fragment>
        <img
          src={url}
          alt="장송의 프리렌"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <a className="poster-credit" href="https://anilist.co" target="_blank" rel="noreferrer">
          © AniList
        </a>
      </React.Fragment>
    );
  }
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="dp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0EBFF" />
          <stop offset="100%" stopColor="#BFB1F5" />
        </linearGradient>
      </defs>
      <rect width="200" height="300" fill="url(#dp-bg)" />
      <circle cx="140" cy="80" r="34" fill="#FFFFFF" opacity="0.7" />
      <circle cx="140" cy="80" r="22" fill="#FFFFFF" opacity="0.5" />
      <path d="M-10 230 L40 170 L90 210 L130 160 L180 220 L210 200 L210 300 L-10 300 Z" fill="#9C8DEF" opacity="0.7" />
      <path d="M-10 250 L40 210 L90 240 L130 200 L180 250 L210 230 L210 300 L-10 300 Z" fill="#6E5DD4" opacity="0.85" />
      {[20,50,80,110,145,175].map((x,i) => (
        <g key={i} transform={`translate(${x} ${258+(i%3)*3})`}>
          <polygon points="0,28 -8,0 8,0" fill="#5743C3" />
          <polygon points="0,14 -6,-8 6,-8" fill="#7060D4" />
        </g>
      ))}
      <g transform="translate(95 252)">
        <circle cx="0" cy="-7" r="5" fill="#FFD9F2" />
        <path d="M-5 -2 Q-7 -14 0 -16 Q7 -18 7 -8 Z" fill="#F0E3FF" />
        <rect x="-3" y="0" width="6" height="20" rx="2" fill="#3D2C9A" />
      </g>
      <text x="40" y="60" fontSize="14" fill="#FFFFFF" opacity="0.8">✦</text>
      <text x="170" y="120" fontSize="10" fill="#FFFFFF" opacity="0.7">✦</text>
      <text x="60" y="160" fontSize="8" fill="#FFFFFF" opacity="0.6">✦</text>
    </svg>
  );
}

window.Poster = Poster;
window.DetailPoster = DetailPoster;
window.POSTER_THEMES = POSTER_THEMES;
