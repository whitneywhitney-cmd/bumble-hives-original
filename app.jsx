// Main App shell — routing, tab bar, Tweaks wiring.

const { useState: useStateApp, useEffect: useEffectApp } = React;

function AppShell() {
  const app = window.useAppState();
  const [route, setRoute] = useStateApp('discover'); // discover | saved | moves | chat | profile
  const [activeChatId, setActiveChatId] = useStateApp(null);
  const [paywall, setPaywall] = useStateApp(null);   // null | context string
  const [compose, setCompose] = useStateApp(null);   // { profile, priority, section }

  const openPaywall = (ctx = 'nav') => setPaywall(ctx);
  const closePaywall = () => setPaywall(null);
  const openCompose = (profile, priority = false, section = null, game = null) => setCompose({ profile, priority, section, game });

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: HC_COLORS.bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflow: 'auto' }}>
        {route === 'discover' && (
          <DiscoverScreen app={app} onPaywall={openPaywall} onMoveCompose={openCompose} setRoute={setRoute} />
        )}
        {route === 'saved' && (
          <SavedScreen app={app} onPaywall={openPaywall} onMoveCompose={openCompose} />
        )}
        {route === 'moves' && (
          <MovesScreen app={app} setRoute={setRoute} setActiveChatId={setActiveChatId} />
        )}
        {route === 'connections' && (
          <ConnectionsScreen app={app} setRoute={setRoute} setActiveChatId={setActiveChatId} />
        )}
        {route === 'chat' && (
          <ChatScreen app={app} chatId={activeChatId} setRoute={setRoute} />
        )}
        {route === 'profile' && (
          <FeedStudioScreen app={app} onPaywall={openPaywall} />
        )}
      </div>

      {route !== 'chat' && <TabBar route={route} setRoute={setRoute} app={app} />}

      {paywall && (
        <PaywallModal app={app} context={paywall} onClose={closePaywall} />
      )}
      {compose && (
        <MoveComposeModal
          app={app}
          profile={compose.profile}
          priority={compose.priority}
          section={compose.section}
          game={compose.game}
          onClose={() => setCompose(null)}
          onSent={() => setCompose(null)}
          onPaywall={(ctx) => { setCompose(null); openPaywall(ctx); }}
        />
      )}
    </div>
  );
}

