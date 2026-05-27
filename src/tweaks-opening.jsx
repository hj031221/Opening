/* global React, TweaksPanel, TweakSection, TweakColor, TweakRadio, TweakToggle, useTweaks */

function OpeningTweaks({ tweaks, setTweak }) {
  const accentOptions = [
    ['#B4A4FF', '#94C5FF'],   // lavender + sky (default)
    ['#FFB0CC', '#FFC8A0'],   // pink + peach
    ['#A8E6CB', '#94C5FF'],   // mint + sky
    ['#FFD180', '#FFB0CC'],   // gold + pink
  ];
  const fontOptions = ['Pretendard', 'Noto Serif KR', 'Gowun Dodum'];
  const densityOptions = ['넉넉하게', '보통', '컴팩트하게'];
  return (
    <TweaksPanel>
      <TweakSection label="컬러 테마">
        <TweakColor
          label="포인트 색상"
          value={tweaks.accent}
          options={accentOptions}
          onChange={(v) => {
            const pair = accentOptions.find(p => JSON.stringify(p) === JSON.stringify(v)) || accentOptions[0];
            setTweak({ accent: pair[0], accentSky: pair[1] });
          }}
        />
        <TweakToggle label="소프트 배경" value={tweaks.softBg} onChange={v => setTweak({ softBg: v })} />
      </TweakSection>
      <TweakSection label="서체">
        <TweakRadio
          label="본문 서체"
          value={tweaks.font}
          options={fontOptions}
          onChange={v => setTweak({ font: v })}
        />
      </TweakSection>
      <TweakSection label="레이아웃">
        <TweakRadio
          label="여백 밀도"
          value={tweaks.density}
          options={densityOptions}
          onChange={v => setTweak({ density: v })}
        />
        <TweakToggle label="포스터 애니메이션" value={tweaks.posterAnim} onChange={v => setTweak({ posterAnim: v })} />
      </TweakSection>
    </TweaksPanel>
  );
}

window.OpeningTweaks = OpeningTweaks;
