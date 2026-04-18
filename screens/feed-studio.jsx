// Your Feed Studio — the You tab.
// Industry-leading algorithm-tuning surface. She sees what BEE learned from her
// behavior, confirms/rejects signals, answers prompts, and pins what she wants.
// Plan/limits live at the bottom, deprioritized.

const { useState: useStateFS, useMemo: useMemoFS } = React;

// ── Mock signal library — what BEE has "learned" from her behavior ────────
const LEARNED_SIGNALS = [
  { id: 's1', icon: '🎨', text: 'You spend 2× longer on creatives (musicians, chefs, designers).', strength: 'strong' },
  { id: 's2', icon: '📏', text: 'You pass more often on anyone over 6\'3".', strength: 'medium' },
  { id: 's3', icon: '📚', text: 'Intellectual prompts get more of your replies than physical ones.', strength: 'strong' },
  { id: 's4', icon: '🌆', text: 'You lean toward people who live in Brooklyn, not Manhattan.', strength: 'medium' },
  { id: 's5', icon: '😂', text: 'A witty "Hot Take" makes you 3× more likely to Make a Move.', strength: 'strong' },
  { id: 's6', icon: '🐕', text: 'Dog owners outperform everyone else in your feed.', strength: 'weak' },
];

// Paired-image "pick one" training prompts — helps BEE sharpen taste.
const TASTE_PROMPTS = [
  {
    id: 't1', q: 'Which evening is more you?',
    a: { label: 'Dinner party at home', emoji: '🍝', bg: '#F3E9D6' },
    b: { label: 'Rooftop bar crawl', emoji: '🍸', bg: '#EEE3F1' },
  },
  {
    id: 't2', q: 'Saturday, 9am — pick one.',
    a: { label: 'Trail run + coffee', emoji: '🏃', bg: '#E4ECE4' },
    b: { label: 'Slow morning, NYT', emoji: '📰', bg: '#F1E7DE' },
  },
  {
    id: 't3', q: 'What hits harder in a prompt?',
    a: { label: 'Dry humor', emoji: '😏', bg: '#F6EDD2' },
    b: { label: 'Earnest honesty', emoji: '💛', bg: '#F3E9D6' },
  },
  {
    id: 't4', q: 'Vacation style?',
    a: { label: 'Unplanned, wander', emoji: '🗺️', bg: '#E8E3F1' },
    b: { label: 'Reservations booked', emoji: '🗓️', bg: '#EEE8DC' },
  },
];

const LOOKING_FOR_OPTIONS = [
  { id: 'rel',   label: 'A relationship',     icon: '💛' },
  { id: 'open',  label: 'Open to anything',   icon: '✨' },
  { id: 'cas',   label: 'Something casual',   icon: '🌙' },
  { id: 'mar',   label: 'Marriage eventually',icon: '💍' },
];

// ── Small building blocks ─────────────────────────────────────────────────
function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 10, gap: 10 }}>
      <div>
        <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 20, fontWeight: 600, color: HC_COLORS.ink, letterSpacing: -0.3, lineHeight: 1.1 }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 2, lineHeight: 1.4 }}>
            {subtitle}
          </div>
        )}
      </div>
      {action}
    </div>
  );
}

function StrengthDot({ strength }) {
  const map = { strong: 3, medium: 2, weak: 1 };
  const n = map[strength] || 1;
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[0,1,2].map(i => (
        <div key={i} style={{
          width: 4, height: 4, borderRadius: 999,
          background: i < n ? HC_COLORS.ink : 'rgba(26,23,20,0.15)',
        }}/>
      ))}
    </div>
  );
}

// ── Signal card with thumbs up/down ───────────────────────────────────────
function SignalCard({ signal, vote, onVote }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 16, padding: '12px 14px',
      border: `1px solid ${HC_COLORS.line}`,
      display: 'flex', alignItems: 'center', gap: 12,
      opacity: vote === 'down' ? 0.5 : 1,
      transition: 'opacity 260ms var(--ease-out)',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 12, background: '#F6F1E5',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        fontSize: 18,
      }}>{signal.icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontFamily: 'Inter, -apple-system, system-ui', color: HC_COLORS.ink, lineHeight: 1.35 }}>
          {signal.text}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
          <StrengthDot strength={signal.strength}/>
          <div style={{ fontSize: 10, fontFamily: 'Inter, -apple-system, system-ui', color: HC_COLORS.ink2, letterSpacing: 0.3, textTransform: 'uppercase', fontWeight: 600 }}>
            {signal.strength} signal
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        <button onClick={() => onVote(signal.id, vote === 'up' ? null : 'up')} style={{
          width: 34, height: 34, borderRadius: 999,
          background: vote === 'up' ? '#E4F0E4' : '#fff',
          border: `1px solid ${vote === 'up' ? '#8FB38F' : HC_COLORS.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          fontSize: 15,
        }}>{vote === 'up' ? '👍' : '👍🏻'}</button>
        <button onClick={() => onVote(signal.id, vote === 'down' ? null : 'down')} style={{
          width: 34, height: 34, borderRadius: 999,
          background: vote === 'down' ? '#F5E2E2' : '#fff',
          border: `1px solid ${vote === 'down' ? '#D4A0A0' : HC_COLORS.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          fontSize: 15,
        }}>👎</button>
      </div>
    </div>
  );
}

