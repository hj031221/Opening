/* global React, Poster */

// ─── 질문 데이터 ─────────────────────────────────────────────────────────────
const QUESTIONS = [
  {
    id: 'q1',
    question: '오늘은 어떤 기분의\n이야기가 보고 싶나요?',
    options: [
      { emoji: '😄', text: '가볍게 웃으면서 보고 싶어요',     desc: '부담 없이 즐기는 코미디',       scores: { comedy: 3, healing: 2 } },
      { emoji: '🌸', text: '마음에 오래 남는 이야기가 좋아요', desc: '감정이 오래 남는 드라마',       scores: { emotion: 3, romance: 1, healing: 1 } },
      { emoji: '⚡', text: '몰입감 있고 긴장되는 이야기가 좋아요', desc: '눈을 뗄 수 없는 전개',   scores: { action: 3, fantasy: 2 } },
      { emoji: '🔥', text: '성장하고 뜨거워지는 이야기가 좋아요', desc: '열정과 에너지가 넘치는',   scores: { growth: 3, action: 1 } },
    ],
  },
  {
    id: 'q2',
    question: '평소 어떤 콘텐츠를\n즐겨 보시나요?',
    options: [
      { emoji: '🏠', text: '가족, 친구와의 따뜻한 일상 이야기',         desc: '현실에 공감되는 따뜻함',    scores: { comedy: 2, healing: 2, romance: 1 } },
      { emoji: '💥', text: '화려한 액션과 빠른 전개',                   desc: '짜릿하고 시원한 장면들',    scores: { action: 3 } },
      { emoji: '💕', text: '로맨스나 감성적인 영화',                    desc: '마음이 울컥하는 이야기',    scores: { romance: 3, emotion: 2 } },
      { emoji: '🏆', text: '목표를 향해 나아가는 스포츠·청춘물',        desc: '열정과 성장이 느껴지는',    scores: { growth: 3, action: 1 } },
    ],
  },
  {
    id: 'q3',
    question: '복잡한 세계관이나 설정은\n어느 정도까지 괜찮나요?',
    options: [
      { emoji: '🙂', text: '복잡한 건 싫어요. 바로 이해되는 게 좋아요', desc: '직관적이고 친근한 세계관',  scores: { complexity: 1 } },
      { emoji: '🤔', text: '조금 낯선 설정은 괜찮아요',                 desc: '적당한 세계관 확장',        scores: { complexity: 2 } },
      { emoji: '✨', text: '판타지나 능력 배틀도 괜찮아요',              desc: '장르 특유의 설정도 OK',     scores: { complexity: 3, fantasy: 2 } },
      { emoji: '🧩', text: '설정이 복잡해도 재미있으면 상관없어요',      desc: '깊은 세계관도 환영',        scores: { complexity: 4, fantasy: 2 } },
    ],
  },
  {
    id: 'q4',
    question: '몇 편 정도가\n부담 없나요?',
    options: [
      { emoji: '🎬', text: '영화 한 편이면 좋아요',              desc: '1~2시간 완결 작품',           scores: { length: 1 } },
      { emoji: '📺', text: '12화 정도면 괜찮아요',               desc: '한 시즌, 가볍게 완주 가능',   scores: { length: 2 } },
      { emoji: '📚', text: '24화 정도까지는 볼 수 있어요',        desc: '두 시즌까지 도전 가능',       scores: { length: 3 } },
      { emoji: '🌊', text: '재미있으면 시즌이 길어도 괜찮아요',   desc: '긴 여정도 환영',              scores: { length: 4 } },
    ],
  },
  {
    id: 'q5',
    question: '잔인하거나 어두운 분위기는\n괜찮나요?',
    options: [
      { emoji: '🌈', text: '피하고 싶어요. 밝고 편한 게 좋아요',    desc: '부드럽고 밝은 분위기',          scores: { violence: 1, healing: 1 } },
      { emoji: '🌤',  text: '조금은 괜찮지만 너무 무거운 건 싫어요', desc: '적당한 긴장감 정도는 OK',       scores: { violence: 2 } },
      { emoji: '🌩',  text: '스토리가 좋으면 어느 정도 괜찮아요',    desc: '내용이 좋으면 감수 가능',       scores: { violence: 3 } },
      { emoji: '⚔️',  text: '어둡고 강한 분위기도 좋아요',           desc: '강렬한 분위기를 즐겨요',        scores: { violence: 4, action: 1 } },
    ],
  },
  {
    id: 'q6',
    question: '캐릭터는 어떤 쪽이\n더 끌리나요?',
    options: [
      { emoji: '😊', text: '귀엽고 유쾌한 캐릭터',                  desc: '보는 것만으로 기분이 좋아지는',  scores: { comedy: 2, healing: 1 } },
      { emoji: '🌙', text: '조용하지만 깊은 사연이 있는 캐릭터',    desc: '알아갈수록 매력 있는',           scores: { emotion: 2, healing: 1, fantasy: 1 } },
      { emoji: '📈', text: '목표를 향해 성장하는 캐릭터',            desc: '점점 강해지고 나아가는',         scores: { growth: 3 } },
      { emoji: '⚡', text: '강하고 멋있는 전투형 캐릭터',            desc: '강렬하고 카리스마 있는',         scores: { action: 3, fantasy: 1 } },
    ],
  },
  {
    id: 'q7',
    question: '애니에서 가장 중요하게\n보는 건 무엇인가요?',
    options: [
      { emoji: '📖', text: '스토리가 쉽게 이해되는 것',    desc: '처음부터 끝까지 따라가기 편한',  scores: { comedy: 1, healing: 1 } },
      { emoji: '💫', text: '캐릭터가 매력적인 것',         desc: '인물에 빠져드는 재미',           scores: { comedy: 1, growth: 1, emotion: 1 } },
      { emoji: '🎨', text: '작화와 연출이 좋은 것',        desc: '눈이 즐거운 영상미',             scores: { action: 2, fantasy: 1 } },
      { emoji: '✨', text: '보고 나서 여운이 남는 것',     desc: '며칠이 지나도 기억에 남는',      scores: { emotion: 3, healing: 1 } },
    ],
  },
  {
    id: 'q8',
    question: '첫 애니를 고른다면\n어떤 느낌이면 좋겠나요?',
    options: [
      { emoji: '😌', text: '부담 없이 웃으며 시작하고 싶어요',          desc: '편하게 즐길 수 있는 작품',          scores: { comedy: 2, healing: 2 } },
      { emoji: '💭', text: '한 편 보고 오래 기억에 남았으면 해요',       desc: '여운이 남는 특별한 첫 작품',        scores: { emotion: 3, healing: 1 } },
      { emoji: '🎯', text: '처음부터 확 몰입되는 작품이면 좋겠어요',     desc: '바로 빠져드는 강렬한 시작',         scores: { action: 2, growth: 1 } },
      { emoji: '💪', text: '다 보고 나면 나도 뭔가 해보고 싶어지는',    desc: '열정을 불어넣어 주는 작품',         scores: { growth: 3 } },
    ],
  },
];

