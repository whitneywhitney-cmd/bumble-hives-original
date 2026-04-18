// Discover — compact, interactive, playful. Photo + short prompts + This-or-That game.
// Match score rises as she answers. High match → celebratory Make a Move.

const { useState: useStateD, useEffect: useEffectD, useMemo: useMemoD } = React;

// ── Content kinds — labels only. All cards share one glass surface. ──────────
// No more tinted pastel panels. A single neutral system lets content + typography
// carry the hierarchy (Claude-style).
const KIND = {
  prompt:     { label: 'Prompt' },
  hotTake:    { label: 'Hot take' },
  thisOrThat: { label: 'This or that' },
  culture:    { label: 'On rotation' },
  mutuals:    { label: 'Mutuals' },
  spots:      { label: 'Local spots' },
  photoPrompt:{ label: 'Photo answer' },
};

// Quiet kind label — small, low-contrast, tertiary color. Never shouts.
function KindLabel({ kind, trailing }) {
  const k = KIND[kind];
  if (!k) return null;
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: 'Inter, -apple-system, system-ui',
      fontSize: 10.5, fontWeight: 500,
      letterSpacing: 0.3, color: HC_COLORS.ink3,
    }}>
      {k.label}{trailing ? <span style={{ color: HC_COLORS.ink3 }}> · {trailing}</span> : null}
    </div>
  );
}
// Back-compat for older call sites.
const KindChip = KindLabel;

