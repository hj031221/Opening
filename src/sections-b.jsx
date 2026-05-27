/* global React, Poster, DetailPoster */

// ============ RECOMMENDATIONS ============
function Recommendations() {
  const items = [
    {
      theme: 'spy', rank: 1, title: '스파이 패밀리',
      blurb: '서로의 정체를 모르는 가족, 매일이 코미디로 가득한 첩보극',
      difficulty: 1, tags: ['코미디', '가족', '입문 강력추천'],
    },
    {
      theme: 'frieren', rank: 2, title: '장송의 프리렌',
      blurb: '마왕을 쓰러뜨린 뒤, 뒤늦게 사람을 이해해가는 이야기',
      difficulty: 2, tags: ['잔잔한', '판타지', '여운'],
    },
    {
      theme: 'haikyu', rank: 3, title: '하이큐!!',
      blurb: '작은 키로 더 높이 뛰는, 청춘 배구부의 뜨거운 성장기',
      difficulty: 2, tags: ['청춘', '스포츠', '성장'],
    },
    {
      theme: 'violet', rank: 4, title: '바이올렛 에버가든',
      blurb: '감정을 모르는 소녀가 편지를 쓰며 천천히 사람의 마음을 배워가는 여정',
      difficulty: 2, tags: ['감성', '힐링', '여운'],
    },
    {
      theme: 'kimetsu', rank: 5, title: '귀멸의 칼날',
      blurb: '가족을 잃고 악귀가 된 여동생을 구하기 위해 귀멸 대원이 된 소년의 이야기',
      difficulty: 2, tags: ['액션', '판타지', '성장'],
    },
    {
      theme: 'horimiya', rank: 6, title: '호리미야',
      blurb: '학교에서와 집에서의 모습이 전혀 다른 두 사람이 서로의 진짜 얼굴을 알아가는 로맨스',
      difficulty: 1, tags: ['로맨스', '일상', '청춘'],
    },
    {
      theme: 'mha', rank: 7, title: '나의 히어로 아카데미아',
      blurb: '모두가 초능력을 가진 세상에서, 아무것도 없는 소년이 최고의 히어로가 되기 위해 달려간다',
      difficulty: 2, tags: ['액션', '성장', '청춘'],
    },
    {
      theme: 'springday', rank: 8, title: '4월은 너의 거짓말',
      blurb: '피아노를 포기한 소년과 바이올린 소녀의 설레고 가슴 아픈 음악 이야기',
      difficulty: 2, tags: ['음악', '감성', '여운'],
    },
  ];
  const Stars = ({ n }) => (
    <span className="stars">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= n ? '' : 'off'}>★</span>
      ))}
    </span>
  );
  return (
    <section className="section rec-section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow"><span className="dot"></span>큐레이터 추천</span>
            <h2 className="h2" style={{ marginTop: 16 }}>입문자에게 부담 없는<br />첫 작품들</h2>
            <p className="lead">긴 설명 없이도 바로 시작하기 좋은 작품들을 모았어요.</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="icon-btn" style={{ background: 'white', border: '1px solid var(--line)' }} aria-label="이전">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button className="icon-btn" style={{ background: 'white', border: '1px solid var(--line)' }} aria-label="다음">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="rec-scroller">
          {items.map((it) => (
            <article className="rec-card" key={it.rank}>
              <div className="poster-frame">
                <Poster theme={it.theme} title={it.title} hideTitle />
                <div className="rank">No. {String(it.rank).padStart(2, '0')}</div>
                <div className="quick">
                  <button className="quick-btn">
                    자세히 보기
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
                  </button>
                </div>
              </div>
              <div className="rec-card-body">
                <h4>{it.title}</h4>
                <p className="blurb">{it.blurb}</p>
                <div className="difficulty">
                  <span>입문 난이도</span>
                  <Stars n={it.difficulty} />
                </div>
                <div className="rec-tags">
                  {it.tags.map(t => <span key={t} className="rec-tag">#{t}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ FEATURES ============
function Features() {
  const features = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6h16M4 12h10M4 18h16" /><circle cx="20" cy="12" r="1.5" fill="currentColor" />
        </svg>
      ),
      title: '스포일러 없는 줄거리',
      desc: '처음 보는 사람도 부담 없이 이해할 수 있도록 핵심만 알려드려요. 결말은 절대 미리 알려주지 않아요.',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="9" r="3" /><circle cx="17" cy="14" r="3" /><circle cx="7" cy="16" r="3" />
          <path d="M11.5 10.5 L14.5 12.5" /><path d="M8 12.5 L8 13" />
        </svg>
      ),
      title: '인물과 관계도',
      desc: '누가 누구인지 헷갈리지 않게 주요 인물과 관계를 한눈에 보여드려요. 등장인물이 많아도 괜찮아요.',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 L13.5 9 L20 10 L15 14.5 L16.5 21 L12 17.5 L7.5 21 L9 14.5 L4 10 L10.5 9 Z" />
        </svg>
      ),
      title: '입문 난이도와 취향 매칭',
      desc: '분량, 분위기, 장르 진입장벽을 기준으로 나에게 맞는지 알려드려요. 무리 없이 즐길 수 있어요.',
    },
  ];
  return (
    <section className="section">
      <div className="wrap">
        <span className="eyebrow"><span className="dot"></span>오프닝의 방식</span>
        <h2 className="h2" style={{ marginTop: 16, maxWidth: 720 }}>
          오프닝은 애니를 설명하지 않고,<br />
          <span style={{ background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            보고 싶어지게 만듭니다.
          </span>
        </h2>
        <p className="lead" style={{ maxWidth: 540 }}>줄거리만 나열하지 않고, 처음 보는 사람이 궁금해할 포인트부터 알려드려요.</p>
        <div className="feature-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="corner-deco"></div>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ GENRE COURSES ============
function GenreCourses() {
  const courses = [
    { cls: 'g1', title: '가볍게 웃고 싶은 날', sub: '하루의 끝, 부담 없이 웃고 잠들고 싶다면', tags: ['#일상', '#코미디', '#짧은러닝타임'], glyph: 'HA' },
    { cls: 'g2', title: '잔잔한 여운이 필요한 날', sub: '조용하지만 오래 남는 이야기를 찾는다면', tags: ['#감성', '#힐링', '#여운'], glyph: 'ECHO' },
    { cls: 'g3', title: '뜨거운 성장물이 보고 싶은 날', sub: '주인공이 한 발씩 자라는 모습을 응원하고 싶다면', tags: ['#청춘', '#스포츠', '#성장'], glyph: 'GROW' },
    { cls: 'g4', title: '판타지 세계에 빠지고 싶은 날', sub: '익숙한 일상에서 잠시 벗어나고 싶다면', tags: ['#판타지', '#모험', '#세계관'], glyph: 'MAGIC' },
    { cls: 'g5', title: '짧고 강한 애니 영화부터', sub: '90분에 끝나는 한 편의 완성된 이야기', tags: ['#영화', '#단편', '#명작'], glyph: 'FILM' },
    { cls: 'g6', title: '두근거리는 로맨스가 그리운 날', sub: '설레는 순간들을 다시 느끼고 싶다면', tags: ['#로맨스', '#청춘', '#설렘'], glyph: 'LOVE' },
  ];
  return (
    <section className="section" style={{ background: 'var(--bg)' }}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow"><span className="dot"></span>분위기별 입문 코스</span>
            <h2 className="h2" style={{ marginTop: 16 }}>오늘은 어떤 분위기로<br />시작할까요?</h2>
            <p className="lead">기분에 맞는 코스를 선택하면, 첫 작품부터 다음 작품까지 자연스럽게 이어드려요.</p>
          </div>
          <a href="#" style={{ color: 'var(--lav-deep)', fontWeight: 600, fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            모든 코스 보기
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
          </a>
        </div>
        <div className="genre-grid">
          {courses.map((c, i) => (
            <div className={'genre-card ' + c.cls} key={i}>
              <div>
                <h3>{c.title}</h3>
                <p className="sub">{c.sub}</p>
              </div>
              <div className="genre-tags">
                {c.tags.map(t => <span key={t} className="genre-tag">{t}</span>)}
              </div>
              <div className="glyph">{c.glyph}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ DETAIL PREVIEW ============
function DetailPreview() {
  const [active, setActive] = React.useState('overview');
  const menu = [
    { id: 'overview', label: '한눈에 보기', num: '01' },
    { id: 'world', label: '이 세계는 어떤 곳인가요?', num: '02' },
    { id: 'story', label: '무슨 이야기인가요?', num: '03' },
    { id: 'chars', label: '누구를 따라가게 되나요?', num: '04' },
    { id: 'rels', label: '이들은 어떤 관계인가요?', num: '05' },
    { id: 'fit', label: '나에게 맞을까요?', num: '06' },
  ];
  return (
    <section className="section preview-section" style={{ background: 'linear-gradient(180deg, var(--bg-soft) 0%, var(--bg) 60%)' }}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow"><span className="dot"></span>상세 페이지 미리보기</span>
            <h2 className="h2" style={{ marginTop: 16 }}>작품을 검색하면<br />이렇게 보여드려요.</h2>
            <p className="lead">한 작품을 처음 만났을 때 궁금해질 만한 질문들을, 순서대로 정리했어요.</p>
          </div>
        </div>
        <div className="preview-frame">
          <div className="preview-window-bar">
            <span className="win-dot r"></span>
            <span className="win-dot y"></span>
            <span className="win-dot g"></span>
            <span className="win-url">opening.kr / search / 장송의-프리렌</span>
          </div>
          <div className="preview-inner">
            <aside className="preview-sidebar">
              <div className="work-tag">CURRENTLY VIEWING</div>
              <h4>장송의 프리렌</h4>
              <nav className="preview-menu">
                {menu.map(m => (
                  <button
                    key={m.id}
                    className={'preview-menu-item' + (active === m.id ? ' active' : '')}
                    onClick={() => setActive(m.id)}
                  >
                    {m.label}
                    <span className="num">{m.num}</span>
                  </button>
                ))}
              </nav>
            </aside>
            <div className="preview-content">
              <div className="title-block">
                <div className="meta-line">
                  <span>판타지 · 잔잔함</span>
                  <span className="dot"></span>
                  <span>TV · 28화</span>
                  <span className="dot"></span>
                  <span>2023</span>
                </div>
                <h3 className="title-large">장송의 프리렌</h3>
                <div className="subtitle-en">FRIEREN — THE JOURNEY AFTER THE JOURNEY</div>
                <div className="preview-tags">
                  <span className="ptag">#판타지</span>
                  <span className="ptag">#잔잔한</span>
                  <span className="ptag">#여운</span>
                  <span className="ptag">#성장</span>
                  <span className="ptag">#엘프 마법사</span>
                </div>
                <div className="preview-blurb">
                  <span className="quote-label">한 줄로 말하면</span>
                  <p>마왕을 쓰러뜨린 뒤, 이야기는 끝나지 않았다. 오래 사는 엘프 마법사가 뒤늦게 사람을 이해해가는 여정.</p>
                </div>
                <div className="preview-stats">
                  <div className="stat">
                    <div className="stat-label">입문 난이도</div>
                    <div className="stat-value">★★ <span className="small">/ 5</span></div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">평균 분량</div>
                    <div className="stat-value">24분 <span className="small">/ 화</span></div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">분위기</div>
                    <div className="stat-value">잔잔함</div>
                  </div>
                </div>
              </div>
              <div className="preview-poster-side">
                <DetailPoster />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ FINAL CTA ============
function FinalCTA({ onStartTest }) {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="cta-final">
          <span className="cta-deco cd1">✦</span>
          <span className="cta-deco cd2">★</span>
          <span className="cta-deco cd3">✧</span>
          <span className="cta-deco cd4">✦</span>
          <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.6)', position: 'relative' }}>
            <span className="dot"></span>나의 첫 애니
          </span>
          <h2 style={{ marginTop: 24 }}>당신의 첫 애니는<br />무엇이 될까요?</h2>
          <p>어렵게 고르지 않아도 괜찮아요.<br />오프닝이 처음 보기 좋은 작품부터 안내해드릴게요.</p>
          <button className="btn btn-primary" onClick={() => onStartTest?.()}>
            내 첫 애니 찾기
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}

// ============ FOOTER ============
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#" className="logo">
            <span className="logo-mark"><span className="spark"></span></span>
            <span>오프닝</span>
          </a>
          <p>애니를 처음 시작하는 사람을 위한 큐레이션 서비스. 첫 작품의 설렘을 함께합니다.</p>
        </div>
        <div>
          <h5>서비스</h5>
          <ul>
            <li><a href="#">취향 테스트</a></li>
            <li><a href="#">입문 추천</a></li>
            <li><a href="#">장르 가이드</a></li>
            <li><a href="#">작품 검색</a></li>
          </ul>
        </div>
        <div>
          <h5>오프닝</h5>
          <ul>
            <li><a href="#">서비스 소개</a></li>
            <li><a href="#">큐레이터</a></li>
            <li><a href="#">블로그</a></li>
            <li><a href="#">공지사항</a></li>
          </ul>
        </div>
        <div>
          <h5>고객지원</h5>
          <ul>
            <li><a href="#">자주 묻는 질문</a></li>
            <li><a href="#">문의하기</a></li>
            <li><a href="#">이용약관</a></li>
            <li><a href="#">개인정보처리방침</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 OPENING · 애니 입문 큐레이션</div>
        <div style={{ display: 'flex', gap: 16 }}>
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">X</a>
        </div>
      </div>
    </footer>
  );
}

window.Recommendations = Recommendations;
window.Features = Features;
window.GenreCourses = GenreCourses;
window.DetailPreview = DetailPreview;
window.FinalCTA = FinalCTA;
window.Footer = Footer;