// ─── 결과 유형 ────────────────────────────────────────────────────────────────
const RESULT_TYPES = {
  light: {
    type: '가볍게 시작하는 입문자',
    emoji: '😊',
    gradient: 'linear-gradient(135deg, #FFE9F3 0%, #FFEEE0 100%)',
    desc: '당신은 복잡한 설정보다 캐릭터의 매력과 편안한 분위기를 중요하게 보는 편이에요.\n처음부터 무겁게 들어가기보다는, 웃으면서 자연스럽게 애니에 익숙해질 수 있는 작품이 잘 맞아요.',
    animes: [
      { theme: 'spy',      title: '스파이 패밀리',    reason: '남녀노소 부담 없이 즐기는 코미디 첩보극. 단 한 화만 봐도 캐릭터에 빠져들어요.' },
      { theme: 'horimiya', title: '호리미야',          reason: '학교 로맨스를 현실적이고 따뜻하게 담은 작품. 공감 가는 장면이 가득해요.' },
      { theme: 'haikyu',   title: '하이큐!!',          reason: '스포츠를 몰라도 캐릭터에 빠져드는 청춘 성장물. 보다 보면 응원하게 돼요.' },
      { theme: 'bocchi',   title: '보치 더 록!',       reason: '내성적인 소녀의 음악 성장기. 공감되는 순간들이 많아 웃으면서 보게 돼요.' },
      { theme: 'yourname', title: '너의 이름은.',      reason: '영화 한 편으로 시작하고 싶다면 바로 이것. 전 세계가 인정한 입문 추천작이에요.' },
    ],
  },
  emotion: {
    type: '감성적인 여운형',
    emoji: '🌸',
    gradient: 'linear-gradient(135deg, #E4EFFF 0%, #ECE3FF 100%)',
    desc: '당신은 빠른 전개보다 감정선과 여운을 중요하게 보는 편이에요.\n애니를 처음 본다면, 영상미와 감정이 오래 남는 작품으로 시작하는 걸 추천해요.',
    animes: [
      { theme: 'violet',      title: '바이올렛 에버가든', reason: '아름다운 영상미와 깊은 감정선. 다 보고 나면 한동안 멍해질 수 있어요.' },
      { theme: 'yourname',    title: '너의 이름은.',      reason: '단 한 편으로 애니의 매력을 온전히 느낄 수 있는, 전 세계가 인정한 영화.' },
      { theme: 'springday',   title: '4월은 너의 거짓말', reason: '음악과 함께 펼쳐지는 설레고 가슴 아픈 이야기. 결말이 오래 남아요.' },
      { theme: 'silentvoice', title: '목소리의 형태',     reason: '잔잔하지만 묵직한 여운이 오래 남는 청춘 드라마. 다 보고 나서도 계속 생각나요.' },
      { theme: 'horimiya',    title: '호리미야',          reason: '두 사람이 서로의 진짜 모습을 알아가는, 따뜻하고 현실적인 로맨스예요.' },
    ],
  },
  action: {
    type: '몰입형 액션 입문자',
    emoji: '⚡',
    gradient: 'linear-gradient(135deg, #FFE2D6 0%, #FFD9E6 100%)',
    desc: '당신은 초반부터 확 몰입되는 전개와 눈에 띄는 연출을 좋아하는 편이에요.\n애니의 장점인 액션, 음악, 작화를 바로 느낄 수 있는 작품이 잘 맞아요.',
    animes: [
      { theme: 'kimetsu',   title: '귀멸의 칼날',           reason: '압도적인 작화와 감동적인 스토리가 함께. 1화부터 멈출 수가 없어요.' },
      { theme: 'mha',       title: '나의 히어로 아카데미아', reason: '히어로 배틀과 성장 스토리를 동시에. 캐릭터 하나하나가 매력적이에요.' },
      { theme: 'jujutsu',   title: '주술회전',               reason: '스타일리시한 연출과 빠른 전개로 시작부터 바로 빠져들어요.' },
      { theme: 'haikyu',    title: '하이큐!!',               reason: '실제 경기처럼 손에 땀이 나는 배구 배틀. 스포츠를 몰라도 전혀 상관없어요.' },
      { theme: 'cyberpunk', title: '사이버펑크: 엣지러너',   reason: '10화 완결, 짧고 강렬한 인상을 남기는 작품. 넷플릭스에서 바로 볼 수 있어요.' },
    ],
  },
  growth: {
    type: '성장 서사 선호형',
    emoji: '🔥',
    gradient: 'linear-gradient(135deg, #FFE9DC 0%, #FCE0F0 100%)',
    desc: '당신은 인물이 목표를 향해 나아가고, 관계 속에서 성장하는 이야기에 잘 몰입하는 편이에요.\n다 보고 나면 괜히 나도 뭔가 시작하고 싶어지는 작품들이 잘 맞아요.',
    animes: [
      { theme: 'haikyu',  title: '하이큐!!',                reason: '라이벌과 함께 성장하는 청춘 스포츠의 교과서. 응원하다 보면 눈물이 나요.' },
      { theme: 'mha',     title: '나의 히어로 아카데미아',   reason: '제로에서 최고를 향해 달려가는 성장 서사. 보는 내내 힘이 나요.' },
      { theme: 'kimetsu', title: '귀멸의 칼날',              reason: '가족을 지키려는 의지와 성장이 감동적으로 얽혀 있는 작품이에요.' },
      { theme: 'frieren', title: '장송의 프리렌',            reason: '수백 년의 시간을 돌아보며 뒤늦게 깨닫는 성장. 잔잔하지만 깊이 와닿아요.' },
      { theme: 'spy',     title: '스파이 패밀리',            reason: '가족 관계 속에서 조금씩 서로를 향해 성장하는, 따뜻하고 유쾌한 이야기예요.' },
    ],
  },
  fantasy: {
    type: '잔잔한 판타지형',
    emoji: '✨',
    gradient: 'linear-gradient(135deg, #E5DCFF 0%, #D7E8FF 100%)',
    desc: '당신은 화려한 사건보다 분위기, 세계관, 감정의 흐름을 천천히 따라가는 이야기에 끌리는 편이에요.\n조용하지만 오래 남는 판타지 작품으로 시작해보는 걸 추천해요.',
    animes: [
      { theme: 'frieren',     title: '장송의 프리렌',     reason: '모험이 끝난 뒤의 이야기. 조용하지만 보다 보면 마음이 꽉 찰 거예요.' },
      { theme: 'violet',      title: '바이올렛 에버가든', reason: '아름다운 세계관 속에서 감정을 배워가는 소녀의 여정이 길게 남아요.' },
      { theme: 'silentvoice', title: '목소리의 형태',     reason: '잔잔하지만 묵직한 여운이 오래 남는 청춘 드라마예요.' },
      { theme: 'yourname',    title: '너의 이름은.',      reason: '판타지적인 설정 속에 현실적인 감정이 담긴 영화. 처음 보기에 딱 좋아요.' },
      { theme: 'springday',   title: '4월은 너의 거짓말', reason: '음악이 흐르는 세계에서 펼쳐지는 따뜻하고 슬픈 이야기. 여운이 오래 남아요.' },
    ],
  },
};

