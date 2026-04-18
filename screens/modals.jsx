// Paywall + Move compose modal + Profile (settings) screen

const { useState: useStateMod } = React;

function PaywallModal({ app, context, onClose }) {
  const { tier, setTier, limits, remixesUsed, priorityUsed } = app;

  const plans = [
    {
      key: 'premium', title: 'Premium',
      price: '$14.99 / mo', accent: HC_COLORS.amber, text: HC_COLORS.ink,
      bullets: [
        '2 remixes a day (up from 1)',
        'Save up to 10 people',
        '3 priority moves a day',
        'Same 48-hour save window',
      ],
      cta: tier === 'premium' ? 'Your plan' : tier === 'premium_plus' ? 'Downgrade' : 'Upgrade to Premium',
    },
    {
      key: 'premium_plus', title: 'Premium+',
      price: '$59.99 / mo', accent: HC_COLORS.ink, text: HC_COLORS.accent,
      bullets: [
        'Unlimited remixes of today\'s 5',
        'Save up to 20 people',
        'Unlimited priority moves',
        'Saves last a full week',
      ],
      cta: tier === 'premium_plus' ? 'Your plan' : tier === 'super_premium' ? 'Downgrade' : 'Upgrade to Premium+',
    },
    {
      key: 'super_premium', title: 'SuperPremium',
      price: '$129 / mo', accent: '#1A1714', text: '#FFC83D',
      bullets: [
        '🐝 BEE — your dating coach, not your ghostwriter',
        'Unlimited everything (8s, remixes, saves, priority)',
        'Weekly reflections on your taste & patterns',
        'A real human concierge for hard conversations',
      ],
      cta: tier === 'super_premium' ? 'Your plan' : 'Upgrade to SuperPremium',
    },
  ];

  const contextHead = {
    'remix-limit':    'Out of remixes.',
    'save-cap':       'We get it. You like to take your time.',
    'priority-limit': 'You\'ve used today\'s priority.',
    'nav':            'Whoa, speedster.',
  }[context] || 'More moves to be made! Upgrade.';

  const contextMsg = {
    'remix-limit':    'A paid plan gets you more shuffles of your 5.',
    'save-cap':       'Save them for later — but you only get 5 at a time. To keep the community intentional, upgrade to Premium for more.',
    'priority-limit': 'Premium unlocks 3 priority moves a day. Premium+ is unlimited.',
    'nav':            'You move fast. Daily limits are here to drive real dates, not endless swiping. Want more shuffles? Upgrade below.',
  }[context] || 'Choose a plan that fits how you date.';

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={sheetStyle} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '22px 22px 6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 28, fontWeight: 600, letterSpacing: -0.6 }}>
              {contextHead}
            </div>
            <button onClick={onClose} style={closeBtnStyle}>{HCIcons.x(HC_COLORS.ink, 16)}</button>
          </div>
          <div style={{ fontSize: 14, color: HC_COLORS.ink2, marginTop: 6, fontFamily: 'Inter, -apple-system, system-ui', lineHeight: 1.5 }}>
            {contextMsg}
          </div>
        </div>

        <div style={{ padding: '14px 16px 8px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {plans.map(pl => {
            const isPlus = pl.key === 'premium_plus';
            const isSuper = pl.key === 'super_premium';
            const btnBg = isSuper ? '#FFC83D' : isPlus ? HC_COLORS.accent : HC_COLORS.ink;
            const btnFg = isSuper ? HC_COLORS.ink : isPlus ? HC_COLORS.ink : HC_COLORS.accent;
            return (
            <div key={pl.key} style={{
              borderRadius: 22, padding: '16px 18px',
              background: pl.accent, color: pl.text,
              position: 'relative',
              border: isSuper ? `1.5px solid ${HC_COLORS.accent}` : 'none',
            }}>
              {isSuper && (
                <div style={{
                  position: 'absolute', top: -10, right: 14,
                  padding: '3px 10px', borderRadius: 999,
                  background: HC_COLORS.accent, color: HC_COLORS.ink,
                  fontFamily: 'Inter, -apple-system, system-ui', fontSize: 10, fontWeight: 800, letterSpacing: 0.5,
                }}>TOP TIER</div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 22, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {(isPlus || isSuper) && HCIcons.sparkle(pl.text, 16)}
                  {pl.title}
                </div>
                <div style={{ fontSize: 13, opacity: 0.9, fontFamily: 'Inter, -apple-system, system-ui' }}>{pl.price}</div>
              </div>
              <ul style={{ margin: '10px 0 14px', padding: 0, listStyle: 'none' }}>
                {pl.bullets.map(b => (
                  <li key={b} style={{ fontSize: 13, lineHeight: 1.5, padding: '2px 0', display: 'flex', gap: 8, fontFamily: 'Inter, -apple-system, system-ui' }}>
                    <span style={{ opacity: 0.8 }}>✓</span>{b}
                  </li>
                ))}
              </ul>
              <button onClick={() => { setTier(pl.key); onClose(); }} disabled={tier === pl.key} style={{
                width: '100%', padding: '12px', borderRadius: 999, border: 'none',
                background: btnBg, color: btnFg,
                fontFamily: 'Inter, -apple-system, system-ui', fontWeight: 700, fontSize: 14,
                cursor: tier === pl.key ? 'default' : 'pointer', opacity: tier === pl.key ? 0.5 : 1,
              }}>{pl.cta}</button>
            </div>
          );})}
        </div>

        <div style={{ padding: '10px 22px 26px', textAlign: 'center', fontSize: 11, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui' }}>
          Cancel anytime. We'll still only show you 8 a day.
        </div>
      </div>
    </div>
  );
}

function MoveComposeModal({ app, profile, priority, section, game, onClose, onSent, onPaywall }) {
  const matchPct = game && Object.keys(game.answers || {}).length
    ? Math.round((game.matches / Object.keys(game.answers).length) * 100)
    : null;
  const suggestedOpener = matchPct != null
    ? (matchPct >= 75 ? `${game.matches}/${Object.keys(game.answers).length} on This-or-That. We're suspiciously aligned. `
      : matchPct >= 50 ? `We got ${game.matches} out of ${Object.keys(game.answers).length}. Close enough to debate the rest over a drink. `
      : `We matched on exactly ${game.matches}. Chaotic. I'm intrigued. `)
    : '';
  const [draft, setDraft] = useStateMod(suggestedOpener);
  const [usePriority, setUsePriority] = useStateMod(priority);

  if (!profile) return null;
  const { canPriority, priorityUsed, limits, tier } = app;

  // Build a contextual quote + prompt label from the section you're replying to.
  const quoteLabel =
    section?.kind === 'prompt'  ? section.q :
    section?.kind === 'longform'? section.title :
    section?.kind === 'list'    ? section.title :
    profile.prompt;
  const quoteBody =
    section?.kind === 'prompt'  ? `"${section.a}"` :
    section?.kind === 'longform'? section.body :
    section?.kind === 'list'    ? section.items.slice(0,2).join(' · ') :
    profile.answer;

  const doSend = () => {
    if (usePriority && !canPriority) {
      onPaywall('priority-limit');
      return;
    }
    app.like(profile.id, { priority: usePriority, message: draft });
    onSent();
  };

  const priorityLeft = tier === 'free' || tier === 'premium'
    ? Math.max(0, limits.priorityPerDay - priorityUsed)
    : null;

  return (
    <div style={glassOverlayStyle} onClick={onClose}>
      <div style={glassSheetStyle} onClick={e => e.stopPropagation()}>
        {/* Grabber */}
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 8 }}>
          <div style={{ width: 36, height: 5, borderRadius: 999, background: 'rgba(26,23,20,0.18)' }}/>
        </div>

        {/* Compact header — small avatar + "Reply to {name}" */}
        <div style={{ padding: '14px 20px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
          <HCAvatar profile={profile} size="sm" style={{ borderRadius: 999, width: 28, height: 28 }}/>
          <div style={{ flex: 1, minWidth: 0, fontFamily: '"Fraunces", Georgia, serif', fontSize: 19, fontWeight: 600, color: HC_COLORS.ink, letterSpacing: -0.3 }}>
            Reply to {profile.name}
          </div>
        </div>

        {/* Context: game-match pill OR quoted prompt — compact, single block */}
        {matchPct != null ? (
          <div style={{ padding: '12px 20px 0' }}>
            <div style={{
              padding: '10px 14px', borderRadius: 14,
              background: matchPct >= 75 ? HC_COLORS.accent : 'rgba(240,181,71,0.18)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{ fontSize: 16, fontFamily: '"Fraunces", Georgia, serif', fontWeight: 700, color: HC_COLORS.ink }}>
                {matchPct}%
              </div>
              <div style={{ fontSize: 12, color: HC_COLORS.ink, fontFamily: 'Inter, -apple-system, system-ui', lineHeight: 1.35, flex: 1 }}>
                You lined up on <strong>{game.matches}/{Object.keys(game.answers).length}</strong>.
              </div>
            </div>
          </div>
        ) : (
          <div style={{ padding: '12px 20px 0' }}>
            <div style={{
              padding: '10px 14px', borderRadius: 14,
              background: 'rgba(255,255,255,0.5)',
              borderLeft: `3px solid ${HC_COLORS.accent}`,
            }}>
              <div style={{ fontSize: 10, letterSpacing: 0.5, textTransform: 'uppercase', color: HC_COLORS.ink2, fontWeight: 700, fontFamily: 'Inter, -apple-system, system-ui' }}>
                {quoteLabel}
              </div>
              <div style={{ marginTop: 2, fontSize: 13, lineHeight: 1.4, color: HC_COLORS.ink, fontFamily: '"Fraunces", Georgia, serif',
                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {quoteBody}
              </div>
            </div>
          </div>
        )}

        {/* Borderless writing area — feels like iMessage */}
        <div style={{ padding: '14px 20px 0' }}>
          <textarea autoFocus value={draft} onChange={e => setDraft(e.target.value)} rows={3}
            placeholder="Write something specific…"
            style={{
              width: '100%', padding: '2px 0', borderRadius: 0,
              border: 'none', background: 'transparent',
              fontFamily: '"Fraunces", Georgia, serif', fontSize: 17, lineHeight: 1.4, color: HC_COLORS.ink,
              resize: 'none', outline: 'none', boxSizing: 'border-box',
            }}/>
        </div>

        {/* Priority — a single switch row. Tap to toggle. */}
        <div style={{ padding: '10px 20px 0' }}>
          <button
            onClick={() => canPriority ? setUsePriority(!usePriority) : onPaywall('priority-limit')}
            style={{
              width: '100%', padding: '12px 14px', borderRadius: 16,
              background: usePriority ? 'rgba(109,40,217,0.08)' : 'rgba(255,255,255,0.5)',
              border: `1px solid ${usePriority ? 'rgba(109,40,217,0.25)' : 'rgba(26,23,20,0.08)'}`,
              display: 'flex', alignItems: 'center', gap: 12,
              cursor: 'pointer',
              transition: 'all 220ms cubic-bezier(0.4,0,0.2,1)',
              textAlign: 'left',
            }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: usePriority ? HC_COLORS.priority : 'rgba(26,23,20,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 220ms',
              boxShadow: usePriority ? `0 4px 12px ${HC_COLORS.priorityGlow}` : 'none',
            }}>
              {HCIcons.bolt(usePriority ? '#fff' : HC_COLORS.ink2, 16)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'Inter, -apple-system, system-ui', fontSize: 14, fontWeight: 600, color: HC_COLORS.ink }}>
                Send as Priority
              </div>
              <div style={{ fontFamily: 'Inter, -apple-system, system-ui', fontSize: 11, color: HC_COLORS.ink2, marginTop: 1 }}>
                {usePriority
                  ? `Pinned to the top of their Moves${priorityLeft != null ? ` · ${priorityLeft} left today` : ''}`
                  : priorityLeft === 0 && tier !== 'premium_plus' && tier !== 'super_premium'
                    ? 'None left today — upgrade to send'
                    : 'Jumps the queue, stands out'}
              </div>
            </div>
            {/* iOS-style toggle */}
            <div style={{
              width: 44, height: 26, borderRadius: 999,
              background: usePriority ? HC_COLORS.priority : 'rgba(26,23,20,0.15)',
              position: 'relative', flexShrink: 0,
              transition: 'background 220ms',
            }}>
              <div style={{
                position: 'absolute', top: 2, left: usePriority ? 20 : 2,
                width: 22, height: 22, borderRadius: 999,
                background: '#fff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
                transition: 'left 220ms cubic-bezier(0.4,0,0.2,1)',
              }}/>
            </div>
          </button>
        </div>

        {/* Single action — full-width send. No Cancel button; tap backdrop to dismiss. */}
        <div style={{ padding: '16px 20px 26px' }}>
          <button onClick={doSend} disabled={!draft.trim()} style={{
            width: '100%', padding: '15px', borderRadius: 999,
            background: !draft.trim()
              ? 'rgba(26,23,20,0.08)'
              : usePriority ? HC_COLORS.priority : HC_COLORS.ink,
            color: !draft.trim()
              ? HC_COLORS.ink2
              : usePriority ? '#fff' : HC_COLORS.accent,
            border: 'none',
            fontFamily: 'Inter, -apple-system, system-ui', fontSize: 15, fontWeight: 700,
            cursor: draft.trim() ? 'pointer' : 'default',
            display: 'inline-flex', gap: 8, alignItems: 'center', justifyContent: 'center',
            boxShadow: !draft.trim() ? 'none' : usePriority ? `0 6px 20px ${HC_COLORS.priorityGlow}` : '0 4px 16px rgba(26,23,20,0.18)',
            transition: 'all 220ms',
            letterSpacing: -0.1,
          }}>
            {usePriority ? HCIcons.bolt(draft.trim() ? '#fff' : HC_COLORS.ink2, 16) : HCIcons.send(draft.trim() ? HC_COLORS.accent : HC_COLORS.ink2, 16)}
            Send{usePriority ? ' priority' : ''}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProfileScreen({ app, setRoute, onPaywall }) {
  const { tier, setTier, limits, remixesUsed, priorityUsed, saved, resetDay } = app;
  const Row = ({ label, value, hint }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderBottom: `1px solid ${HC_COLORS.line}` }}>
      <div>
        <div style={{ fontSize: 13, fontFamily: 'Inter, -apple-system, system-ui', color: HC_COLORS.ink }}>{label}</div>
        {hint && <div style={{ fontSize: 11, color: HC_COLORS.ink2, marginTop: 2, fontFamily: 'Inter, -apple-system, system-ui' }}>{hint}</div>}
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: HC_COLORS.ink, fontFamily: 'Inter, -apple-system, system-ui' }}>{value}</div>
    </div>
  );

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: '52px 16px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 30, fontWeight: 600, letterSpacing: -0.6 }}>You</div>
        <HCTierPill tier={tier} />
      </div>

      {/* You card */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ background: HC_COLORS.card, borderRadius: 20, padding: 16, border: `1px solid ${HC_COLORS.line}`, display: 'flex', gap: 14, alignItems: 'center' }}>
          <HCAvatar profile={{ id: 'me', name: 'You', hue: 50, align: 'center' }} size="md" style={{ borderRadius: 14 }}/>
          <div>
            <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 22, fontWeight: 600 }}>Alex M.</div>
            <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui' }}>Brooklyn · Looking for relationships</div>
          </div>
        </div>
      </div>

      {/* Today's budget */}
      <div style={{ padding: '16px 16px 0' }}>
        <SectionLabel>Today</SectionLabel>
        <div style={{ marginTop: 8, background: HC_COLORS.card, borderRadius: 18, border: `1px solid ${HC_COLORS.line}`, overflow: 'hidden' }}>
          <Row label="Remixes used" value={`${remixesUsed} / ${limits.remixesPerDay === Infinity ? '∞' : limits.remixesPerDay}`} />
          <Row label="Priority moves used" value={`${priorityUsed} / ${limits.priorityPerDay === Infinity ? '∞' : limits.priorityPerDay}`} />
          <Row label="Saved shelf" value={`${saved.length} / ${limits.saveCap === Infinity ? '∞' : limits.saveCap}`} hint={`Saves last ${limits.saveExpiryH >= 168 ? '1 week' : `${limits.saveExpiryH}h`}`} />
        </div>
      </div>

      {/* Plan */}
      <div style={{ padding: '16px 16px 0' }}>
        <SectionLabel>Plan</SectionLabel>
        <div style={{ marginTop: 8, background: HC_COLORS.card, borderRadius: 18, border: `1px solid ${HC_COLORS.line}`, padding: 14 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {['free','premium','premium_plus','super_premium'].map(t => (
              <button key={t} onClick={() => setTier(t)} style={{
                flex: 1, padding: '9px 3px', borderRadius: 12,
                background: tier === t ? HC_COLORS.ink : '#fff',
                color: tier === t ? HC_COLORS.accent : HC_COLORS.ink,
                border: tier === t ? 'none' : `1px solid ${HC_COLORS.line}`,
                fontFamily: 'Inter, -apple-system, system-ui', fontSize: 11, fontWeight: 600, cursor: 'pointer',
                letterSpacing: -0.2,
              }}>
                {t === 'free' ? 'Free' : t === 'premium' ? 'Premium' : t === 'premium_plus' ? 'Prem+' : 'Super'}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11, color: HC_COLORS.ink2, marginTop: 10, fontFamily: 'Inter, -apple-system, system-ui' }}>
            Demo switcher — toggle to preview each tier's limits.
          </div>
          <button onClick={onPaywall} style={{
            width: '100%', marginTop: 12, padding: '11px', borderRadius: 999,
            background: HC_COLORS.accent, border: 'none',
            fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 700, color: HC_COLORS.ink, cursor: 'pointer',
            display: 'inline-flex', gap: 6, alignItems: 'center', justifyContent: 'center',
          }}>
            {HCIcons.sparkle(HC_COLORS.ink, 14)} Compare plans
          </button>
        </div>
      </div>

      {/* Dev utilities */}
      <div style={{ padding: '16px 16px 0' }}>
        <SectionLabel>Demo helpers</SectionLabel>
        <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
          <button onClick={resetDay} style={{
            flex: 1, padding: '11px', borderRadius: 14, background: '#fff',
            border: `1px solid ${HC_COLORS.line}`, color: HC_COLORS.ink,
            fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>Reset today's deck</button>
        </div>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: 'absolute', inset: 0, zIndex: 100,
  background: 'rgba(26,23,20,0.35)',
  backdropFilter: 'blur(6px)',
  WebkitBackdropFilter: 'blur(6px)',
  display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
};
const sheetStyle = {
  background: HC_COLORS.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28,
  width: '100%', maxHeight: '92%', overflow: 'auto',
  animation: 'hcSlideUp 280ms cubic-bezier(0.2, 0.9, 0.3, 1)',
};
const glassOverlayStyle = {
  position: 'absolute', inset: 0, zIndex: 100,
  background: 'rgba(26,23,20,0.28)',
  backdropFilter: 'blur(28px) saturate(180%)',
  WebkitBackdropFilter: 'blur(28px) saturate(180%)',
  display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
};
const glassSheetStyle = {
  background: 'rgba(250,244,232,0.82)',
  backdropFilter: 'blur(40px) saturate(180%)',
  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
  borderTopLeftRadius: 32, borderTopRightRadius: 32,
  borderTop: '1px solid rgba(255,255,255,0.6)',
  width: '100%', maxWidth: 420, maxHeight: '92%', overflow: 'auto',
  boxShadow: '0 -20px 60px rgba(26,23,20,0.18)',
  animation: 'hcSlideUp 320ms cubic-bezier(0.2, 0.9, 0.3, 1)',
};
const closeBtnStyle = {
  width: 30, height: 30, borderRadius: 999, background: '#fff',
  border: `1px solid ${HC_COLORS.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer',
};

Object.assign(window, { PaywallModal, MoveComposeModal, ProfileScreen });