// ── Paired-image taste prompt ─────────────────────────────────────────────
function TastePromptCard({ prompt, choice, onChoose }) {
  const Tile = ({ side, data }) => {
    const picked = choice === side;
    return (
      <button onClick={() => onChoose(prompt.id, side)} style={{
        flex: 1, border: 'none', cursor: 'pointer',
        borderRadius: 16, padding: '18px 12px',
        background: data.bg,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        position: 'relative', overflow: 'hidden',
        outline: picked ? `2.5px solid ${HC_COLORS.ink}` : '2.5px solid transparent',
        outlineOffset: -2,
        transition: 'outline 220ms var(--ease-out), transform 300ms var(--ease-spring)',
        transform: picked ? 'scale(1.02)' : 'scale(1)',
      }}>
        <div style={{ fontSize: 30, filter: picked ? 'none' : 'saturate(0.9)' }}>{data.emoji}</div>
        <div style={{ fontSize: 12, fontWeight: 600, color: HC_COLORS.ink, fontFamily: 'Inter, -apple-system, system-ui', textAlign: 'center', lineHeight: 1.3 }}>
          {data.label}
        </div>
        {picked && (
          <div style={{
            position: 'absolute', top: 8, right: 8,
            width: 22, height: 22, borderRadius: 999, background: HC_COLORS.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: HC_COLORS.accent, fontSize: 12, fontWeight: 700,
          }}>✓</div>
        )}
      </button>
    );
  };
  return (
    <div style={{ background: '#fff', borderRadius: 20, padding: 14, border: `1px solid ${HC_COLORS.line}` }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: HC_COLORS.ink, fontFamily: 'Inter, -apple-system, system-ui', marginBottom: 10, textAlign: 'center' }}>
        {prompt.q}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Tile side="a" data={prompt.a}/>
        <Tile side="b" data={prompt.b}/>
      </div>
    </div>
  );
}

