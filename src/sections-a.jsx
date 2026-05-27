/* global React, Poster, DetailPoster */

// ============ NAV ============
function Nav({ onStartTest }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState('홈');
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const items = ['홈', '취향 테스트', '입문 추천', '장르 가이드', '작품 검색'];
  return (
    <nav className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap nav-inner">
        <a href="#" className="logo">
          <span className="logo-mark"><span className="spark"></span></span>
          <span>오프닝</span>
        </a>
        <div className="nav-menu">
          {items.map(label => (
            <a
              key={label}
              href="#"
              className={'nav-link' + (active === label ? ' active' : '')}
              onClick={(e) => {
                e.preventDefault();
                setActive(label);
                if (label === '취향 테스트') onStartTest?.();
              }}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="nav-right">
          <button className="icon-btn" aria-label="검색">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </button>
          <button className="btn btn-sm btn-secondary">로그인</button>
          <button className="btn btn-sm btn-primary" onClick={() => onStartTest?.()}>시작하기</button>
        </div>
      </div>
    </nav>
  );
}

// ============ HERO ============
function Hero({ onStartTest }) {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="blob a"></div>
        <div className="blob b"></div>
        <div className="blob c"></div>
        <div className="blob d"></div>
        <svg className="spark-deco s1" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0 L13.5 9 L24 12 L13.5 15 L12 24 L10.5 15 L0 12 L10.5 9 Z" /></svg>
        <svg className="spark-deco s2" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0 L13.5 9 L24 12 L13.5 15 L12 24 L10.5 15 L0 12 L10.5 9 Z" /></svg>
        <svg className="spark-deco s3" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0 L13.5 9 L24 12 L13.5 15 L12 24 L10.5 15 L0 12 L10.5 9 Z" /></svg>
      </div>
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><span className="dot"></span>애니 입문자를 위한 큐레이션</span>
            <h1 className="h1">처음 보는 애니,<br />어디서부터<br />시작할지 모르겠다면.</h1>
            <p className="lead">오프닝이 당신의 취향에 맞는<br />첫 번째 작품을 찾아드릴게요.</p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => onStartTest?.()}>
                내 첫 애니 찾기
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
              </button>
              <button className="btn btn-secondary">입문 추천 둘러보기</button>
            </div>
            <div className="hero-meta">
              <div className="avatars">
                <div className="avatar" style={{ background: 'linear-gradient(135deg,#FFC8DD,#FFB0CC)' }}></div>
                <div className="avatar" style={{ background: 'linear-gradient(135deg,#C8B5FF,#A88DFF)' }}></div>
                <div className="avatar" style={{ background: 'linear-gradient(135deg,#A8D2FF,#7AB0F0)' }}></div>
                <div className="avatar" style={{ background: 'linear-gradient(135deg,#A8E6CB,#7ACFAA)' }}></div>
              </div>
              <div className="hero-meta-text">
                지금 <b>12,840명</b>의 입문자가<br />첫 애니를 시작했어요
              </div>
            </div>
          </div>
          <div className="poster-stage">
            <Poster theme="frieren" title="잔잔한 판타지" titleEn="QUIET FANTASY" badge="입문 추천" className="p1" />
            <Poster theme="springday" title="봄날의 기억" titleEn="SPRING MEMORY" className="p2" />
            <Poster theme="cyberpunk" title="네온 시티" titleEn="NEON CITY" className="p3" />
            <Poster theme="silentvoice" title="여운" titleEn="ECHO" className="p4" />
            <Poster theme="bocchi" title="음악실에서" titleEn="MELODY" className="p5" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ SEARCH ============

// AniList에 한국어 synonym이 없는 작품 — 검색어 → AniList 검색어 / ID → 한국어 표시명
// 형식: 한국어검색어: { search: 'AniList 검색어', id: AniList_ID, ko: '표시할 한국어 제목' }
const KO_ANIME_DATA = [
  // ── 클래식 / 어린이 ──────────────────────────────────────────────────────────
  { terms: ['짱구는 못말려', '짱구'],                  search: 'Crayon Shin-chan',                              id: 966,    ko: '짱구는 못말려' },
  { terms: ['도라에몽'],                               search: 'Doraemon',                                     id: null,   ko: '도라에몽' },
  { terms: ['명탐정 코난', '코난'],                    search: 'Detective Conan',                              id: 235,    ko: '명탐정 코난' },
  { terms: ['포켓몬', '포켓몬스터'],                   search: 'Pokemon',                                      id: 527,    ko: '포켓몬스터' },
  { terms: ['세일러문'],                               search: 'Sailor Moon',                                  id: 530,    ko: '미소녀전사 세일러문' },
  { terms: ['카드캡터 사쿠라'],                        search: 'Cardcaptor Sakura',                            id: 232,    ko: '카드캡터 사쿠라' },
  { terms: ['드래곤볼'],                               search: 'Dragon Ball',                                  id: 223,    ko: '드래곤볼' },
  { terms: ['드래곤볼Z', '드래곤볼 Z'],                search: 'Dragon Ball Z',                                id: 813,    ko: '드래곤볼Z' },
  { terms: ['드래곤볼 슈퍼'],                          search: 'Dragon Ball Super',                            id: 21175,  ko: '드래곤볼 슈퍼' },
  { terms: ['은혼'],                                   search: 'Gintama',                                      id: 918,    ko: '은혼' },
  { terms: ['유유백서'],                               search: 'Yu Yu Hakusho',                                id: 392,    ko: '유유백서' },
  { terms: ['GTO', '그레이트 티처 오니즈카'],          search: 'Great Teacher Onizuka',                        id: 245,    ko: 'GTO' },
  // ── 소년 / 액션 ──────────────────────────────────────────────────────────────
  { terms: ['원피스'],                                 search: 'One Piece',                                    id: 21,     ko: '원피스' },
  { terms: ['나루토'],                                 search: 'Naruto',                                       id: 20,     ko: '나루토' },
  { terms: ['나루토 질풍전'],                          search: 'Naruto Shippuden',                             id: 1735,   ko: '나루토 질풍전' },
  { terms: ['블리치'],                                 search: 'Bleach',                                       id: 269,    ko: '블리치' },
  { terms: ['페어리 테일'],                            search: 'Fairy Tail',                                   id: 6702,   ko: '페어리 테일' },
  { terms: ['진격의 거인', '진거'],                    search: 'Attack on Titan',                              id: 16498,  ko: '진격의 거인' },
  { terms: ['데스노트'],                               search: 'Death Note',                                   id: 1535,   ko: '데스노트' },
  { terms: ['강철의 연금술사', '강연'],                search: 'Fullmetal Alchemist',                          id: 5114,   ko: '강철의 연금술사: 브라더후드' },
  { terms: ['소드 아트 온라인', 'SAO', '사오'],        search: 'Sword Art Online',                             id: 11757,  ko: '소드 아트 온라인' },
  { terms: ['도쿄 구울'],                              search: 'Tokyo Ghoul',                                  id: 20605,  ko: '도쿄 구울' },
  { terms: ['원펀맨'],                                 search: 'One Punch Man',                                id: 21087,  ko: '원펀맨' },
  { terms: ['헌터x헌터', '헌터헌터', 'HxH'],           search: 'Hunter x Hunter',                              id: 11061,  ko: '헌터×헌터' },
  { terms: ['블랙 클로버'],                            search: 'Black Clover',                                 id: 97940,  ko: '블랙 클로버' },
  { terms: ['닥터 스톤'],                              search: 'Dr. Stone',                                    id: 105333, ko: '닥터 스톤' },
  { terms: ['약속의 네버랜드'],                        search: 'The Promised Neverland',                       id: 101759, ko: '약속의 네버랜드' },
  { terms: ['암살교실'],                               search: 'Assassination Classroom',                      id: 20755,  ko: '암살교실' },
  { terms: ['모브사이코100', '모브사이코'],             search: 'Mob Psycho 100',                               id: 21507,  ko: '모브 사이코 100' },
  { terms: ['아카메가킬', '아카메 가 킬'],             search: 'Akame ga Kill',                                id: 20613,  ko: '아카메가 킬!' },
  { terms: ['빈란드 사가'],                            search: 'Vinland Saga',                                 id: 101348, ko: '빈란드 사가' },
  { terms: ['일곱개의 대죄', '일대죄'],                search: 'Nanatsu no Taizai',                            id: 20789,  ko: '일곱 개의 대죄' },
  { terms: ['청의 엑소시스트', '청엑'],                search: 'Blue Exorcist',                                id: 9919,   ko: '청의 엑소시스트' },
  { terms: ['죠죠', '죠죠의 기묘한 모험'],             search: "JoJo's Bizarre Adventure",                     id: 14719,  ko: '죠죠의 기묘한 모험' },
  { terms: ['식극의 소마', '식극'],                    search: 'Food Wars',                                    id: 20923,  ko: '식극의 소마' },
  { terms: ['메이드인어비스', '메이드 인 어비스'],      search: 'Made in Abyss',                                id: 97986,  ko: '메이드 인 어비스' },
  { terms: ['소울이터'],                               search: 'Soul Eater',                                   id: 3588,   ko: '소울 이터' },
  { terms: ['그렌라간'],                               search: 'Gurren Lagann',                                id: 2001,   ko: '천원돌파 그렌라간' },
  { terms: ['도로로'],                                 search: 'Dororo',                                       id: 101347, ko: '도로로' },
  { terms: ['단다단'],                                 search: 'Dandadan',                                     id: 171018, ko: '단다단' },
  { terms: ['화염의 소방대', '소방대'],                search: 'Fire Force',                                   id: 105310, ko: '화염의 소방대' },
  { terms: ['종말의 세라프'],                          search: 'Seraph of the End',                            id: 20829,  ko: '종말의 세라프' },
  { terms: ['블루록'],                                 search: 'Blue Lock',                                    id: 137822, ko: '블루 록' },
  { terms: ['도쿄 리벤저스'],                          search: 'Tokyo Revengers',                              id: 120120, ko: '도쿄 리벤저스' },
  { terms: ['에이티식스', '86'],                       search: '86 Eighty Six',                                id: 116589, ko: '에이티식스' },
  { terms: ['킬라킬', '킬 라 킬'],                     search: 'Kill la Kill',                                 id: 18679,  ko: '킬 라 킬' },
  { terms: ['다링인더프랑XX', '다링인더프랑크스'],      search: 'Darling in the FranXX',                        id: 99423,  ko: '다링 인 더 프랑XX' },
  { terms: ['갑철성의 카바네리', '카바네리'],           search: 'Kabaneri of the Iron Fortress',                id: 21196,  ko: '갑철성의 카바네리' },
  { terms: ['보루토'],                                 search: 'Boruto',                                       id: 97938,  ko: '보루토: 나루토 넥스트 제너레이션즈' },
  { terms: ['마슐레'],                                 search: 'Mashle',                                       id: 151801, ko: '마슐레: 마법과 근육' },
  { terms: ['단간론파'],                               search: 'Danganronpa',                                  id: 16592,  ko: '단간론파' },
  { terms: ['길티크라운'],                             search: 'Guilty Crown',                                 id: 10793,  ko: '길티 크라운' },
  { terms: ['기생수'],                                 search: 'Parasyte',                                     id: 20623,  ko: '기생수 -더 그레이-' },
  { terms: ['사무라이 참플루'],                        search: 'Samurai Champloo',                             id: 205,    ko: '사무라이 참플루' },
  { terms: ['블랙 라군'],                              search: 'Black Lagoon',                                 id: 889,    ko: '블랙 라군' },
  { terms: ['듀라라라'],                               search: 'Durarara',                                     id: 6746,   ko: '듀라라라!!' },
  { terms: ['바카노'],                                 search: 'Baccano',                                      id: 2251,   ko: '바카노!' },
  { terms: ['헬싱', '헬싱 얼티메이트'],                search: 'Hellsing Ultimate',                            id: 777,    ko: '헬싱 얼티메이트' },
  { terms: ['몬스터'],                                 search: 'Monster',                                      id: 19,     ko: '몬스터' },
  { terms: ['베르세르크'],                             search: 'Berserk',                                      id: 33,     ko: '베르세르크' },
  { terms: ['다크댄블랙', '다크 댄 블랙'],              search: 'Darker than Black',                            id: 2025,   ko: '다크 댄 블랙' },
  { terms: ['가치아쿠타'],                             search: 'Gachiakuta',                                   id: 178025, ko: '가치아쿠타' },
  // ── 이세계 / 판타지 ──────────────────────────────────────────────────────────
  { terms: ['리제로', '리 : 제로'],                    search: 'Re:Zero',                                      id: 21355,  ko: '리제로부터 시작하는 이세계 생활' },
  { terms: ['코노스바'],                               search: 'KonoSuba',                                     id: 21202,  ko: '이 멋진 세계에 축복을!' },
  { terms: ['전생 슬라임', '슬라임 전생'],              search: 'That Time I Got Reincarnated as a Slime',      id: 101280, ko: '전생했더니 슬라임이었던 건에 대하여' },
  { terms: ['오버로드'],                               search: 'Overlord',                                     id: 20832,  ko: '오버로드' },
  { terms: ['노 게임 노 라이프', '노겜'],               search: 'No Game No Life',                              id: 19815,  ko: '노 게임 노 라이프' },
  { terms: ['코드 기아스'],                            search: 'Code Geass',                                   id: 1575,   ko: '코드 기아스' },
  { terms: ['방패용사'],                               search: 'Rising of the Shield Hero',                    id: 99263,  ko: '방패 용사의 성공담' },
  { terms: ['무직전생'],                               search: 'Mushoku Tensei',                               id: 108465, ko: '무직전생 ~이세계에 가면 진심을 다한다~' },
  { terms: ['실력지상주의교실', '요우코소'],            search: 'Classroom of the Elite',                       id: 98659,  ko: '실력지상주의 교실' },
  { terms: ['단마치', '던전에서 만남'],                search: 'Is It Wrong to Try to Pick Up Girls in a Dungeon', id: 20920, ko: '던전에서 만남을 추구하면 안 되는 걸까' },
  { terms: ['마기'],                                   search: 'Magi: The Labyrinth of Magic',                 id: 14513,  ko: '마기' },
  { terms: ['노라가미'],                               search: 'Noragami',                                     id: 20447,  ko: '노라가미' },
  { terms: ['엔젤비트', '엔젤 비트'],                  search: 'Angel Beats',                                  id: 6547,   ko: '엔젤 비트!' },
  { terms: ['마왕님 알바중', '마왕님'],                search: 'The Devil is a Part-Timer',                    id: 15809,  ko: '하타라쿠 마오사마!' },
  { terms: ['제로의 사역마'],                          search: 'The Familiar of Zero',                         id: 1195,   ko: '제로의 사역마' },
  { terms: ['마법과고교의 열등생', '마법과고교'],       search: 'The Irregular at Magic High School',           id: 20458,  ko: '마법과 고교의 열등생' },
  { terms: ['낙제기사의 영웅담'],                      search: 'Chivalry of a Failed Knight',                  id: 21092,  ko: '낙제기사의 영웅담' },
  { terms: ['카케구루이'],                             search: 'Kakegurui',                                    id: 98314,  ko: '카케구루이' },
  { terms: ['데이트어라이브'],                         search: 'Date A Live',                                  id: 15583,  ko: '데이트 어 라이브' },
  { terms: ['악역영애'],                               search: 'My Next Life as a Villainess',                 id: 104647, ko: '내 다음 생은 악역 영애!' },
  { terms: ['오등분의 신부'],                          search: 'The Quintessential Quintuplets',                id: 103572, ko: '오등분의 신부' },
  { terms: ['하이스쿨DxD', '하이스쿨 DxD'],           search: 'High School DxD',                              id: 11617,  ko: '하이스쿨 D×D' },
  { terms: ['신만이 아는 세계'],                       search: 'The World God Only Knows',                     id: 8525,   ko: '신만이 아는 세계' },
  // ── 로맨스 / 일상 ────────────────────────────────────────────────────────────
  { terms: ['토라도라'],                               search: 'Toradora',                                     id: 4224,   ko: '토라도라!' },
  { terms: ['클라나드'],                               search: 'Clannad',                                      id: 2167,   ko: '클라나드' },
  { terms: ['클라나드 애프터스토리'],                   search: 'Clannad After Story',                          id: 4181,   ko: '클라나드 ~애프터 스토리~' },
  { terms: ['케이온'],                                 search: 'K-On!',                                        id: 5680,   ko: 'K-ON!' },
  { terms: ['카구야', '카구야 님'],                    search: 'Kaguya-sama: Love Is War',                     id: 101921, ko: '카구야 님은 고백받고 싶어' },
  { terms: ['호리미야'],                               search: 'Horimiya',                                     id: 124080, ko: '호리미야' },
  { terms: ['4월은 너의 거짓말', '너의 거짓말'],        search: 'Your Lie in April',                            id: 20665,  ko: '4월은 너의 거짓말' },
  { terms: ['오레가이루', '내 청춘 러브코미디'],        search: 'My Teen Romantic Comedy SNAFU',                id: 14813,  ko: '역시 내 청춘 러브코미디는 잘못됐다.' },
  { terms: ['너에게 닿기를'],                          search: 'Kimi ni Todoke',                               id: 6045,   ko: '너에게 닿기를' },
  { terms: ['아오하루 라이드'],                        search: 'Ao Haru Ride',                                 id: 20596,  ko: '아오하루×라이드' },
  { terms: ['토니카와'],                               search: 'Tonikawa',                                     id: 116267, ko: '토니카와: 달의 저쪽으로' },
  { terms: ['렌타여친', '렌타 여친'],                  search: 'Rent-a-Girlfriend',                            id: 113813, ko: '렌탈 여친' },
  { terms: ['니세코이'],                               search: 'Nisekoi',                                      id: 18897,  ko: '니세코이' },
  { terms: ['달이 예쁘네요'],                          search: 'Tsuki ga Kirei',                               id: 98202,  ko: '달이 예쁘네요.' },
  { terms: ['게칸소녀 노자키군', '노자키군'],           search: 'Monthly Girls Nozaki-kun',                     id: 20668,  ko: '월간순정 노자키군' },
  { terms: ['골든타임'],                               search: 'Golden Time',                                  id: 17895,  ko: '골든 타임' },
  { terms: ['내 옆의 괴물군'],                         search: 'My Little Monster',                            id: 14227,  ko: '내 옆의 괴물군' },
  { terms: ['오타쿠에게 사랑은 어렵다'],               search: 'Wotakoi',                                      id: 99578,  ko: '오타쿠에게 사랑은 어렵다' },
  { terms: ['중2병', '중이병'],                        search: 'Chuunibyou demo Koi ga Shitai',                id: 14741,  ko: '중2병이라도 사랑이 하고 싶어!' },
  { terms: ['붉은머리의 백설공주'],                    search: 'Snow White with the Red Hair',                 id: 21058,  ko: '붉은 머리의 백설공주' },
  { terms: ['플라스틱 메모리즈'],                      search: 'Plastic Memories',                             id: 20872,  ko: '플라스틱 메모리즈' },
  { terms: ['리라이프'],                               search: 'ReLIFE',                                       id: 21049,  ko: '리라이프' },
  { terms: ['오란고교 호스트부'],                      search: 'Ouran High School Host Club',                  id: 853,    ko: '오란고교 호스트부' },
  { terms: ['메이드사마'],                             search: 'Maid Sama',                                    id: 7054,   ko: '회장님은 메이드 사마!' },
  { terms: ['프루츠바스켓', '후루츠바스켓'],            search: 'Fruits Basket',                                id: 105334, ko: '후르츠 바스켓' },
  { terms: ['유루캠', '유르캠프'],                     search: 'Yuru Camp',                                    id: 98444,  ko: '유루캠△' },
  { terms: ['바나나피쉬'],                             search: 'Banana Fish',                                  id: 100388, ko: '바나나 피쉬' },
  { terms: ['오레이모'],                               search: 'Oreimo',                                       id: 8769,   ko: '내 여동생이 이렇게 귀여울 리가 없어' },
  { terms: ['사쿠라장의 청춘'],                        search: 'Sakurasou no Pet na Kanojo',                   id: 13759,  ko: '사쿠라 장의 펫인 그녀' },
  { terms: ['럭키스타'],                               search: 'Lucky Star',                                   id: 1887,   ko: '럭키☆스타' },
  { terms: ['일상'],                                   search: 'Nichijou',                                     id: 10165,  ko: '일상' },
  { terms: ['남자고교생의 일상'],                      search: 'Daily Lives of High School Boys',               id: 11843,  ko: '남자 고교생의 일상' },
  { terms: ['코코로 커넥트'],                          search: 'Kokoro Connect',                               id: 11887,  ko: '코코로 커넥트' },
  { terms: ['사이키 쿠스오', '사이키'],                search: 'Saiki Kusuo no Psi Nan',                       id: 21804,  ko: '재앙의 사이키 쿠스오' },
  { terms: ['우주보다 먼 곳'],                         search: 'A Place Further than the Universe',            id: 99426,  ko: '우주보다 먼 곳' },
  { terms: ['그랜드블루'],                             search: 'Grand Blue',                                   id: 100922, ko: '그랜드 블루' },
  { terms: ['일하는 세포'],                            search: 'Cells at Work',                                id: 100977, ko: '하타라쿠 세포' },
  { terms: ['코미양', '코미 양'],                      search: 'Komi-san wa Komyushou Desu',                   id: null,   ko: '코미 양은 커뮤증이에요' },
  { terms: ['좀비랜드사가', '좀비랜드 사가'],           search: 'Zombie Land Saga',                             id: 103871, ko: '좀비랜드 사가' },
  { terms: ['오드택시'],                               search: 'Odd Taxi',                                     id: 128547, ko: '오드 택시' },
  { terms: ['메이드래곤', '코바야시의 메이드래곤'],     search: "Miss Kobayashi's Dragon Maid",                 id: 21776,  ko: '고바야시 씨네 메이드래곤' },
  { terms: ['3월의 라이온'],                           search: 'March Comes in Like a Lion',                   id: 21366,  ko: '3월의 라이온' },
  { terms: ['여명의 요나'],                            search: 'Yona of the Dawn',                             id: 20770,  ko: '여명의 요나' },
  { terms: ['바이올렛 에버가든'],                      search: 'Violet Evergarden',                            id: 21827,  ko: '바이올렛 에버가든' },
  { terms: ['나나'],                                   search: 'Nana',                                         id: 877,    ko: '나나' },
  // ── 마법소녀 / 스포츠 ────────────────────────────────────────────────────────
  { terms: ['마도카', '마법소녀 마도카'],               search: 'Puella Magi Madoka Magica',                    id: 9756,   ko: '마법소녀 마도카☆마기카' },
  { terms: ['리틀 위치 아카데미아'],                   search: 'Little Witch Academia',                        id: 21858,  ko: '리틀 위치 아카데미아' },
  { terms: ['쿠로코의 농구'],                          search: "Kuroko's Basketball",                          id: 11771,  ko: '쿠로코의 농구' },
  { terms: ['유리온아이스'],                           search: 'Yuri on Ice',                                  id: 21709,  ko: '유리!!! on ICE' },
  { terms: ['SK8'],                                    search: 'SK8 the Infinity',                             id: 124153, ko: 'SK∞ 에스케이에이트' },
  { terms: ['하이큐', '하이큐!!'],                     search: 'Haikyuu',                                      id: 20583,  ko: '하이큐!!' },
  // ── SF / 사이코 / 미스터리 ──────────────────────────────────────────────────
  { terms: ['에반게리온', '신세기 에반게리온'],         search: 'Neon Genesis Evangelion',                      id: 30,     ko: '신세기 에반게리온' },
  { terms: ['공각기동대'],                             search: 'Ghost in the Shell',                           id: 43,     ko: '공각기동대' },
  { terms: ['카우보이 비밥'],                          search: 'Cowboy Bebop',                                 id: 1,      ko: '카우보이 비밥' },
  { terms: ['사이코패스'],                             search: 'Psycho-Pass',                                  id: 13601,  ko: '사이코패스' },
  { terms: ['슈타인즈 게이트'],                        search: 'Steins;Gate',                                  id: 9253,   ko: '슈타인즈;게이트' },
  { terms: ['미래일기'],                               search: 'Future Diary',                                 id: 10620,  ko: '미래일기' },
  { terms: ['어나더'],                                 search: 'Another',                                      id: 11111,  ko: '어나더' },
  { terms: ['엘펜리드'],                               search: 'Elfen Lied',                                   id: 226,    ko: '엘펜리드' },
  { terms: ['데스퍼레이드'],                           search: 'Death Parade',                                 id: 20931,  ko: '데스 퍼레이드' },
  { terms: ['아노하나', '그날 본 꽃'],                  search: 'AnoHana',                                      id: 9989,   ko: '우리들이 알고 있던 그 꽃의 이름을 우리는 아직 모른다.' },
  { terms: ['NHK에서 오세요', 'NHK'],                  search: 'NHK ni Youkoso',                               id: 1210,   ko: 'NHK에 어서오세요!' },
  { terms: ['샬럿'],                                   search: 'Charlotte',                                    id: 20997,  ko: '샬럿' },
  { terms: ['문호 스트레이독스', '분고 스트레이독스'],  search: 'Bungo Stray Dogs',                             id: 21311,  ko: '문호 스트레이 독스' },
  { terms: ['잔향의 테러'],                            search: 'Terror in Resonance',                          id: 20661,  ko: '잔향의 테러' },
  { terms: ['데빌맨 크라이베이비'],                    search: 'Devilman Crybaby',                             id: 98460,  ko: '데빌맨 크라이베이비' },
  { terms: ['아키라'],                                 search: 'Akira',                                        id: 47,     ko: '아키라' },
  { terms: ['퍼펙트블루'],                             search: 'Perfect Blue',                                 id: 437,    ko: '퍼펙트 블루' },
  { terms: ['지옥락'],                                 search: 'Jigokuraku',                                   id: 128893, ko: '지옥락' },
  { terms: ['바케모노가타리', '모노가타리'],            search: 'Bakemonogatari',                               id: 5081,   ko: '바케모노가타리' },
  { terms: ['학원묵시록'],                             search: 'School-Live',                                  id: 8074,   ko: '학교생활!' },
  { terms: ['경계의 저편'],                            search: 'Beyond the Boundary',                          id: 18153,  ko: '경계의 저편' },
  // ── 최근 인기 ────────────────────────────────────────────────────────────────
  { terms: ['보치 더 록', '봇치', '봇치더록'],         search: 'Bocchi the Rock',                              id: 130003, ko: '봇치 더 록!' },
  { terms: ['왕자랭킹'],                               search: 'Ranking of Kings',                             id: 113717, ko: '왕자 랭킹' },
  { terms: ['섬머타임 렌더링'],                        search: 'Summertime Rendering',                         id: 129201, ko: '섬머타임 렌더링' },
  { terms: ['천국대마경'],                             search: 'Heavenly Delusion',                            id: 155783, ko: '천국대마경' },
  { terms: ['리코리스 리코일'],                        search: 'Lycoris Recoil',                               id: 143270, ko: '리코리스 리코일' },
  { terms: ['보석의 나라'],                            search: 'Land of the Lustrous',                         id: 98707,  ko: '보석의 나라' },
  { terms: ['다윈즈 게임'],                            search: "Darwin's Game",                                id: 105190, ko: '다윈즈 게임' },
  { terms: ['페이트 제로', '페이트/제로'],              search: 'Fate/Zero',                                    id: 10087,  ko: '페이트/제로' },
  { terms: ['페이트 스테이나이트', 'fate ubw'],        search: 'Fate Stay Night Unlimited Blade Works',        id: 19603,  ko: '페이트/스테이 나이트 [언리미티드 블레이드 웍스]' },
  { terms: ['마법사의 신부'],                          search: 'The Ancient Magus Bride',                      id: 98436,  ko: '마법사의 신부' },
  { terms: ['프루츠바스켓 2019'],                      search: 'Fruits Basket 2019',                           id: 105334, ko: '후르츠 바스켓 (2019)' },
  // ── 웹툰 원작 ────────────────────────────────────────────────────────────────
  { terms: ['신의 탑'],                                search: 'Tower of God',                                 id: 110513, ko: '신의 탑' },
  { terms: ['갓 오브 하이스쿨', '갓오하'],              search: 'The God of High School',                       id: 112561, ko: '갓 오브 하이스쿨' },
  { terms: ['나 혼자만 레벨업'],                       search: 'Solo Leveling',                                id: 170942, ko: '나 혼자만 레벨업' },
  // ── 지브리 / 극장판 ──────────────────────────────────────────────────────────
  { terms: ['이웃집 토토로', '토토로'],                 search: 'My Neighbor Totoro',                           id: 523,    ko: '이웃집 토토로' },
  { terms: ['센과 치히로', '치히로'],                   search: 'Spirited Away',                                id: 199,    ko: '센과 치히로의 행방불명' },
  { terms: ['하울의 움직이는 성', '하울'],              search: "Howl's Moving Castle",                         id: 431,    ko: '하울의 움직이는 성' },
  { terms: ['모노노케 히메', '원령공주'],               search: 'Princess Mononoke',                            id: 164,    ko: '모노노케 히메' },
  { terms: ['천공의 성 라퓨타', '라퓨타'],              search: 'Castle in the Sky',                            id: 513,    ko: '천공의 성 라퓨타' },
  { terms: ['마녀 배달부 키키', '키키'],                search: "Kiki's Delivery Service",                      id: 512,    ko: '마녀 배달부 키키' },
  { terms: ['반딧불의 묘'],                            search: 'Grave of the Fireflies',                       id: 578,    ko: '반딧불이의 묘' },
  { terms: ['포뇨'],                                   search: 'Ponyo',                                        id: 2890,   ko: '벼랑 위의 포뇨' },
  { terms: ['바람이 분다'],                            search: 'The Wind Rises',                               id: null,   ko: '바람이 분다' },
  { terms: ['늑대아이'],                               search: 'Wolf Children',                                id: 12355,  ko: '늑대아이' },
  { terms: ['너의 이름은'],                            search: 'Your Name',                                    id: 21519,  ko: '너의 이름은.' },
  { terms: ['날씨의 아이'],                            search: 'Weathering with You',                          id: 106286, ko: '날씨의 아이' },
  { terms: ['목소리의 형태', '사일런트 보이스'],        search: 'A Silent Voice',                               id: 20954,  ko: '목소리의 형태' },
  { terms: ['초속 5센티미터', '초속5센티미터'],         search: '5 Centimeters Per Second',                     id: 1689,   ko: '초속 5센티미터' },
  { terms: ['언어의 정원'],                            search: 'Garden of Words',                              id: 16782,  ko: '언어의 정원' },
  { terms: ['네 췌장을 먹고 싶어'],                    search: 'I Want to Eat Your Pancreas',                  id: 99750,  ko: '네 췌장을 먹고 싶어' },
  { terms: ['스즈메의 문단속', '스즈메'],               search: 'Suzume',                                       id: 142770, ko: '스즈메의 문단속' },
  { terms: ['시간을 달리는 소녀'],                     search: 'The Girl Who Leapt Through Time',               id: 2236,   ko: '시간을 달리는 소녀' },
];

const KO_SEARCH_MAP = {};
const KO_TITLE_OVERRIDE = {};
KO_ANIME_DATA.forEach(({ terms, search, id, ko }) => {
  terms.forEach(t => {
    KO_SEARCH_MAP[t] = search;
    KO_SEARCH_MAP[t.replace(/\s+/g, '')] = search; // 공백 제거 버전도 등록
  });
  if (ko) {
    KO_SEARCH_MAP[ko] = search;
    KO_SEARCH_MAP[ko.replace(/\s+/g, '')] = search;
  }
  if (id) KO_TITLE_OVERRIDE[id] = ko;
});

// 정확한 매칭 실패 시 접두사 매칭으로 폴백 (긴 제목 부분 입력 지원)
function resolveSearch(term) {
  if (KO_SEARCH_MAP[term]) return KO_SEARCH_MAP[term];
  if (!isKorean(term)) return term;
  let best = null, bestLen = 0;
  for (const [key, val] of Object.entries(KO_SEARCH_MAP)) {
    if (!isKorean(key)) continue;
    if ((term.startsWith(key) || key.startsWith(term)) && key.length > bestLen) {
      best = val; bestLen = key.length;
    }
  }
  return best || term;
}

function isKorean(str) {
  return /[가-힣ㄱ-ㆎ]/.test(str);
}

function getTitle(titleObj, synonyms, id) {
  if (id && KO_TITLE_OVERRIDE[id]) return KO_TITLE_OVERRIDE[id];
  if (synonyms) {
    const ko = synonyms.find(s => isKorean(s));
    if (ko) return ko;
  }
  return titleObj.english || titleObj.romaji || titleObj.native || '';
}

function genreKo(genre) {
  const map = {
    'Action': '액션', 'Adventure': '모험', 'Comedy': '코미디', 'Drama': '드라마',
    'Fantasy': '판타지', 'Horror': '공포', 'Mecha': '메카', 'Music': '음악',
    'Mystery': '미스터리', 'Psychological': '심리', 'Romance': '로맨스',
    'Sci-Fi': 'SF', 'Slice of Life': '일상', 'Sports': '스포츠',
    'Supernatural': '초자연', 'Thriller': '스릴러', 'Magic': '마법',
    'Military': '밀리터리', 'Historical': '시대극', 'School': '학원',
    'Shounen': '소년', 'Shoujo': '소녀',
  };
  return map[genre] || genre;
}

function groupBySeries(media) {
  const byId = {};
  media.forEach(m => { byId[m.id] = m; });

  const sequelMap = {};
  const hasPrequelInResults = new Set();

  media.forEach(m => {
    m.relations.edges.forEach(e => {
      const nid = e.node.id;
      if (e.node.type !== 'ANIME' || !byId[nid]) return;
      if (e.relationType === 'SEQUEL') {
        if (!sequelMap[m.id]) sequelMap[m.id] = [];
        sequelMap[m.id].push(nid);
        hasPrequelInResults.add(nid);
      }
    });
  });

  const visited = new Set();
  const groups = [];

  media.forEach(m => {
    if (visited.has(m.id) || hasPrequelInResults.has(m.id)) return;
    visited.add(m.id);
    const chain = [m];
    let front = [m.id];
    while (front.length) {
      const next = [];
      front.forEach(id => {
        (sequelMap[id] || []).forEach(sid => {
          if (!visited.has(sid) && byId[sid]) {
            visited.add(sid);
            chain.push(byId[sid]);
            next.push(sid);
          }
        });
      });
      front = next;
    }
    chain.sort((a, b) => (a.seasonYear || 9999) - (b.seasonYear || 9999));
    groups.push({ id: m.id, seasons: chain, popularity: m.popularity || 0 });
  });

  media.forEach(m => {
    if (!visited.has(m.id)) {
      groups.push({ id: m.id, seasons: [m], popularity: m.popularity || 0 });
    }
  });

  return groups.sort((a, b) => b.popularity - a.popularity);
}

function SearchPoster({ src, alt }) {
  const [loaded, setLoaded] = React.useState(false);
  return (
    <div className="srg-poster-wrap">
      {!loaded && <div className="srg-poster-skeleton" />}
      <img
        src={src || ''}
        alt={alt || ''}
        style={{ display: src && loaded ? 'block' : 'none', width: '100%', height: '100%', objectFit: 'cover' }}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

function SearchResultGroup({ group }) {
  const { seasons } = group;
  const main = seasons[0];
  const fmtLabel = { TV: 'TV', MOVIE: '극장판', OVA: 'OVA', SPECIAL: 'SP', ONA: 'ONA' };

  return (
    <div className="srg-card">
      <div className="srg-header">
        <div className="srg-title-block">
          <h3 className="srg-title">{getTitle(main.title, main.synonyms, main.id)}</h3>
          <div className="srg-meta">
            {seasons.length > 1 && (
              <span className="srg-season-count">{seasons.length}개 시즌</span>
            )}
            {(main.genres || []).slice(0, 3).map(g => (
              <span key={g} className="srg-genre">{genreKo(g)}</span>
            ))}
          </div>
        </div>
        <button className="srg-detail-btn">
          자세히 보기
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
        </button>
      </div>
      <div className="srg-seasons">
        {seasons.map((s, i) => (
          <div className="srg-season" key={s.id}>
            <div className="srg-season-poster">
              <SearchPoster
                src={s.coverImage?.extraLarge || s.coverImage?.large}
                alt={s.title.native || s.title.romaji}
              />
              {seasons.length > 1 && (
                <span className="srg-season-badge">{i + 1}기</span>
              )}
            </div>
            <div className="srg-season-info">
              {s.seasonYear && <div className="srg-season-year">{s.seasonYear}</div>}
              {s.episodes && <div className="srg-season-ep">{s.episodes}화</div>}
              <div className="srg-season-fmt">{fmtLabel[s.format] || s.format || ''}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="srg-anilist-credit">
        이미지 출처: <a href="https://anilist.co" target="_blank" rel="noreferrer">AniList</a>
      </div>
    </div>
  );
}

function SearchSection() {
  const [q, setQ] = React.useState('');
  const [results, setResults] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const resultsRef = React.useRef(null);

  const tags = [
    { label: '귀멸의 칼날', rank: 1 },
    { label: '장송의 프리렌', rank: 2 },
    { label: '하이큐!!', rank: 3 },
    { label: '스파이 패밀리', rank: 4 },
    { label: '주술회전', rank: 5 },
  ];

  async function doSearch(query) {
    const term = query.trim();
    if (!term) return;
    const searchTerm = resolveSearch(term);
    setLoading(true);
    setResults(null);
    try {
      const res = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          query: `query ($search: String) {
            Page(perPage: 20) {
              media(search: $search, type: ANIME, sort: SEARCH_MATCH) {
                id
                title { native romaji english }
                synonyms
                coverImage { extraLarge large }
                seasonYear format episodes genres popularity
                relations { edges { relationType node { id type } } }
              }
            }
          }`,
          variables: { search: searchTerm },
        }),
      });
      const data = await res.json();
      const media = data?.data?.Page?.media || [];
      setResults(groupBySeries(media));
      setTimeout(() => {
        if (resultsRef.current) {
          resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 80);
    } catch (e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section search-section">
      <div className="wrap">
        <span className="eyebrow"><span className="dot"></span>작품 검색</span>
        <h2 className="h2">궁금한 작품이 있다면 검색해보세요.</h2>
        <p className="lead">줄거리, 배경, 인물, 관계도까지<br />스포일러 없이 쉽게 알려드려요.</p>
        <div className="search-bar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            placeholder="작품명을 검색해보세요. 예: 귀멸의 칼날"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && doSearch(q)}
          />
          <button className="btn btn-primary" onClick={() => doSearch(q)}>검색</button>
        </div>
        <div className="search-tags">
          <span style={{ fontSize: 13, color: 'var(--ink-4)', alignSelf: 'center', marginRight: 4 }}>인기 검색어</span>
          {tags.map(t => (
            <button key={t.label} className="tag" onClick={() => { setQ(t.label); doSearch(t.label); }}>
              <span className="num">{String(t.rank).padStart(2, '0')}</span>
              {t.label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="search-loading">
            <span className="search-spin">✦</span>
            검색 중...
          </div>
        )}

        {!loading && results !== null && (
          <div ref={resultsRef} className="search-results">
            {results.length === 0 ? (
              <div className="search-empty">검색 결과를 찾을 수 없어요.</div>
            ) : (
              results.map(group => <SearchResultGroup key={group.id} group={group} />)
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// ============ TASTE TEST ============
function TasteTest({ onStartTest }) {
  const cards = [
    { emoji: '😊', title: '가볍게 웃고 싶어요', desc: '부담 없는 일상물·코미디' },
    { emoji: '🌙', title: '몰입감 있는 이야기가 좋아요', desc: '한 번에 끝까지 가고 싶은 작품' },
    { emoji: '🌸', title: '감성적인 여운이 남았으면 해요', desc: '오래 머무는 따뜻한 작품' },
    { emoji: '⚡', title: '액션이 화려했으면 좋겠어요', desc: '시원하게 보는 배틀·전투물' },
  ];
  return (
    <section className="section" style={{ background: 'linear-gradient(180deg, var(--bg) 0%, #F4F2FF 100%)' }}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow"><span className="dot"></span>3분 취향 테스트</span>
            <h2 className="h2" style={{ marginTop: 16 }}>3분이면 충분해요.<br />취향에 맞는 애니를 찾아볼까요?</h2>
            <p className="lead">좋아하는 영화, 드라마, 분위기를 고르면<br />처음 보기 좋은 애니를 추천해드려요.</p>
          </div>
          <button className="btn btn-primary" onClick={() => onStartTest?.()}>
            테스트 시작
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
          </button>
        </div>
        <div className="taste-card-row">
          {cards.map((c, i) => (
            <div className="taste-card" key={i}>
              <div className="emoji-circle">{c.emoji}</div>
              <div>
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
              <div className="arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 24, color: 'var(--ink-3)', fontSize: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ display: 'inline-flex', width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-soft)', alignItems: 'center', justifyContent: 'center', color: 'var(--lav-deep)', fontWeight: 700, fontSize: 12 }}>01</span>
            취향 선택
          </div>
          <div style={{ width: 32, height: 1, background: 'var(--line)' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ display: 'inline-flex', width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-soft)', alignItems: 'center', justifyContent: 'center', color: 'var(--lav-deep)', fontWeight: 700, fontSize: 12 }}>02</span>
            분위기 선택
          </div>
          <div style={{ width: 32, height: 1, background: 'var(--line)' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ display: 'inline-flex', width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-soft)', alignItems: 'center', justifyContent: 'center', color: 'var(--lav-deep)', fontWeight: 700, fontSize: 12 }}>03</span>
            첫 작품 추천
          </div>
        </div>
      </div>
    </section>
  );
}

window.Nav = Nav;
window.Hero = Hero;
window.SearchSection = SearchSection;
window.TasteTest = TasteTest;
