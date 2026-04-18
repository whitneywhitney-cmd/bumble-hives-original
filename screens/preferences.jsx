// Preferences & Tune-Your-Feed modal
// Two sections:
//   1. Preferences — non-binary sliders (No ← → Yes) for lifestyle attributes
//   2. Tune your feed — freeform prompts + simulated voice input

const { useState: useStatePref, useEffect: useEffectPref, useRef: useRefPref } = React;

const PREF_FIELDS = [
  { key: 'kids',       label: 'Want kids',              hi: 'Yes, definitely',    lo: 'No, never' },
  { key: 'marriage',   label: 'Want to get married',    hi: 'Yes',                lo: 'Not for me' },
  { key: 'drink',      label: 'Drinks',                 hi: 'Often',              lo: 'Never' },
  { key: 'smoke',      label: 'Smokes',                 hi: 'Regularly',          lo: 'Never' },
  { key: 'exercise',   label: 'Exercises',              hi: 'Daily',              lo: 'Rarely' },
  { key: 'religion',   label: 'Religious',              hi: 'Very',               lo: 'Not at all' },
  { key: 'politics',   label: 'Politically engaged',    hi: 'Very',               lo: 'Apolitical' },
  { key: 'ambition',   label: 'Drawn to ambition',      hi: 'Must-have',          lo: 'Not for me' },
  { key: 'homebody',   label: 'Homebody vs. Out-every-night', hi: 'Out nightly',  lo: 'Homebody' },
  { key: 'pets',       label: 'Has pets',               hi: 'Love them',          lo: 'Pass' },
];

const FEED_PROMPTS = [
  { key: 'more',  q: "I wish I saw more…",            placeholder: "people who write, people with a cause, readers…" },
  { key: 'less',  q: "Show me less of…",              placeholder: "crypto bros, profile pics in sunglasses…" },
  { key: 'drawn', q: "I'm really drawn to…",          placeholder: "curiosity, dry humor, a great cardigan…" },
];