// ── Range slider with dual handles (age) or single (distance, height) ─────
function PrefSlider({ label, value, setValue, min, max, step, format, hint }) {
  return (
    <div style={{ padding: '14px 16px', borderBottom: `1px solid ${HC_COLORS.line}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
        <div style={{ fontSize: 13, color: HC_COLORS.ink, fontFamily: 'Inter, -apple-system, system-ui' }}>{label}</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: HC_COLORS.ink, fontFamily: '"Fraunces", Georgia, serif' }}>
          {format(value)}
        </div>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => setValue(+e.target.value)}
        style={{ width: '100%', accentColor: HC_COLORS.accent, height: 4 }}/>
      {hint && <div style={{ fontSize: 11, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

// ── Main screen ───────────────────────────────────────────────────────────
function FeedStudioScreen({ app, onPaywall }) {
  const { tier, setTier, limits, remixesUsed, priorityUsed, saved, resetDay } = app;

  const [signalVotes, setSignalVotes] = useStateFS({});   // { signalId: 'up' | 'down' | null }
  const [tasteChoices, setTasteChoices] = useStateFS({}); // { promptId: 'a' | 'b' }
  const [lookingFor, setLookingFor] = useStateFS('rel');
  const [ageMin, setAgeMin] = useStateFS(27);
  const [ageMax, setAgeMax] = useStateFS(36);
  const [distance, setDistance] = useStateFS(15);
  const [heightPref, setHeightPref] = useStateFS(50);     // 0 = strict, 100 = anyone

  const tasteAnswered = Object.keys(tasteChoices).length;
  const signalsVoted  = Object.values(signalVotes).filter(v => v).length;

  // Overall tuning score — how much has she taught the algo
  const tuningScore = useMemoFS(() => {
    const total = LEARNED_SIGNALS.length + TASTE_PROMPTS.length + 1;
    const done  = signalsVoted + tasteAnswered + 1;
    return Math.min(100, Math.round((done / total) * 100));
  }, [signalsVoted, tasteAnswered]);

  return (
    <div style={{ paddingBottom: 100, animation: 'hcFade 360ms var(--ease-out)' }}>
      {/* Header */}
      <div style={{ padding: '52px 16px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 28, fontWeight: 600, letterSpacing: -0.6, lineHeight: 1 }}>
            Your Feed Studio
          </div>
          <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 6, lineHeight: 1.4 }}>
            Teach us who you'd actually love. Your 5 gets sharper every tap.
          </div>
        </div>
        <HCTierPill tier={tier} />
      </div>

      {/* Tuning score hero */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          background: `linear-gradient(135deg, ${HC_COLORS.accent} 0%, #FFE08A 100%)`,
          borderRadius: 22, padding: 18, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: HC_COLORS.ink, opacity: 0.7, fontFamily: 'Inter, -apple-system, system-ui', letterSpacing: 0.4, textTransform: 'uppercase' }}>
                Algorithm tuned
              </div>
              <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 44, fontWeight: 600, color: HC_COLORS.ink, lineHeight: 1, marginTop: 4, letterSpacing: -1 }}>
                {tuningScore}<span style={{ fontSize: 22, opacity: 0.5 }}>%</span>
              </div>
              <div style={{ fontSize: 12, color: HC_COLORS.ink, opacity: 0.75, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 4 }}>
                {tuningScore < 40
                  ? 'Answer a few prompts below to start tuning.'
                  : tuningScore < 80
                  ? 'Nice. A few more and your 5 gets noticeably sharper.'
                  : 'Dialed in. BEE knows you well.'}
              </div>
            </div>
            <div style={{
              width: 72, height: 72, borderRadius: 999,
              background: 'rgba(255,255,255,0.55)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 32,
            }}>🐝</div>
          </div>
          {/* Progress bar */}
          <div style={{ marginTop: 14, height: 6, background: 'rgba(26,23,20,0.12)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{
              width: `${tuningScore}%`, height: '100%',
              background: HC_COLORS.ink,
              borderRadius: 999,
              transition: 'width 600ms var(--ease-spring)',
            }}/>
          </div>
        </div>
      </div>

      {/* What BEE has learned */}
      <div style={{ padding: '22px 16px 0' }}>
        <SectionHeader
          title="What BEE has learned"
          subtitle="Based on 6 days of your behavior. Confirm or correct each one."
          action={<div style={{ fontSize: 11, color: HC_COLORS.ink2, fontWeight: 600, fontFamily: 'Inter, -apple-system, system-ui' }}>{signalsVoted}/{LEARNED_SIGNALS.length}</div>}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {LEARNED_SIGNALS.map(s => (
            <SignalCard key={s.id} signal={s} vote={signalVotes[s.id]}
              onVote={(id, v) => setSignalVotes({ ...signalVotes, [id]: v })}/>
          ))}
        </div>
      </div>

      {/* Taste prompts */}
      <div style={{ padding: '22px 16px 0' }}>
        <SectionHeader
          title="Pick one"
          subtitle="Small choices, sharper feed."
          action={<div style={{ fontSize: 11, color: HC_COLORS.ink2, fontWeight: 600, fontFamily: 'Inter, -apple-system, system-ui' }}>{tasteAnswered}/{TASTE_PROMPTS.length}</div>}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {TASTE_PROMPTS.map(p => (
            <TastePromptCard key={p.id} prompt={p} choice={tasteChoices[p.id]}
              onChoose={(id, side) => setTasteChoices({ ...tasteChoices, [id]: side })}/>
          ))}
        </div>
      </div>

      {/* What I'm looking for */}
      <div style={{ padding: '22px 16px 0' }}>
        <SectionHeader title="What I'm looking for"/>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {LOOKING_FOR_OPTIONS.map(opt => {
            const active = lookingFor === opt.id;
            return (
              <button key={opt.id} onClick={() => setLookingFor(opt.id)} style={{
                padding: '14px 14px', borderRadius: 16,
                background: active ? HC_COLORS.ink : '#fff',
                color: active ? HC_COLORS.accent : HC_COLORS.ink,
                border: active ? 'none' : `1px solid ${HC_COLORS.line}`,
                display: 'flex', alignItems: 'center', gap: 10,
                fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 600,
                cursor: 'pointer', textAlign: 'left',
              }}>
                <div style={{ fontSize: 20 }}>{opt.icon}</div>
                <div>{opt.label}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div style={{ padding: '22px 16px 0' }}>
        <SectionHeader title="Filters" subtitle="Hard limits for who shows up in your 5."/>
        <div style={{ background: '#fff', borderRadius: 18, border: `1px solid ${HC_COLORS.line}`, overflow: 'hidden' }}>
          <PrefSlider label="Age — younger side" value={ageMin} setValue={v => setAgeMin(Math.min(v, ageMax - 1))} min={21} max={55} step={1} format={v => `${v}`}/>
          <PrefSlider label="Age — older side"   value={ageMax} setValue={v => setAgeMax(Math.max(v, ageMin + 1))} min={22} max={60} step={1} format={v => `${v}`}/>
          <PrefSlider label="Distance" value={distance} setValue={setDistance} min={1} max={50} step={1} format={v => `${v} mi`}/>
          <div style={{ padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
              <div style={{ fontSize: 13, color: HC_COLORS.ink, fontFamily: 'Inter, -apple-system, system-ui' }}>Height preference</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: HC_COLORS.ink, fontFamily: '"Fraunces", Georgia, serif' }}>
                {heightPref < 25 ? 'Strict' : heightPref < 75 ? 'Flexible' : 'Open to all'}
              </div>
            </div>
            <input type="range" min={0} max={100} step={1} value={heightPref} onChange={e => setHeightPref(+e.target.value)}
              style={{ width: '100%', accentColor: HC_COLORS.accent, height: 4 }}/>
            <div style={{ fontSize: 11, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 4 }}>
              Soft preference — BEE will still show great matches who don't fit.
            </div>
          </div>
        </div>
      </div>

      {/* Plan — deprioritized, tucked at bottom */}
      <div style={{ padding: '22px 16px 0' }}>
        <SectionHeader title="Plan & limits"/>
        <div style={{ background: '#fff', borderRadius: 18, border: `1px solid ${HC_COLORS.line}`, padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginBottom: 10 }}>
            <span>Remixes today</span>
            <span style={{ fontWeight: 600, color: HC_COLORS.ink }}>{remixesUsed} / {limits.remixesPerDay === Infinity ? '∞' : limits.remixesPerDay}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginBottom: 10 }}>
            <span>Priority moves</span>
            <span style={{ fontWeight: 600, color: HC_COLORS.ink }}>{priorityUsed} / {limits.priorityPerDay === Infinity ? '∞' : limits.priorityPerDay}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginBottom: 14 }}>
            <span>Saved shelf</span>
            <span style={{ fontWeight: 600, color: HC_COLORS.ink }}>{saved.length} / {limits.saveCap === Infinity ? '∞' : limits.saveCap}</span>
          </div>
          <button onClick={onPaywall} style={{
            width: '100%', padding: '11px', borderRadius: 999,
            background: HC_COLORS.ink, border: 'none',
            fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 700, color: HC_COLORS.accent, cursor: 'pointer',
          }}>
            See plans & pricing
          </button>
        </div>
      </div>

      {/* Demo switcher — smallest, least prominent */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ fontSize: 10, color: HC_COLORS.ink2, textAlign: 'center', fontFamily: 'Inter, -apple-system, system-ui', letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 8 }}>
          Demo switcher
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['free','premium','premium_plus','super_premium'].map(t => (
            <button key={t} onClick={() => setTier(t)} style={{
              flex: 1, padding: '8px 3px', borderRadius: 10,
              background: tier === t ? HC_COLORS.ink : 'transparent',
              color: tier === t ? HC_COLORS.accent : HC_COLORS.ink2,
              border: `1px solid ${tier === t ? HC_COLORS.ink : HC_COLORS.line}`,
              fontFamily: 'Inter, -apple-system, system-ui', fontSize: 10, fontWeight: 600, cursor: 'pointer',
              letterSpacing: -0.1,
            }}>
              {t === 'free' ? 'Free' : t === 'premium' ? 'Premium' : t === 'premium_plus' ? 'Prem+' : 'Super'}
            </button>
          ))}
        </div>
        <button onClick={resetDay} style={{
          width: '100%', marginTop: 8, padding: '8px', borderRadius: 10,
          background: 'transparent', border: `1px solid ${HC_COLORS.line}`, color: HC_COLORS.ink2,
          fontFamily: 'Inter, -apple-system, system-ui', fontSize: 10, fontWeight: 600, cursor: 'pointer',
        }}>Reset today's deck</button>
      </div>
    </div>
  );
}

Object.assign(window, { FeedStudioScreen });