// ─── 점수 계산 ────────────────────────────────────────────────────────────────
function calcScores(answers) {
  const s = {
    comedy: 0, emotion: 0, action: 0, growth: 0,
    fantasy: 0, romance: 0, healing: 0,
    complexity: 2, violence: 2, length: 3,
  };
  QUESTIONS.forEach(q => {
    const sel = answers[q.id];
    if (sel == null) return;
    Object.entries(q.options[sel].scores).forEach(([key, val]) => {
      if (key === 'complexity' || key === 'violence' || key === 'length') {
        s[key] = val;
      } else {
        s[key] += val;
      }
    });
  });
  return s;
}

function determineResult(s) {
  if (s.action >= 5 && s.violence >= 3) return RESULT_TYPES.action;
  if (s.growth >= 6)                     return RESULT_TYPES.growth;
  if (s.emotion >= 5 || (s.emotion >= 3 && s.romance >= 3)) return RESULT_TYPES.emotion;
  if (s.fantasy >= 4 && s.action < 4)   return RESULT_TYPES.fantasy;
  if (s.growth >= 4)                     return RESULT_TYPES.growth;
  return RESULT_TYPES.light;
}

// ─── ProgressBar ─────────────────────────────────────────────────────────────
function ProgressBar({ current, total }) {
  return (
    <div style={{ display: 'flex', gap: 5 }}>
      {Array.from({ length: total }, (_, i) => (
        <div key={i} style={{
          height: 4, flex: 1, borderRadius: 99,
          background: i < current
            ? 'linear-gradient(90deg, var(--lav), var(--sky))'
            : 'var(--ink-5)',
          transition: 'background 0.35s ease',
        }} />
      ))}
    </div>
  );
}