function SliderRow({ field, value, onChange }) {
  // value 0..100; 50 is neutral. Label color shifts based on direction.
  const v = value ?? 50;
  const leaningHi = v > 55;
  const leaningLo = v < 45;
  const currentLabel = leaningHi ? field.hi : leaningLo ? field.lo : 'No strong pref';
  const color = leaningHi ? HC_COLORS.ink : leaningLo ? HC_COLORS.ink2 : HC_COLORS.ink2;
  return (
    <div style={{ padding: '12px 0', borderBottom: `1px solid ${HC_COLORS.line}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
        <div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'Inter, -apple-system, system-ui', color: HC_COLORS.ink }}>
          {field.label}
        </div>
        <div style={{ fontSize: 11, fontWeight: 600, fontFamily: 'Inter, -apple-system, system-ui', color, letterSpacing: 0.2 }}>
          {currentLabel}
        </div>
      </div>
      <div style={{ position: 'relative' }}>
        <input
          type="range" min="0" max="100" step="1" value={v}
          onChange={e => onChange(+e.target.value)}
          style={{
            width: '100%', accentColor: HC_COLORS.accent,
            appearance: 'none', WebkitAppearance: 'none',
            height: 6, background: `linear-gradient(90deg, rgba(26,23,20,0.08), ${HC_COLORS.accent} 50%, rgba(26,23,20,0.08))`,
            borderRadius: 999, outline: 'none',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 4, letterSpacing: 0.3 }}>
          <span>{field.lo}</span>
          <span style={{ opacity: 0.5 }}>flexible</span>
          <span>{field.hi}</span>
        </div>
      </div>
    </div>
  );
}

function VoiceBlob({ recording }) {
  // Simulated waveform dots; pulses while recording
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 28 }}>
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
        const h = recording ? 6 + Math.sin(Date.now()/180 + i) * 10 + Math.random() * 8 : 6;
        return <div key={i} style={{
          width: 3, borderRadius: 3,
          height: Math.max(4, Math.abs(h)),
          background: recording ? HC_COLORS.accent : HC_COLORS.line,
          transition: 'height 120ms',
        }}/>;
      })}
    </div>
  );
}

function PreferencesModal({ prefs, setPrefs, feedNotes, setFeedNotes, onClose }) {
  const [tab, setTab] = useStatePref('prefs'); // 'prefs' | 'tune'
  const [recording, setRecording] = useStatePref(false);
  const [recordSec, setRecordSec] = useStatePref(0);
  const [, force] = useStatePref(0);

  // recording loop — animates voice blob + increments seconds
  useEffectPref(() => {
    if (!recording) return;
    const tickF = setInterval(() => force(n => n + 1), 80);
    const tickS = setInterval(() => setRecordSec(s => s + 1), 1000);
    return () => { clearInterval(tickF); clearInterval(tickS); };
  }, [recording]);

  const stopVoice = () => {
    setRecording(false);
    if (recordSec > 0) {
      setFeedNotes({ ...feedNotes, voice: `🎙 ${recordSec}s voice memo · "About the people I want to see…"` });
    }
    setRecordSec(0);
  };

  const setPref = (k, v) => setPrefs({ ...prefs, [k]: v });
  const setNote = (k, v) => setFeedNotes({ ...feedNotes, [k]: v });

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 120,
      background: 'rgba(26,23,20,0.35)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'stretch', justifyContent: 'center',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', maxWidth: 420, marginTop: 'auto', marginBottom: 0,
        background: HC_COLORS.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28,
        maxHeight: '90%', display: 'flex', flexDirection: 'column',
        animation: 'prefSlide 280ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}>
        <style>{`@keyframes prefSlide{from{transform:translateY(100%);}to{transform:translateY(0);}}`}</style>
        {/* Handle */}
        <div style={{ padding: '10px 0 4px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 38, height: 4, borderRadius: 4, background: 'rgba(26,23,20,0.15)' }}/>
        </div>
        {/* Header */}
        <div style={{ padding: '6px 20px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 22, fontWeight: 600, letterSpacing: -0.3 }}>
            Your feed
          </div>
          <button onClick={onClose} style={{
            width: 30, height: 30, borderRadius: 999, border: 'none',
            background: 'rgba(26,23,20,0.06)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{HCIcons.x(HC_COLORS.ink, 14)}</button>
        </div>
        {/* Tabs */}
        <div style={{ padding: '0 16px 4px', display: 'flex', gap: 6 }}>
          {[
            { key: 'prefs', label: 'Preferences' },
            { key: 'tune',  label: 'Tune your feed' },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              flex: 1, padding: '9px 10px', borderRadius: 999, cursor: 'pointer',
              border: 'none',
              background: tab === t.key ? HC_COLORS.ink : 'rgba(26,23,20,0.05)',
              color: tab === t.key ? HC_COLORS.accent : HC_COLORS.ink,
              fontFamily: 'Inter, -apple-system, system-ui', fontSize: 12, fontWeight: 700, letterSpacing: 0.2,
            }}>{t.label}</button>
          ))}
        </div>
        {/* Scroll body */}
        <div style={{ flex: 1, overflow: 'auto', padding: '6px 20px 28px' }}>
          {tab === 'prefs' ? (
            <>
              <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', padding: '6px 0 4px', lineHeight: 1.45 }}>
                Rarely binary. Slide toward where you land — leave it in the middle if you're flexible.
              </div>
              {PREF_FIELDS.map(f => (
                <SliderRow key={f.key} field={f} value={prefs[f.key]} onChange={v => setPref(f.key, v)}/>
              ))}
            </>
          ) : (
            <>
              <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', padding: '6px 0 14px', lineHeight: 1.45 }}>
                Tell us what's off about the people you're seeing. Type, or tap the mic and talk. We'll retune tomorrow's 8.
              </div>

              {/* Voice */}
              <div style={{
                padding: 14, borderRadius: 18,
                background: recording ? '#FFF7DD' : '#fff',
                border: `1px solid ${recording ? HC_COLORS.accent : HC_COLORS.line}`,
                marginBottom: 14,
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <button onClick={() => recording ? stopVoice() : setRecording(true)} style={{
                  width: 48, height: 48, borderRadius: 999, border: 'none',
                  background: recording ? HC_COLORS.berry : HC_COLORS.ink,
                  color: recording ? '#fff' : HC_COLORS.accent,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  flexShrink: 0,
                }}>{recording ? <div style={{ width: 12, height: 12, borderRadius: 2, background: '#fff' }}/> : HCIcons.mic('currentColor', 20)}</button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'Inter, -apple-system, system-ui', marginBottom: 2 }}>
                    {recording ? `Recording… 0:${String(recordSec).padStart(2,'0')}` : feedNotes.voice ? 'Voice memo on file' : 'Talk to us'}
                  </div>
                  {recording
                    ? <VoiceBlob recording={true}/>
                    : <div style={{ fontSize: 11, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui' }}>
                        {feedNotes.voice || 'Up to 60 seconds. Tell us anything.'}
                      </div>}
                </div>
                {feedNotes.voice && !recording && (
                  <button onClick={() => setFeedNotes({ ...feedNotes, voice: '' })} style={{
                    padding: '5px 10px', borderRadius: 999, background: 'transparent',
                    border: `1px solid ${HC_COLORS.line}`, fontSize: 11, fontWeight: 600,
                    fontFamily: 'Inter, -apple-system, system-ui', color: HC_COLORS.ink2, cursor: 'pointer',
                  }}>Clear</button>
                )}
              </div>

              {/* Prompts */}
              {FEED_PROMPTS.map(fp => (
                <div key={fp.key} style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: HC_COLORS.ink, fontFamily: 'Inter, -apple-system, system-ui', marginBottom: 6, letterSpacing: 0.2 }}>
                    {fp.q}
                  </div>
                  <textarea
                    value={feedNotes[fp.key] || ''}
                    onChange={e => setNote(fp.key, e.target.value)}
                    placeholder={fp.placeholder}
                    rows={2}
                    style={{
                      width: '100%', padding: '10px 12px', borderRadius: 14,
                      border: `1px solid ${HC_COLORS.line}`, background: '#fff',
                      fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, lineHeight: 1.4,
                      resize: 'none', outline: 'none', boxSizing: 'border-box', color: HC_COLORS.ink,
                    }}
                  />
                </div>
              ))}
            </>
          )}
        </div>

        {/* Sticky save */}
        <div style={{ padding: '10px 16px 28px', borderTop: `1px solid ${HC_COLORS.line}`, background: HC_COLORS.bg }}>
          <button onClick={onClose} style={{
            width: '100%', height: 46, borderRadius: 999, border: 'none',
            background: HC_COLORS.ink, color: HC_COLORS.accent,
            fontFamily: 'Inter, -apple-system, system-ui', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            letterSpacing: 0.2,
          }}>Save — retune tomorrow's 8</button>
          <div style={{ textAlign: 'center', fontSize: 11, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 8 }}>
            Changes apply to your next batch, not today's.
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PreferencesModal });