function TabBar({ route, setRoute, app }) {
  const tabs = [
    { key: 'discover', label: 'discover', icon: (c, s) => (
      <svg width={s} height={s} viewBox="0 0 26 28" fill="none"><path d="M13 1l10.39 6v14L13 27 2.61 21V7L13 1z" stroke={c} strokeWidth="1.9" strokeLinejoin="round"/></svg>
    ) },
    { key: 'saved',    label: 'saved',    icon: HCIcons.bookmark,
      badge: app.saved.length > 0 ? app.saved.length : null },
    { key: 'moves',    label: 'moves',    icon: HCIcons.chat,
      badge: app.moves.length > 0 ? app.moves.length : null,
      priorityBadge: app.moves.some?.(m => m.priority) },
    { key: 'connections', label: 'connections', icon: (c, s) => (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <circle cx="8" cy="9" r="3.2" stroke={c} strokeWidth="1.8"/>
        <circle cx="16" cy="9" r="3.2" stroke={c} strokeWidth="1.8"/>
        <path d="M3 20c0-3 2.3-5 5-5s5 2 5 5" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M11 20c0-3 2.3-5 5-5s5 2 5 5" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ), badge: app.chats?.length > 0 ? app.chats.length : null },
    { key: 'profile',  label: 'profile',  icon: HCIcons.user },
  ];
  const activeIdx = tabs.findIndex(t => t.key === route);
  return (
    <div style={{
      position: 'relative',
      padding: '10px 14px 26px',
      background: 'linear-gradient(to top, rgba(251,248,242,1) 30%, rgba(251,248,242,0.85) 80%, rgba(251,248,242,0))',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
    }}>
      <div style={{
        position: 'relative',
        display: 'flex',
        background: 'rgba(255,255,255,0.7)',
        border: `1px solid ${HC_COLORS.line}`,
        borderRadius: 999,
        padding: 5,
        height: 54,
        boxShadow: '0 8px 28px rgba(26,23,20,0.08), 0 1px 2px rgba(26,23,20,0.04)',
      }}>
        {/* Sliding active chip */}
        <div style={{
          position: 'absolute',
          top: 5, bottom: 5,
          left: `calc(5px + ${activeIdx} * ((100% - 10px) / ${tabs.length}))`,
          width: `calc((100% - 10px) / ${tabs.length})`,
          borderRadius: 999,
          background: HC_COLORS.ink,
          transition: 'left 380ms var(--ease-spring)',
          boxShadow: '0 4px 14px rgba(26,23,20,0.25)',
        }}/>
        {tabs.map((t, i) => {
          const active = route === t.key;
          return (
            <button key={t.key} onClick={() => setRoute(t.key)} style={{
              position: 'relative', flex: 1,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              background: 'transparent', border: 'none', cursor: 'pointer',
              padding: 0, height: '100%',
              color: active ? '#fff' : HC_COLORS.ink2,
              fontFamily: 'Inter, -apple-system, system-ui',
              fontSize: 11, fontWeight: 600, letterSpacing: -0.1,
            }}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {t.icon(active ? '#fff' : HC_COLORS.ink2, 20)}
                {t.badge && !active && (
                  <div style={{
                    position: 'absolute', top: -4, right: -7,
                    minWidth: 15, height: 15, padding: '0 4px', borderRadius: 999,
                    background: t.priorityBadge ? HC_COLORS.priority : HC_COLORS.ink,
                    color: '#fff',
                    fontSize: 9, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '1.5px solid rgba(251,248,242,0.95)',
                    animation: t.priorityBadge ? 'hcPulse 2.2s infinite' : 'none',
                  }}>{t.badge}</div>
                )}
              </div>
              {/* Icon-only: with 5 tabs the sliding chip + icon-color change is the state indicator */}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Tweaks panel — live palette edits (simple)
function TweakPanel({ tweaks, setTweaks, onClose }) {
  return (
    <div style={{
      position: 'fixed', right: 16, bottom: 16, zIndex: 200,
      width: 260, background: '#fff', borderRadius: 20,
      padding: 14, boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
      fontFamily: 'Inter, -apple-system, system-ui',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>Tweaks</div>
        <button onClick={onClose} style={{ width: 24, height: 24, borderRadius: 999, border: 'none', background: '#eee', cursor: 'pointer' }}>×</button>
      </div>
      <div style={{ marginTop: 12 }}>
        <Label>Accent</Label>
        <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
          {[
            { name: 'Sunshine', val: '#FFC83D' },
            { name: 'Rose',  val: '#E48BA0' },
            { name: 'Sage',  val: '#7FA98A' },
            { name: 'Ink',   val: '#1A1714' },
          ].map(c => (
            <button key={c.name} onClick={() => setTweaks({ ...tweaks, accent: c.val })} title={c.name} style={{
              width: 28, height: 28, borderRadius: 999, border: tweaks.accent === c.val ? `2px solid ${HC_COLORS.ink}` : '1px solid #ddd',
              background: c.val, cursor: 'pointer',
            }}/>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <Label>Card radius</Label>
        <input type="range" min="8" max="32" step="2" value={tweaks.cardRadius}
          onChange={e => setTweaks({ ...tweaks, cardRadius: +e.target.value })}
          style={{ width: '100%', accentColor: HC_COLORS.accent }}/>
      </div>
      <div style={{ marginTop: 10, fontSize: 11, color: '#888' }}>
        Pro tip: use the <b>You</b> tab to switch Free / Premium / Premium+ and see limits change live.
      </div>
    </div>
  );
}
function Label({ children }) { return <div style={{ fontSize: 11, fontWeight: 600, color: '#888', letterSpacing: 0.3, textTransform: 'uppercase' }}>{children}</div>; }

// Root
function Root() {
  const tweakDefaults = /*EDITMODE-BEGIN*/{
    "accent":     "#FFC83D",
    "cardRadius": 24
  }/*EDITMODE-END*/;
  const [tweaks, setTweaksState] = useStateApp(tweakDefaults);
  const [editMode, setEditMode] = useStateApp(false);

  // edit-mode postMessage plumbing
  useEffectApp(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__activate_edit_mode') setEditMode(true);
      if (e.data?.type === '__deactivate_edit_mode') setEditMode(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const setTweaks = (v) => {
    setTweaksState(v);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: v }, '*');
    // live-apply
    HC_COLORS.accent = v.accent;
    document.documentElement.style.setProperty('--hc-accent', v.accent);
    document.documentElement.style.setProperty('--hc-card-radius', v.cardRadius + 'px');
  };

  useEffectApp(() => {
    HC_COLORS.accent = tweaks.accent;
    document.documentElement.style.setProperty('--hc-accent', tweaks.accent);
    document.documentElement.style.setProperty('--hc-card-radius', tweaks.cardRadius + 'px');
  }, [tweaks]);

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#EBE5D6', overflow: 'hidden' }}>
      <DeviceFit>
        <IOSDevice width={402} height={874}>
          <AppShell />
        </IOSDevice>
      </DeviceFit>
      {editMode && <TweakPanel tweaks={tweaks} setTweaks={setTweaks} onClose={() => setEditMode(false)} />}
    </div>
  );
}

// Scale the iPhone down to fit whatever viewport the user has.
function DeviceFit({ children }) {
  const [scale, setScale] = useStateApp(1);
  useEffectApp(() => {
    const fit = () => {
      const pad = 24;
      const sx = (window.innerWidth  - pad * 2) / 402;
      const sy = (window.innerHeight - pad * 2) / 874;
      setScale(Math.min(1, sx, sy));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}>
      {children}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Root />);