// ─── IntroScreen ─────────────────────────────────────────────────────────────
function IntroScreen({ onStart }) {
  return (
    <div className="tt-intro">
      <span className="eyebrow"><span className="dot"></span>3분 취향 테스트</span>
      <h1 className="h1" style={{ marginTop: 20 }}>애니를 잘 몰라도<br />괜찮아요.</h1>
      <p className="lead" style={{ maxWidth: 480 }}>
        평소 좋아하는 이야기의 분위기만 골라주세요.<br />
        오프닝이 당신에게 딱 맞는 첫 작품을 골라드릴게요.
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 28, flexWrap: 'wrap' }}>
        {['8가지 질문', '약 3분 소요', '정답 없음'].map(tag => (
          <span key={tag} className="eyebrow" style={{ fontSize: 12 }}>{tag}</span>
        ))}
      </div>
      <button
        className="btn btn-primary"
        style={{ marginTop: 36, height: 56, fontSize: 17, padding: '0 36px' }}
        onClick={onStart}
      >
        테스트 시작하기
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
      </button>
    </div>
  );
}

// ─── QuestionScreen ───────────────────────────────────────────────────────────
function QuestionScreen({ question, qIndex, total, existingAnswer, onSelect, onBack }) {
  const [selecting, setSelecting] = React.useState(null);

  const handleSelect = (i) => {
    setSelecting(i);
    setTimeout(() => { setSelecting(null); onSelect(i); }, 280);
  };

  return (
    <div className="tt-question">
      <div className="tt-progress">
        <div className="tt-progress-label">
          <span style={{ fontWeight: 700, color: 'var(--lav-deep)', fontSize: 13 }}>Q{qIndex + 1} / {total}</span>
          <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>정답은 없어요. 지금 끌리는 쪽을 골라주세요.</span>
        </div>
        <ProgressBar current={qIndex + 1} total={total} />
      </div>

      <h2 className="h2 tt-q-text">{question.question}</h2>

      <div className="tt-options">
        {question.options.map((opt, i) => (
          <button
            key={i}
            className={
              'tt-option' +
              (existingAnswer === i ? ' tt-selected' : '') +
              (selecting === i ? ' tt-selecting' : '')
            }
            onClick={() => handleSelect(i)}
          >
            <span className="tt-option-emoji">{opt.emoji}</span>
            <div className="tt-option-body">
              <span className="tt-option-text">{opt.text}</span>
              <span className="tt-option-desc">{opt.desc}</span>
            </div>
            <span className="tt-option-check">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </span>
          </button>
        ))}
      </div>

      {qIndex > 0 && (
        <button className="tt-prev" onClick={onBack}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          이전 질문
        </button>
      )}
    </div>
  );
}