// Canonical section wrapper — glass surface, consistent padding.
// Includes data-section + id so scroll-focus can find it.
function Section({ id, kind, children, style = {}, className, ...rest }) {
  return (
    <div
      data-section={kind}
      data-section-id={id}
      style={{
        ...HC_GLASS,
        borderRadius: 22,
        padding: '16px 18px',
        marginBottom: 12,
        transition: 'opacity 320ms ease, transform 320ms ease, box-shadow 320ms ease',
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

function DeckCounter({ profiles, viewed, canRemix, onRemix, onPaywall, currentId, onPeek }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 16px 12px', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        {profiles.map((p, i) => {
          const isCurrent = p.id === currentId;
          const isViewed = i < viewed && !isCurrent;
          return (
            <button key={p.id} onClick={() => onPeek && onPeek(isCurrent ? null : p.id)} style={{
              padding: 0, background: 'transparent', border: 'none', cursor: 'pointer',
            }} title={p.name}>
              <div style={{
                position: 'relative',
                width: isCurrent ? 38 : 32, height: isCurrent ? 38 : 32,
                borderRadius: 999, overflow: 'hidden',
                border: isCurrent ? `2px solid ${HC_COLORS.accent}` : `1.5px solid ${isViewed ? HC_COLORS.line : 'rgba(255,200,61,0.55)'}`,
                background: `oklch(0.82 0.09 ${p.hue})`,
                opacity: isViewed ? 0.45 : 1,
                transition: 'width 180ms, height 180ms, opacity 180ms, border-color 180ms',
                flexShrink: 0,
              }}>
                {p.photo && <img src={p.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: isViewed ? 'grayscale(0.6)' : 'none' }}/>}
                {isViewed && (
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,23,20,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24"><path d="M5 12l4 4 10-10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
      <button onClick={canRemix ? onRemix : onPaywall} style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: canRemix
          ? `linear-gradient(135deg, rgba(255,236,180,0.85) 0%, rgba(255,200,61,0.62) 55%, rgba(255,176,122,0.55) 100%)`
          : 'rgba(255,255,255,0.7)',
        color: HC_COLORS.ink,
        border: `1px solid ${canRemix ? 'rgba(255,200,61,0.55)' : HC_COLORS.line}`,
        backdropFilter: 'blur(18px) saturate(160%)',
        WebkitBackdropFilter: 'blur(18px) saturate(160%)',
        boxShadow: canRemix
          ? '0 4px 14px rgba(217,148,0,0.22), inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(255,255,255,0.25)'
          : '0 1px 2px rgba(26,23,20,0.04)',
        borderRadius: 999, padding: '7px 12px',
        fontFamily: 'Inter, -apple-system, system-ui', fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0, whiteSpace: 'nowrap',
      }}>{HCIcons.shuffle('currentColor', 13)}{canRemix ? 'Remix' : 'No remixes'}</button>
    </div>
  );
}

// ── This-or-That game — slim, quiet, no tinted panel ──────────
function ThisOrThat({ profile, section, myAnswers, setMyAnswers, matches }) {
  const answered = Object.keys(myAnswers).length;
  const total = section.pairs.length;

  const tap = (i, side) => {
    if (myAnswers[i] != null) return;
    setMyAnswers(prev => ({ ...prev, [i]: side }));
  };

  return (
    <Section id={`tot-${profile.id}`} kind="thisOrThat" style={{ padding: '14px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <KindLabel kind="thisOrThat" trailing={`${answered}/${total}${answered ? ` · ${matches} match${matches === 1 ? '' : 'es'}` : ''}`}/>
      </div>
      <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 17, fontWeight: 600, color: HC_COLORS.ink, letterSpacing: -0.2, lineHeight: 1.2 }}>
        Pick yours.
      </div>
      <div style={{ fontSize: 11.5, color: HC_COLORS.ink3, marginTop: 2, marginBottom: 10, fontFamily: 'Inter, -apple-system, system-ui' }}>
        Tap what you'd pick. See if you line up with {profile.name}.
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {section.pairs.map((p, i) => {
          const my = myAnswers[i];
          const revealed = my != null;
          const isMatch = revealed && my === p.pick;
          return (
            <div key={i} style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
              <ToTButton
                side="left" label={p.left}
                mine={my === 'left'} theirs={p.pick === 'left'}
                revealed={revealed} onClick={() => tap(i, 'left')}
              />
              <div style={{ fontSize: 10, fontWeight: 500, color: HC_COLORS.ink3, padding: '0 1px',
                fontFamily: 'Inter, -apple-system, system-ui',
                width: 14, textAlign: 'center', flexShrink: 0,
              }}>
                {revealed ? (isMatch ? '♥' : '·') : 'or'}
              </div>
              <ToTButton
                side="right" label={p.right}
                mine={my === 'right'} theirs={p.pick === 'right'}
                revealed={revealed} onClick={() => tap(i, 'right')}
              />
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function ToTButton({ label, mine, theirs, revealed, onClick }) {
  // Default: white pill with hairline. Revealed states use ink/yellow sparingly.
  let bg = 'rgba(255,255,255,0.9)', color = HC_COLORS.ink, border = `1px solid ${HC_COLORS.line}`;
  if (revealed) {
    if (mine && theirs)     { bg = HC_COLORS.ink; color = HC_COLORS.accent; border = 'none'; }
    else if (mine)          { bg = '#fff'; color = HC_COLORS.ink; border = `1.5px solid ${HC_COLORS.ink}`; }
    else if (theirs)        { bg = HC_COLORS.amber; color = HC_COLORS.ink; border = `1px solid rgba(200,146,0,0.2)`; }
    else                    { bg = 'rgba(255,255,255,0.6)'; color = HC_COLORS.ink3; border = `1px solid ${HC_COLORS.lineSoft}`; }
  }
  return (
    <button onClick={onClick} disabled={revealed} style={{
      flex: 1, padding: '9px 10px', borderRadius: 12,
      background: bg, color, border, cursor: revealed ? 'default' : 'pointer',
      fontFamily: 'Inter, -apple-system, system-ui', fontSize: 12.5, fontWeight: 500,
      letterSpacing: -0.1,
      transition: 'background 200ms, border-color 200ms, color 200ms',
    }}>
      {label}
    </button>
  );
}

// ── Prompt cards — quieter PROMPT label, glass, typography-led ──────────
function PromptCard({ section }) {
  if (section.kind === 'prompt') {
    return (
      <Section id={`prompt-${section.q}`} kind="prompt" style={{ padding: '14px 18px' }}>
        <KindLabel kind="prompt"/>
        <div style={{
          fontSize: 13, color: HC_COLORS.ink2, fontWeight: 400, marginTop: 6,
          fontFamily: 'Inter, -apple-system, system-ui',
        }}>
          {section.q}
        </div>
        <div style={{
          marginTop: 4,
          fontSize: 19, lineHeight: 1.35,
          fontFamily: '"Fraunces", Georgia, serif',
          color: HC_COLORS.ink, fontWeight: 500, letterSpacing: -0.2,
        }}>
          "{section.a}"
        </div>
      </Section>
    );
  }
  if (section.kind === 'hotTake') return <HotTakeCard section={section}/>;
  if (section.kind === 'photoPrompt') return <PhotoPromptCard section={section}/>;
  return null;
}

// ── Photo prompt — "answer a question with a photo" ──────────
function PhotoPromptCard({ section }) {
  return (
    <Section id={`photo-prompt-${section.q}`} kind="photoPrompt" style={{ padding: '14px 14px 14px' }}>
      <div style={{ padding: '0 4px' }}>
        <KindLabel kind="photoPrompt"/>
        <div style={{
          fontSize: 13, color: HC_COLORS.ink2, fontWeight: 400, marginTop: 6,
          fontFamily: 'Inter, -apple-system, system-ui',
        }}>
          {section.q}
        </div>
      </div>
      <div style={{
        marginTop: 10, borderRadius: 16, overflow: 'hidden',
        background: `oklch(0.85 0.08 ${section.hue || 40})`,
        aspectRatio: '4/3', position: 'relative',
      }}>
        {section.photo && (
          <img src={section.photo} alt="" style={{
            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          }} onError={e => { e.target.style.display = 'none'; }}/>
        )}
        {/* caption pill */}
        {section.caption && (
          <div style={{
            position: 'absolute', left: 10, bottom: 10, right: 10,
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '6px 10px', borderRadius: 999,
            ...HC_GLASS_DARK,
            color: '#fff',
            fontFamily: 'Inter, -apple-system, system-ui', fontSize: 11.5, fontWeight: 500,
            maxWidth: 'fit-content',
          }}>
            {section.caption}
          </div>
        )}
      </div>
    </Section>
  );
}

function HotTakeCard({ section }) {
  const [vote, setVote] = useStateD(null);
  const agreePct = section.agreePct ?? 62;
  const hisVote = section.hisVote || 'agree';
  const match = vote && vote === hisVote;
  return (
    <Section
      id={`hottake-${section.claim}`} kind="hotTake"
      style={{
        padding: '14px 18px',
        background: match ? 'rgba(255,248,209,0.95)' : HC_GLASS.background,
      }}
    >
      <KindLabel kind="hotTake" trailing={vote ? null : 'tap to weigh in'}/>
      <div style={{
        fontFamily: '"Fraunces", Georgia, serif', fontSize: 18, fontWeight: 600,
        lineHeight: 1.3, margin: '6px 0 12px',
        color: HC_COLORS.ink, letterSpacing: -0.2,
      }}>
        "{section.claim}"
      </div>
      {!vote ? (
        <div style={{ display: 'flex', gap: 8 }}>
          {['agree', 'disagree'].map(v => (
            <button key={v} onClick={() => setVote(v)} style={{
              flex: 1, padding: '10px 8px', borderRadius: 12, border: `1px solid ${HC_COLORS.line}`,
              background: '#fff', cursor: 'pointer',
              fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 500, color: HC_COLORS.ink,
              letterSpacing: -0.1,
            }}>{v === 'agree' ? 'Agree' : 'Disagree'}</button>
          ))}
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            {['agree', 'disagree'].map(v => (
              <div key={v} style={{
                flex: 1, padding: '10px 8px', borderRadius: 12,
                border: `1px solid ${vote === v ? HC_COLORS.ink : HC_COLORS.lineSoft}`,
                background: vote === v ? '#fff' : 'rgba(255,255,255,0.4)',
                fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 500,
                color: vote === v ? HC_COLORS.ink : HC_COLORS.ink3,
                textAlign: 'center', letterSpacing: -0.1,
              }}>
                {v === 'agree' ? 'Agree' : 'Disagree'} {hisVote === v && <span style={{ marginLeft: 4, color: HC_COLORS.accentDk }}>●</span>}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', lineHeight: 1.45 }}>
            {match
              ? <><span style={{ color: HC_COLORS.ink, fontWeight: 600 }}>You two agree.</span> {agreePct}% of 2.0 feels the same.</>
              : <><span style={{ color: HC_COLORS.ink, fontWeight: 600 }}>Different take.</span> {agreePct}% of 2.0 sides with him. Debate-worthy.</>
            }
          </div>
        </div>
      )}
    </Section>
  );
}

// ── Photo carousel (6 photos, swipe/scroll + dots) ────────────
// Each photo reveals a new factoid — swiping teaches you something new.
function PhotoCarousel({ profile }) {
  const photos = profile.photos || [profile.photo];
  const factoids = profile.factoids || [];
  const [idx, setIdx] = useStateD(0);
  const scrollerRef = React.useRef(null);
  const onScroll = (e) => {
    const w = e.target.clientWidth;
    const i = Math.round(e.target.scrollLeft / w);
    if (i !== idx) setIdx(i);
  };
  const goTo = (i) => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: i * scrollerRef.current.clientWidth, behavior: 'smooth' });
    }
  };

  // Photo 0 → show job/height/city baseline. Photos 1–5 → show factoid[0..4].
  const revealFactoid = idx === 0 ? null : factoids[idx - 1];

  return (
    <div style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', marginBottom: 12, background: `oklch(0.82 0.09 ${profile.hue})` }}>
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        style={{
          display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none',
          aspectRatio: '1/1',
          // Lock touch gestures to horizontal only — vertical swipes pass through
          // to the page so the user is never "stuck" on the hero.
          touchAction: 'pan-x',
          overscrollBehaviorX: 'contain',
        }}
      >
        {photos.map((src, i) => (
          <div key={i} style={{
            flex: '0 0 100%', scrollSnapAlign: 'center', position: 'relative',
            background: `oklch(0.82 0.09 ${profile.hue})`,
          }}>
            <img src={src} alt={`${profile.name} photo ${i+1}`} onError={(e) => { e.target.src = profile.photo; }} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div style={{
        position: 'absolute', top: 12, left: 12, right: 12,
        display: 'flex', gap: 4,
        pointerEvents: 'none', zIndex: 3,
      }}>
        {photos.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 999,
            background: i === idx ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.35)',
            transition: 'background 180ms',
          }}/>
        ))}
      </div>

      {/* Gradient floor */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '55%', background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%)', pointerEvents: 'none', zIndex: 2 }}/>

      {/* Overlay — name always; factoid or hero strip swaps per photo */}
      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 18, color: '#fff', zIndex: 3, pointerEvents: 'none' }}>
        <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 30, fontWeight: 600, letterSpacing: -0.6, lineHeight: 1.05 }}>
          {profile.name}, {profile.age}
        </div>
        {/* Swappable reveal — animated on idx change */}
        <div key={idx} style={{
          marginTop: 6, minHeight: 38,
          animation: 'hcFactoidIn 340ms cubic-bezier(0.2, 0.9, 0.3, 1)',
        }}>
          {revealFactoid ? (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
              borderRadius: 999, padding: '7px 12px 7px 10px',
              border: '1px solid rgba(255,255,255,0.22)',
            }}>
              <span style={{ fontSize: 16 }}>{revealFactoid.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 600, fontFamily: 'Inter, -apple-system, system-ui', letterSpacing: -0.1 }}>
                {revealFactoid.label}
              </span>
            </div>
          ) : (
            <>
              <div style={{ fontSize: 12, opacity: 0.92, fontFamily: 'Inter, -apple-system, system-ui', display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <span>{profile.work}</span>
                <span style={{ opacity: 0.6 }}>·</span>
                <span>{profile.height}</span>
                <span style={{ opacity: 0.6 }}>·</span>
                <span>{profile.sign}</span>
              </div>
              <div style={{ fontSize: 12, opacity: 0.82, marginTop: 2, fontFamily: 'Inter, -apple-system, system-ui', display: 'flex', gap: 6, alignItems: 'center' }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M12 22s-7-7.5-7-12a7 7 0 1114 0c0 4.5-7 12-7 12z" stroke="#fff" strokeWidth="1.6"/><circle cx="12" cy="10" r="2.5" stroke="#fff" strokeWidth="1.6"/></svg>
                <span>{profile.from}</span>
                <span style={{ opacity: 0.5 }}>→</span>
                <span>{profile.city}</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Counter — tucked top-right out of the way of the Save button */}
      <div style={{
        position: 'absolute', top: 28, right: 12,
        padding: '3px 8px', borderRadius: 999,
        background: 'rgba(26,23,20,0.55)', color: '#fff',
        fontFamily: 'Inter, -apple-system, system-ui', fontSize: 10, fontWeight: 700,
        letterSpacing: 0.3, zIndex: 3,
        backdropFilter: 'blur(8px)',
      }}>{idx + 1} / {photos.length}</div>

      {/* Invisible click zones to advance/rewind */}
      <button aria-label="Prev photo" onClick={() => goTo(Math.max(0, idx - 1))} style={{
        position: 'absolute', top: 40, bottom: 120, left: 0, width: '33%',
        background: 'transparent', border: 'none', cursor: idx > 0 ? 'pointer' : 'default',
        zIndex: 3,
      }}/>
      <button aria-label="Next photo" onClick={() => goTo(Math.min(photos.length - 1, idx + 1))} style={{
        position: 'absolute', top: 40, bottom: 120, right: 0, width: '33%',
        background: 'transparent', border: 'none', cursor: idx < photos.length - 1 ? 'pointer' : 'default',
        zIndex: 3,
      }}/>
    </div>
  );
}

// ── Culture card — what they're consuming ────────────────────
function CultureCard({ culture }) {
  if (!culture) return null;
  const Icons = {
    watching: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M10 9v6l5-3-5-3z" fill="currentColor"/></svg>,
    reading:  (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M4 5a2 2 0 012-2h6v18H6a2 2 0 01-2-2V5zM12 3h6a2 2 0 012 2v14a2 2 0 01-2 2h-6V3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
    podcast:  (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.5"/><path d="M6 11a6 6 0 0012 0M12 17v4M8 21h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    music:    (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M9 18V5l11-2v13" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="1.5"/><circle cx="17" cy="16" r="3" stroke="currentColor" strokeWidth="1.5"/></svg>,
  };

  const Row = ({ label, value, icon, last }) => (
    <div style={{
      display: 'grid', gridTemplateColumns: '84px 1fr', alignItems: 'center',
      padding: '11px 0',
      borderBottom: last ? 'none' : `1px solid ${HC_COLORS.lineSoft}`,
    }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        fontSize: 10.5, color: HC_COLORS.ink3, fontWeight: 500,
        fontFamily: 'Inter, -apple-system, system-ui',
        letterSpacing: 0.3,
      }}>
        <span style={{ color: HC_COLORS.ink3, display: 'inline-flex' }}>{icon}</span>
        {label}
      </div>
      <div style={{
        fontSize: 14.5, color: HC_COLORS.ink,
        fontFamily: '"Fraunces", Georgia, serif', fontWeight: 500, lineHeight: 1.3,
        letterSpacing: -0.15,
      }}>
        {value}
      </div>
    </div>
  );
  return (
    <Section id="culture" kind="culture" style={{ padding: '4px 18px 8px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 0 4px',
        borderBottom: `1px solid ${HC_COLORS.lineSoft}`,
      }}>
        <KindLabel kind="culture"/>
        <div style={{
          fontSize: 10, color: HC_COLORS.ink3, fontWeight: 500,
          fontFamily: 'Inter, -apple-system, system-ui', letterSpacing: 0.3,
        }}>
          This week
        </div>
      </div>
      <Row label="Watching"   value={culture.watching} icon={Icons.watching()} />
      <Row label="Reading"    value={culture.reading}  icon={Icons.reading()}  />
      <Row label="Listening"  value={culture.podcast}  icon={Icons.podcast()}  />
      <Row label="In ears"    value={culture.music}    icon={Icons.music()}  last />
    </Section>
  );
}

// ── Mutuals card — tap a tab, see actual names/shows/spots ─────────
// Whitney's note: we want to know WHO the mutual friends are and WHERE the
// overlap lives. The three counts stay as quick-scan numbers; tapping any
// tab expands a list of actual names, concerts, or places.
function MutualsCard({ mutuals, profileName, isActive }) {
  if (!mutuals) return null;
  const [tab, setTab] = useStateD(null);
  const [userTouched, setUserTouched] = useStateD(false);

  // Auto-open Friends when this card becomes the focused section on scroll.
  // Only if the user hasn't manually picked a tab yet — we don't want to
  // override their selection when they return focus later.
  useEffectD(() => {
    if (isActive && !userTouched && tab == null && (mutuals.friends || 0) > 0) {
      setTab('friends');
    }
  }, [isActive, userTouched, tab, mutuals.friends]);

  const tabs = [
    { key: 'friends', label: 'Friends', count: mutuals.friends, items: mutuals.people || [] },
    { key: 'shows',   label: 'Shows',   count: mutuals.shows,   items: mutuals.showList || [] },
    { key: 'spots',   label: 'Spots',   count: mutuals.spots,   items: mutuals.spotList || [] },
  ];
  const total = mutuals.friends + mutuals.shows + mutuals.spots;
  const active = tabs.find(t => t.key === tab);

  const Tab = ({ t }) => {
    const is = tab === t.key;
    const disabled = t.count === 0;
    return (
      <button
        onClick={() => { if (!disabled) { setUserTouched(true); setTab(is ? null : t.key); } }}
        disabled={disabled}
        style={{
          flex: 1,
          background: is ? HC_COLORS.ink : 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
          borderRadius: 14, padding: '12px 8px',
          textAlign: 'center',
          border: `1px solid ${is ? HC_COLORS.ink : HC_COLORS.line}`,
          cursor: disabled ? 'default' : 'pointer',
          opacity: disabled ? 0.45 : 1,
          transition: 'all 180ms cubic-bezier(0.2,0.9,0.3,1)',
          fontFamily: 'inherit',
        }}
      >
        <div style={{
          fontFamily: '"Fraunces", Georgia, serif', fontSize: 26, fontWeight: 600,
          color: is ? '#fff' : HC_COLORS.ink, lineHeight: 1, letterSpacing: -0.5,
        }}>
          {t.count}
        </div>
        <div style={{
          fontSize: 10, color: is ? 'rgba(255,255,255,0.72)' : HC_COLORS.ink3,
          fontFamily: 'Inter, -apple-system, system-ui', fontWeight: 500,
          letterSpacing: 0.3, marginTop: 6,
        }}>
          {t.label}
        </div>
      </button>
    );
  };

  return (
    <Section id="mutuals" kind="mutuals" style={{ padding: '14px 16px' }}>
      <KindLabel kind="mutuals" trailing={total === 0 ? 'no overlap yet' : `${total} shared · tap to see`}/>
      <div style={{
        marginTop: 6,
        fontFamily: '"Fraunces", Georgia, serif', fontSize: 17, fontWeight: 600,
        color: HC_COLORS.ink, lineHeight: 1.3, letterSpacing: -0.2, marginBottom: 12,
      }}>
        {total === 0
          ? `You and ${profileName} have nothing in common — yet.`
          : `You and ${profileName}'s small-world map.`}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {tabs.map(t => <Tab key={t.key} t={t}/>)}
      </div>

      {/* Reveal panel */}
      <div style={{
        maxHeight: active ? 1000 : 0,
        overflow: 'hidden',
        transition: 'max-height 260ms cubic-bezier(0.2,0.9,0.3,1)',
      }}>
        {active && (
          <div style={{
            marginTop: 12,
            background: 'rgba(255,255,255,0.55)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            border: `1px solid ${HC_COLORS.line}`, borderRadius: 14,
            overflow: 'hidden',
            animation: 'hcFactoidIn 280ms cubic-bezier(0.2,0.9,0.3,1) both',
          }}>
            {active.key === 'friends' && active.items.map((p, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px',
                borderBottom: i < active.items.length - 1 ? `1px solid ${HC_COLORS.lineSoft}` : 'none',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 999,
                  background: `oklch(0.82 0.08 ${p.hue})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Inter, -apple-system, system-ui', fontSize: 11, fontWeight: 600,
                  color: HC_COLORS.ink, letterSpacing: 0.2, flexShrink: 0,
                }}>
                  {p.initials}
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{
                    fontFamily: 'Inter, -apple-system, system-ui', fontSize: 14, fontWeight: 600,
                    color: HC_COLORS.ink, letterSpacing: -0.1,
                  }}>
                    {p.name}
                  </div>
                  <div style={{
                    fontFamily: 'Inter, -apple-system, system-ui', fontSize: 12,
                    color: HC_COLORS.ink3, marginTop: 1,
                  }}>
                    {p.context}
                  </div>
                </div>
              </div>
            ))}
            {active.key === 'shows' && active.items.map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                padding: '10px 12px',
                borderBottom: i < active.items.length - 1 ? `1px solid ${HC_COLORS.lineSoft}` : 'none',
              }}>
                <div style={{
                  fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13.5, fontWeight: 500,
                  color: HC_COLORS.ink, minWidth: 0, flex: 1,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {s.name}
                </div>
                <div style={{
                  fontFamily: 'Inter, -apple-system, system-ui', fontSize: 11,
                  color: HC_COLORS.ink3, flexShrink: 0,
                }}>
                  {s.when}
                </div>
              </div>
            ))}
            {active.key === 'spots' && active.items.map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                padding: '10px 12px',
                borderBottom: i < active.items.length - 1 ? `1px solid ${HC_COLORS.lineSoft}` : 'none',
              }}>
                <div style={{
                  fontFamily: '"Fraunces", Georgia, serif', fontSize: 15, fontWeight: 600,
                  color: HC_COLORS.ink, letterSpacing: -0.2,
                  minWidth: 0, flex: 1,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {s.name}
                </div>
                <div style={{
                  fontFamily: 'Inter, -apple-system, system-ui', fontSize: 11,
                  color: HC_COLORS.ink3, flexShrink: 0,
                }}>
                  {s.neigh}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

// ── Local spots card — 3 favorite places + an ideal date ─────────
// Visual refresh: numbered timeline, quiet dividers, serif spot names,
// followed by a separated "Ideal date" panel so you immediately see what
// you could go do together.
function SpotsCard({ spots, idealDate, name }) {
  if (!spots || !spots.length) return null;
  return (
    <Section id="spots" kind="spots" style={{ padding: '14px 18px' }}>
      <KindLabel kind="spots"/>
      <div style={{
        marginTop: 6,
        fontFamily: '"Fraunces", Georgia, serif', fontSize: 17, fontWeight: 600,
        color: HC_COLORS.ink, lineHeight: 1.3, letterSpacing: -0.2, marginBottom: 10,
      }}>
        {name}'s three.
      </div>
      <div style={{ position: 'relative' }}>
        {/* connecting hairline */}
        <div style={{
          position: 'absolute', left: 11, top: 18, bottom: 18,
          width: 1, background: HC_COLORS.lineSoft,
        }}/>
        {spots.map((s, i) => (
          <div key={i} style={{
            display: 'flex', gap: 12, padding: '10px 0',
            position: 'relative',
            borderBottom: i === spots.length - 1 ? 'none' : `1px dashed ${HC_COLORS.lineSoft}`,
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: 999,
              background: '#fff', border: `1px solid ${HC_COLORS.line}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Inter, -apple-system, system-ui', fontSize: 10.5, fontWeight: 600,
              color: HC_COLORS.ink2, flexShrink: 0, marginTop: 2,
              position: 'relative', zIndex: 1,
            }}>{i + 1}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 10.5, color: HC_COLORS.ink3, fontWeight: 500,
                fontFamily: 'Inter, -apple-system, system-ui', letterSpacing: 0.3,
              }}>
                {s.q}
              </div>
              <div style={{
                fontSize: 14.5, color: HC_COLORS.ink,
                fontFamily: '"Fraunces", Georgia, serif', fontWeight: 500,
                lineHeight: 1.3, marginTop: 1, letterSpacing: -0.15,
              }}>
                "{s.a}"
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Ideal date — a separated panel so you immediately see what you could go do together */}
      {idealDate && (
        <div style={{
          marginTop: 14, padding: '12px 14px',
          borderRadius: 16,
          background: HC_COLORS.amber,
          border: `1px solid rgba(200,146,0,0.15)`,
          display: 'flex', gap: 12, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 999,
            background: HC_COLORS.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, marginTop: 1,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2v3M5 5l2 2M19 5l-2 2M2 12h3M19 12h3M12 19v3M5 19l2-2M19 19l-2-2" stroke={HC_COLORS.accent} strokeWidth="2" strokeLinecap="round"/>
              <circle cx="12" cy="12" r="4" fill={HC_COLORS.accent}/>
            </svg>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: 10.5, color: HC_COLORS.accentDk, fontWeight: 600,
              fontFamily: 'Inter, -apple-system, system-ui', letterSpacing: 0.4,
              textTransform: 'uppercase',
            }}>
              Ideal date with {name}
            </div>
            <div style={{
              fontSize: 15, color: HC_COLORS.ink,
              fontFamily: '"Fraunces", Georgia, serif', fontWeight: 500,
              lineHeight: 1.35, marginTop: 3, letterSpacing: -0.15,
            }}>
              "{idealDate}"
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

// ── Profile feed ──────────────────────────────────────────────
// Scroll-focus: whichever section is most centered on screen becomes "active"
// — full opacity, a soft yellow ring, and a floating "Make a move about this"
// CTA tucked at its bottom-right. Every other section softens to 0.5 opacity
// so the reader's eye is gently guided.
function ProfileCard({ profile, app, onPass, onSave, onMoveCompose, onPaywall }) {
  const { isSaved, canSaveMore } = app;
  const saved = isSaved(profile.id);

  // This-or-That state is local to the current profile
  const [answers, setAnswers] = useStateD({});
  useEffectD(() => { setAnswers({}); }, [profile.id]);

  const tot = profile.sections.find(s => s.kind === 'thisOrThat');
  const pairs = tot?.pairs || [];
  const matches = useMemoD(() => {
    if (!tot) return 0;
    return Object.entries(answers).reduce((n, [i, side]) => n + (pairs[+i]?.pick === side ? 1 : 0), 0);
  }, [answers, pairs, tot]);
  const answered = Object.keys(answers).length;
  const complete = tot && answered === pairs.length;
  const matchPct = tot && answered ? Math.round((matches / answered) * 100) : 0;

  const prompts = profile.sections.filter(s => s.kind === 'prompt' || s.kind === 'hotTake' || s.kind === 'photoPrompt');

  // Active-section tracking (scroll-focus) — uses IntersectionObserver
  // inside the iOS frame scroll container.
  const containerRef = React.useRef(null);
  const [activeKey, setActiveKey] = useStateD(null);
  useEffectD(() => {
    if (!containerRef.current) return;
    const getSections = () => Array.from(containerRef.current.querySelectorAll('[data-focus-key]'));

    // Find ALL potentially-scrollable ancestors and attach to each — robust
    // against the iOS frame's stacked shell where the actual scroller changes
    // as content loads.
    const getScrollCandidates = (start) => {
      const out = [];
      let el = start;
      while (el && el !== document.body) {
        const s = getComputedStyle(el);
        if (s.overflowY === 'auto' || s.overflowY === 'scroll' || s.overflow === 'auto' || s.overflow === 'scroll') {
          out.push(el);
        }
        el = el.parentElement;
      }
      out.push(window);
      return out;
    };

    const pickActive = () => {
      const secs = getSections();
      if (!secs.length) return;
      // Find the actually-scrolling ancestor right now
      let scroller = null;
      let el = containerRef.current;
      while (el && el !== document.body) {
        const s = getComputedStyle(el);
        if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2) { scroller = el; break; }
        el = el.parentElement;
      }
      const vRect = scroller ? scroller.getBoundingClientRect() : { top: 0, bottom: window.innerHeight, height: window.innerHeight };
      const anchor = vRect.top + vRect.height * 0.38;
      let best = null; let bestDist = Infinity;
      secs.forEach(elS => {
        const r = elS.getBoundingClientRect();
        const mid = r.top + r.height / 2;
        const dist = Math.abs(mid - anchor);
        if (r.bottom > vRect.top + 40 && r.top < vRect.bottom - 40 && dist < bestDist) {
          bestDist = dist; best = elS.getAttribute('data-focus-key');
        }
      });
      if (best) setActiveKey(best);
    };

    const candidates = getScrollCandidates(containerRef.current);
    candidates.forEach(t => t.addEventListener('scroll', pickActive, { passive: true, capture: true }));
    window.addEventListener('resize', pickActive);

    // Seed
    requestAnimationFrame(pickActive);
    const t1 = setTimeout(pickActive, 200);
    const t2 = setTimeout(pickActive, 600);

    return () => {
      clearTimeout(t1); clearTimeout(t2);
      candidates.forEach(t => t.removeEventListener('scroll', pickActive, { capture: true }));
      window.removeEventListener('resize', pickActive);
    };
  }, [profile.id]);

  // Spotlight: the focused section sits at full intensity with a soft golden halo
  // and gentle lift; everything else recedes (lower opacity, slight blur, tiny
  // downscale). This physically pulls the eye and gives the context-aware CTA at
  // the bottom of the screen its object of reference.
  const activeSection = React.useMemo(() => {
    // Store the full section object on each Focusable via a ref lookup is overkill;
    // track it separately in a closure map built on render.
    return null;
  }, [activeKey]);

  const Focusable = ({ focusKey, label, section, children }) => {
    const active = activeKey === focusKey;
    const dimmed = activeKey && !active;
    return (
      <div
        data-focus-key={focusKey}
        data-focus-label={label}
        data-focus-kind={section?.kind || focusKey}
        style={{
          position: 'relative',
          opacity: dimmed ? 0.32 : 1,
          filter: dimmed ? 'saturate(0.8) blur(0.3px)' : 'none',
          transform: active ? 'scale(1.008)' : (dimmed ? 'scale(0.982)' : 'scale(1)'),
          transformOrigin: 'center',
          transition: 'opacity 420ms cubic-bezier(0.2,0.9,0.3,1), transform 420ms cubic-bezier(0.2,0.9,0.3,1), filter 420ms ease',
          marginBottom: 12,
          zIndex: active ? 2 : 1,
        }}
      >
        {/* spotlight halo — layered: inner soft ring + outer ambient glow */}
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: -6, borderRadius: 28,
            boxShadow: active
              ? `0 0 0 1.5px rgba(255,200,61,0.5), 0 0 0 6px rgba(255,200,61,0.10), 0 24px 54px -20px rgba(217,148,0,0.38)`
              : '0 0 0 0 rgba(0,0,0,0)',
            pointerEvents: 'none',
            transition: 'box-shadow 420ms cubic-bezier(0.2,0.9,0.3,1)',
          }}
        />
        {/* subtle breathing accent bar on the left when active — directional cue */}
        <div
          aria-hidden
          style={{
            position: 'absolute', left: -6, top: 14, bottom: 14,
            width: 3, borderRadius: 3,
            background: active ? HC_COLORS.amber : 'transparent',
            boxShadow: active ? `0 0 12px ${HC_COLORS.amber}` : 'none',
            opacity: active ? 1 : 0,
            transition: 'opacity 320ms ease, background 320ms ease',
          }}
        />
        {children}
      </div>
    );
  };

  // Compute context-aware CTA label from active section
  const ctaContext = React.useMemo(() => {
    if (!activeKey) return { label: 'Make a move', section: null };
    // Map focusKey -> label + section reference
    if (activeKey === 'mutuals') return { label: 'Reply about your overlap', section: { kind: 'mutuals' } };
    if (activeKey === 'tot')     return { label: complete ? 'React to your matches' : 'Tease his picks', section: tot };
    if (activeKey === 'culture') return { label: `Ask about his taste`, section: { kind: 'culture' } };
    if (activeKey === 'spots')   return { label: `Pick a spot together`, section: { kind: 'spots' } };
    if (activeKey.startsWith('p')) {
      const idx = parseInt(activeKey.slice(1), 10);
      const s = prompts[idx];
      if (s?.kind === 'hotTake')    return { label: `Counter his hot take`, section: s };
      if (s?.kind === 'photoPrompt')return { label: `Reply to this photo`, section: s };
      return { label: `Reply to "${(s?.q || '').slice(0, 28)}${(s?.q || '').length > 28 ? '…' : ''}"`, section: s };
    }
    return { label: 'Make a move', section: null };
  }, [activeKey, prompts, tot, complete]);

  return (
    <div ref={containerRef} style={{ padding: '0 14px 130px' }}>
      {/* Hero — photo carousel */}
      <div style={{ position: 'relative', marginBottom: 12 }}>
        <PhotoCarousel profile={profile}/>
        <button onClick={() => saved || canSaveMore ? onSave(profile.id) : onPaywall('save-cap')} style={{
          position: 'absolute', top: 18, right: 14,
          height: 36, padding: '0 14px 0 12px', borderRadius: 999,
          background: saved ? HC_COLORS.ink : 'rgba(255,255,255,0.82)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: saved ? 'none' : `1px solid rgba(255,255,255,0.4)`,
          display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', zIndex: 4,
          fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 500,
          color: saved ? HC_COLORS.accent : HC_COLORS.ink,
          boxShadow: saved ? '0 4px 14px rgba(26,23,20,0.22)' : '0 2px 8px rgba(26,23,20,0.08)',
          transition: 'all 200ms cubic-bezier(0.4,0,0.2,1)',
          letterSpacing: -0.1,
        }}>
          {saved ? HCIcons.bookmarkF(HC_COLORS.accent, 14) : HCIcons.bookmark(HC_COLORS.ink, 14)}
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      {prompts[0] && (
        <Focusable focusKey={`p0`} label={prompts[0].q || 'this prompt'} section={prompts[0]}>
          <PromptCard section={prompts[0]}/>
        </Focusable>
      )}

      <Focusable focusKey="mutuals" label="your overlap" section={{ kind: 'mutuals' }}>
        <MutualsCard mutuals={profile.mutuals} profileName={profile.name} isActive={activeKey === 'mutuals'}/>
      </Focusable>

      {tot && (
        <Focusable focusKey="tot" label="this or that" section={tot}>
          <ThisOrThat profile={profile} section={tot}
            myAnswers={answers} setMyAnswers={setAnswers}
            matches={matches}/>
        </Focusable>
      )}

      <Focusable focusKey="culture" label="what he's into" section={{ kind: 'culture' }}>
        <CultureCard culture={profile.culture}/>
      </Focusable>

      {prompts[1] && (
        <Focusable focusKey="p1" label={prompts[1].q || 'this prompt'} section={prompts[1]}>
          <PromptCard section={prompts[1]}/>
        </Focusable>
      )}

      {prompts[2] && (
        <Focusable focusKey="p2" label={prompts[2].q || 'this prompt'} section={prompts[2]}>
          <PromptCard section={prompts[2]}/>
        </Focusable>
      )}

      <Focusable focusKey="spots" label="their neighborhood" section={{ kind: 'spots' }}>
        <SpotsCard spots={profile.spots} idealDate={profile.idealDate} name={profile.name}/>
      </Focusable>

      {/* Match banner */}
      {complete && (
        <div style={{
          ...HC_GLASS,
          borderRadius: 22, padding: '14px 16px', marginBottom: 12,
          display: 'flex', alignItems: 'center', gap: 12,
          background: matchPct >= 75 ? 'rgba(255,248,209,0.95)' : HC_GLASS.background,
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 999,
            background: matchPct >= 75 ? HC_COLORS.ink : HC_COLORS.amber,
            color: matchPct >= 75 ? HC_COLORS.accent : HC_COLORS.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 700,
            flexShrink: 0,
          }}>
            {matchPct < 25 ? '✨' : `${matchPct}%`}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 17, fontWeight: 600, color: HC_COLORS.ink, letterSpacing: -0.2 }}>
              {matchPct >= 75 ? `You two line up.` : matchPct >= 50 ? `Close-ish.` : `Opposites attract?`}
            </div>
            <div style={{ fontSize: 12.5, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 2 }}>
              {matchPct >= 75
                ? `Lead with a match. ${profile.name}'ll notice.`
                : matchPct >= 50
                ? `Could still work — worth a nudge?`
                : `Different tastes, possible great chemistry.`}
            </div>
          </div>
        </div>
      )}

      {/* Primary actions — sticky inside the scroller; bottom padding on the
          content above leaves room so nothing hides behind. */}
      <div style={{
        position: 'sticky', bottom: 10, zIndex: 20,
        marginTop: 14, marginLeft: -4, marginRight: -4,
        padding: '10px 4px 0',
        background: 'linear-gradient(180deg, rgba(251,248,242,0) 0%, rgba(251,248,242,0.85) 40%, rgba(251,248,242,0.98) 100%)',
      }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'stretch' }}>
        <button onClick={() => onPass(profile.id)} data-hero title="Pass" style={{
          width: 56, height: 56, borderRadius: 999,
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(18px) saturate(140%)',
          WebkitBackdropFilter: 'blur(18px) saturate(140%)',
          border: `1px solid ${HC_COLORS.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          flexShrink: 0,
          boxShadow: '0 1px 2px rgba(26,23,20,0.04)',
        }}>{HCIcons.x(HC_COLORS.ink, 22)}</button>

        <button
          onClick={() => onMoveCompose(
            profile, false,
            ctaContext.section ? { label: ctaContext.label, section: ctaContext.section } : null,
            { answers, pairs, matches }
          )}
          data-hero
          style={{
            flex: 1, height: 56, borderRadius: 999,
            background: `linear-gradient(135deg, #FFDE88 0%, #FFC83D 50%, #F0A830 100%)`,
            border: 'none',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            fontFamily: 'Inter, -apple-system, system-ui',
            fontSize: 15, fontWeight: 600,
            color: HC_COLORS.ink, cursor: 'pointer',
            letterSpacing: -0.2,
            // Same illuminated yellow system as the focus halo on profile sections
            boxShadow: `0 0 0 1.5px rgba(255,200,61,0.5), 0 0 0 6px rgba(255,200,61,0.10), 0 16px 36px -10px rgba(217,148,0,0.45), inset 0 1px 0 rgba(255,255,255,0.5)`,
            position: 'relative', overflow: 'hidden',
          }}>
          {/* warm inner highlight — the golden halo carried into the button */}
          <div aria-hidden style={{
            position: 'absolute', inset: 0,
            background: `radial-gradient(120% 80% at 20% 20%, rgba(255,255,255,0.55), transparent 55%)`,
            pointerEvents: 'none',
          }}/>
          <span style={{
            position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 10,
            minWidth: 0, maxWidth: '100%',
          }}>
            {HCIcons.heartF(HC_COLORS.ink, 16)}
            <span style={{
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              transition: 'opacity 220ms ease',
            }}>
              {ctaContext.label}
            </span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ marginLeft: 2, opacity: 0.7, flexShrink: 0 }}>
              <path d="M6 3l5 5-5 5" stroke={HC_COLORS.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </button>
      </div>
      </div>
    </div>
  );
}

function DiscoverScreen({ app, onPaywall, onMoveCompose, setRoute }) {
  const { currentProfile, viewedInDeck, canRemix, remix, tier, pass, toggleSave, visibleProfiles } = app;
  const [peekId, setPeekId] = useStateD(null);
  const shown = peekId ? visibleProfiles.find(p => p.id === peekId) : currentProfile;
  return (
    <div style={{ paddingBottom: 24 }}>
      {/* Header — greeting + tier + avatar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '44px 16px 2px', gap: 10 }}>
        <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: -0.6, fontFamily: '"Fraunces", Georgia, serif', fontOpticalSizing: 'auto', fontVariationSettings: '"opsz" 32, "SOFT" 0, "wght" 500', color: HC_COLORS.ink, lineHeight: 1.1, whiteSpace: 'nowrap' }}>
          Hi, Jessica.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <HCTierPill tier={tier} />
          <button onClick={() => setRoute('profile')} style={{
            width: 32, height: 32, borderRadius: 999, background: '#fff',
            border: `1px solid ${HC_COLORS.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>{HCIcons.user(HC_COLORS.ink, 16)}</button>
        </div>
      </div>

      <div style={{ padding: '2px 16px 8px' }}>
        <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', lineHeight: 1.4 }}>
          Today's 5. Hand-picked. Remix once if none click — then it's a wrap until tomorrow, or you can upgrade.
        </div>
      </div>

      <DeckCounter profiles={visibleProfiles} viewed={viewedInDeck} canRemix={canRemix} onRemix={remix} onPaywall={onPaywall} currentId={shown?.id} onPeek={setPeekId}/>

      {shown ? (
        <ProfileCard profile={shown} app={app}
          onPass={(id) => { setPeekId(null); pass(id); }} onSave={toggleSave}
          onMoveCompose={onMoveCompose} onPaywall={onPaywall}/>
      ) : (
        <DeckEmpty app={app} onPaywall={onPaywall} onRemix={remix}/>
      )}
    </div>
  );
}

// Seed of local Plans — real NYC-flavored events for her neighborhood.
const PLANS_TONIGHT = [
  {
    id: 'pl1', emoji: '🍷', title: 'Natural wine night',
    venue: 'June · Cobble Hill', time: 'Tonight · 7:30pm',
    going: 14, cap: 20, tag: 'Low-key',
    bg: '#F3E9D6',
  },
  {
    id: 'pl2', emoji: '🎤', title: 'Trivia at The Owl',
    venue: 'The Owl Farm · Park Slope', time: 'Tonight · 8:00pm',
    going: 22, cap: 30, tag: 'Group',
    bg: '#EEE3F1',
  },
  {
    id: 'pl3', emoji: '🏃', title: 'Prospect Park run club',
    venue: 'Grand Army entrance', time: 'Tomorrow · 7:00am',
    going: 31, cap: 40, tag: 'Active',
    bg: '#E4ECE4',
  },
  {
    id: 'pl4', emoji: '📖', title: 'Silent book club',
    venue: 'Books Are Magic · Cobble Hill', time: 'Thu · 7:00pm',
    going: 9, cap: 18, tag: 'Quiet',
    bg: '#F1E7DE',
  },
];

function PlanCard({ plan, rsvp, onRSVP }) {
  const full = plan.going >= plan.cap;
  return (
    <div style={{
      display: 'flex', gap: 12, padding: 12, borderRadius: 18,
      background: plan.bg, alignItems: 'center',
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 14, background: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 24, flexShrink: 0,
      }}>{plan.emoji}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 16, fontWeight: 600, color: HC_COLORS.ink, lineHeight: 1.2 }}>
          {plan.title}
        </div>
        <div style={{ fontSize: 11, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {plan.time} · {plan.venue}
        </div>
        <div style={{ fontSize: 10, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 3, fontWeight: 600, letterSpacing: 0.3, textTransform: 'uppercase' }}>
          {plan.going}/{plan.cap} going · {plan.tag}
        </div>
      </div>
      <button onClick={() => onRSVP(plan.id)} disabled={full} style={{
        padding: '8px 14px', borderRadius: 999, border: 'none',
        background: rsvp ? HC_COLORS.ink : full ? '#E9E3D6' : HC_COLORS.accent,
        color: rsvp ? HC_COLORS.accent : HC_COLORS.ink,
        fontFamily: 'Inter, -apple-system, system-ui', fontSize: 12, fontWeight: 700,
        cursor: full ? 'default' : 'pointer', flexShrink: 0,
        opacity: full ? 0.6 : 1,
      }}>{rsvp ? '✓ Going' : full ? 'Full' : 'RSVP'}</button>
    </div>
  );
}

function DeckEmpty({ app, onPaywall, onRemix }) {
  const { canRemix, tier, limits, remixesUsed } = app;
  const [rsvps, setRsvps] = useStateD(new Set());
  const toggleRSVP = id => {
    setRsvps(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };
  return (
    <div style={{ padding: '20px 16px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Compact "done" card */}
      <div style={{ background: HC_COLORS.card, borderRadius: 22, padding: '20px 18px', border: `1px solid ${HC_COLORS.line}`, textAlign: 'center' }}>
        <HCHex size={40} fill={HC_COLORS.amber}><div style={{ fontSize: 16 }}>✿</div></HCHex>
        <div style={{ marginTop: 10, fontFamily: '"Fraunces", Georgia, serif', fontSize: 20, fontWeight: 600, color: HC_COLORS.ink }}>
          That's your 5 for today
        </div>
        <div style={{ marginTop: 4, fontSize: 13, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', lineHeight: 1.5 }}>
          {canRemix ? `You've got ${limits.remixesPerDay - remixesUsed} remix left.` : tier === 'free' ? 'Fresh 5 tomorrow at 9am.' : 'Fresh 5 tomorrow at 9am.'}
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'center' }}>
          {canRemix && <button onClick={onRemix} style={{ padding: '9px 16px', borderRadius: 999, background: HC_COLORS.accent, border: 'none', fontFamily: 'Inter, -apple-system, system-ui', fontWeight: 700, fontSize: 13, color: HC_COLORS.ink, cursor: 'pointer' }}>Remix deck</button>}
          {tier !== 'premium_plus' && tier !== 'super_premium' && <button onClick={onPaywall} style={{ padding: '9px 16px', borderRadius: 999, background: '#fff', border: `1px solid ${HC_COLORS.line}`, fontFamily: 'Inter, -apple-system, system-ui', fontWeight: 600, fontSize: 13, color: HC_COLORS.ink, cursor: 'pointer' }}>See Premium</button>}
        </div>
      </div>

      {/* Plans — local events */}
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8, padding: '0 2px' }}>
          <div>
            <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 22, fontWeight: 600, color: HC_COLORS.ink, lineHeight: 1.1 }}>
              Make Plans for tonight
            </div>
            <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 2 }}>
              Real things happening near Cobble Hill.
            </div>
          </div>
          <button style={{ background: 'transparent', border: 'none', fontSize: 12, color: HC_COLORS.ink, fontWeight: 600, fontFamily: 'Inter, -apple-system, system-ui', cursor: 'pointer' }}>See all →</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {PLANS_TONIGHT.map(pl => <PlanCard key={pl.id} plan={pl} rsvp={rsvps.has(pl.id)} onRSVP={toggleRSVP}/>)}
        </div>
      </div>

      {/* BFF cross-sell */}
      <div style={{
        background: 'linear-gradient(135deg, #FFE8A3 0%, #FFC83D 100%)',
        borderRadius: 22, padding: 18, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', marginRight: -4 }}>
            {['F7D9B8','E8C4A0','D4A580'].map((c, i) => (
              <div key={i} style={{
                width: 36, height: 36, borderRadius: 999, background: `#${c}`,
                marginLeft: i === 0 ? 0 : -10,
                border: '2px solid #FFE8A3',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 700, color: HC_COLORS.ink,
              }}>{['M','J','L'][i]}</div>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 18, fontWeight: 600, color: HC_COLORS.ink, lineHeight: 1.15 }}>
              Discover friends on BFF
            </div>
            <div style={{ fontSize: 12, color: HC_COLORS.ink, opacity: 0.75, fontFamily: 'Inter, -apple-system, system-ui', marginTop: 2 }}>
              14 new people in Cobble Hill looking to make friends.
            </div>
          </div>
          <button style={{
            padding: '8px 14px', borderRadius: 999, background: HC_COLORS.ink, border: 'none',
            color: HC_COLORS.accent, fontFamily: 'Inter, -apple-system, system-ui', fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0,
          }}>Open BFF</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DiscoverScreen });