// ─── LoadingScreen ────────────────────────────────────────────────────────────
function LoadingScreen() {
  const [dots, setDots] = React.useState('');
  React.useEffect(() => {
    const t = setInterval(() => setDots(d => d.length < 3 ? d + '.' : ''), 450);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="tt-loading">
      <div className="tt-loading-star">✦</div>
      <p className="tt-loading-text">당신에게 맞는 첫 애니를 고르는 중{dots}</p>
      <p style={{ fontSize: 14, color: 'var(--ink-3)', marginTop: 10, maxWidth: 360, textAlign: 'center', lineHeight: 1.6 }}>
        오프닝은 평점보다, 처음 보는 사람이 부담 없이 끝까지 볼 수 있는지를 기준으로 추천해요.
      </p>
    </div>
  );
}

// ─── ResultScreen ─────────────────────────────────────────────────────────────
function ResultScreen({ result, onReset, onBack }) {
  return (
    <div className="tt-result">
      <div className="tt-result-head" style={{ background: result.gradient }}>
        <div style={{ fontSize: 52, lineHeight: 1 }}>{result.emoji}</div>
        <span className="eyebrow" style={{ marginTop: 14 }}><span className="dot"></span>당신의 취향 유형</span>
        <h2 className="h2" style={{ marginTop: 10 }}>{result.type}</h2>
        <p className="tt-result-desc">{result.desc}</p>
      </div>

      <div className="tt-result-body">
        <div className="tt-result-title-block">
          <h3 className="h3">당신의 첫 애니 후보가 도착했어요.</h3>
          <p className="sub" style={{ marginTop: 6 }}>오프닝이 고른 5편이에요. 어느 것부터 시작해도 좋아요.</p>
        </div>

        <div className="tt-result-cards">
          {result.animes.map((anime, i) => (
            <div key={i} className="tt-result-card" style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="tt-result-poster">
                <Poster theme={anime.theme} title={anime.title} hideTitle />
              </div>
              <div className="tt-result-info">
                <div className="tt-result-num">No.{i + 1}</div>
                <div className="tt-result-anime-title">{anime.title}</div>
                <p className="tt-result-reason">{anime.reason}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="tt-result-actions">
          <button className="btn btn-secondary" onClick={onReset}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            다시 테스트하기
          </button>
          <button className="btn btn-primary" onClick={onBack}>
            홈으로 돌아가기
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── TasteTestPage ────────────────────────────────────────────────────────────
function TasteTestPage({ onBack }) {
  const [step, setStep] = React.useState('intro');
  const [answers, setAnswers] = React.useState({});
  const [result, setResult] = React.useState(null);

  const qIndex = typeof step === 'number' ? step : -1;
  const currentQ = qIndex >= 0 ? QUESTIONS[qIndex] : null;

  const handleStart = () => setStep(0);

  const handleSelect = (optionIndex) => {
    const newAnswers = { ...answers, [currentQ.id]: optionIndex };
    setAnswers(newAnswers);
    if (qIndex < QUESTIONS.length - 1) {
      setStep(qIndex + 1);
    } else {
      setStep('loading');
      setTimeout(() => {
        setResult(determineResult(calcScores(newAnswers)));
        setStep('result');
      }, 2000);
    }
  };

  const handleBack = () => {
    if (qIndex > 0) setStep(qIndex - 1);
    else setStep('intro');
  };

  const handleReset = () => {
    setStep('intro');
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="tt-page">
      <button className="tt-back" onClick={onBack}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        홈으로
      </button>

      {step === 'intro'  && <IntroScreen onStart={handleStart} />}
      {currentQ         && <QuestionScreen question={currentQ} qIndex={qIndex} total={QUESTIONS.length} existingAnswer={answers[currentQ.id]} onSelect={handleSelect} onBack={handleBack} />}
      {step === 'loading' && <LoadingScreen />}
      {step === 'result'  && result && <ResultScreen result={result} onReset={handleReset} onBack={onBack} />}
    </div>
  );
}

window.TasteTestPage = TasteTestPage;
