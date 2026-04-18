// Moves inbox + chat view. "Moves" = incoming likes-with-messages.
// Priority moves are pinned at the top.

const { useState: useStateMv, useEffect: useEffectMv, useRef: useRefMv } = React;

function fmtAgo(min) {
  if (min < 1) return 'just now';
  if (min < 60) return `${Math.floor(min)}m`;
  if (min < 24*60) return `${Math.floor(min/60)}h`;
  return `${Math.floor(min/(24*60))}d`;
}

function MovesScreen({ app, setRoute, setActiveChatId }) {
  const { moves, chats, nowMin, acceptMove, dismissMove, tier } = app;
  const sorted = [...moves].sort((a, b) => (b.priority ? 1 : 0) - (a.priority ? 1 : 0));

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: '52px 16px 4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 30, fontWeight: 500, fontOpticalSizing: 'auto', fontVariationSettings: '"opsz" 40, "SOFT" 0, "wght" 500', letterSpacing: -0.6, color: HC_COLORS.ink }}>Moves</div>
          <HCTierPill tier={tier} />
        </div>
        <div style={{ fontSize: 13, color: HC_COLORS.ink2, marginTop: 2, fontFamily: 'Inter, -apple-system, system-ui' }}>
          People who made a move on you. Priority moves float to the top.
        </div>
      </div>

      {/* Incoming section */}
      <div style={{ padding: '16px 16px 6px' }}>
        <SectionLabel>Incoming · {moves.length}</SectionLabel>
        {moves.length === 0 ? (
          <div style={{ padding: '20px 16px', color: HC_COLORS.ink2, fontSize: 13, fontFamily: 'Inter, -apple-system, system-ui' }}>
            Quiet for now. Check back after you've sent a few moves.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {sorted.map(mv => {
              const p = window.PROFILES_BY_ID[mv.profileId];
              return (
                <div key={mv.id} style={{
                  background: HC_COLORS.card, borderRadius: 20, padding: 14,
                  border: `1px solid ${HC_COLORS.line}`,
                  position: 'relative', overflow: 'hidden',
                }}>
                  {mv.priority && (
                    <div style={{
                      position: 'absolute', top: 0, left: 0, right: 0,
                      padding: '5px 12px',
                      background: `linear-gradient(90deg, ${HC_COLORS.priority} 0%, #9A8BFF 100%)`,
                      color: '#fff',
                      fontSize: 11, fontWeight: 700, letterSpacing: 0.5,
                      display: 'flex', alignItems: 'center', gap: 6,
                      fontFamily: 'Inter, -apple-system, system-ui',
                      boxShadow: `0 2px 8px ${HC_COLORS.priorityGlow}`,
                    }}>
                      {HCIcons.bolt('#fff', 12)}PRIORITY MOVE
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', paddingTop: mv.priority ? 20 : 0 }}>
                    <HCAvatar profile={p} size="md" style={{ borderRadius: 14, flexShrink: 0 }}/>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                          <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 19, fontWeight: 600 }}>{p.name}</div>
                          <div style={{ fontSize: 13, color: HC_COLORS.ink2 }}>{p.age} · {p.city.split(',')[0]}</div>
                        </div>
                        <div style={{ fontSize: 11, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui' }}>{fmtAgo(mv.sentMinAgo)}</div>
                      </div>
                      <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.45, color: HC_COLORS.ink, fontFamily: 'Inter, -apple-system, system-ui' }}>
                        "{mv.message}"
                      </div>
                      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                        <button onClick={() => {
                          const cid = acceptMove(mv.id);
                          if (cid) { setActiveChatId(cid); setRoute('chat'); }
                        }} style={{
                          flex: 1, padding: '9px 12px', borderRadius: 999,
                          background: HC_COLORS.accent, color: HC_COLORS.ink, border: 'none',
                          fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                        }}>Reply</button>
                        <button onClick={() => dismissMove(mv.id)} style={{
                          padding: '9px 14px', borderRadius: 999, background: 'transparent',
                          border: `1px solid ${HC_COLORS.line}`, color: HC_COLORS.ink2,
                          fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                        }}>Pass</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Chats moved to the Connections tab */}
    </div>
  );
}

function ConnectionsScreen({ app, setRoute, setActiveChatId }) {
  const { chats, nowMin, tier } = app;
  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: '52px 16px 4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 30, fontWeight: 500, fontOpticalSizing: 'auto', fontVariationSettings: '"opsz" 48, "SOFT" 50', letterSpacing: -0.6, color: HC_COLORS.ink }}>Connections</div>
          <HCTierPill tier={tier} />
        </div>
        <div style={{ fontSize: 13, color: HC_COLORS.ink2, marginTop: 2, fontFamily: 'Inter, -apple-system, system-ui' }}>
          Ongoing conversations with people you've matched with.
        </div>
      </div>

      <div style={{ padding: '16px 16px 6px' }}>
        <SectionLabel>Active · {chats.length}</SectionLabel>
        {chats.length === 0 ? (
          <div style={{ marginTop: 10, padding: '22px 16px', color: HC_COLORS.ink2, fontSize: 13, fontFamily: 'Inter, -apple-system, system-ui', background: HC_COLORS.card, borderRadius: 18, border: `1px solid ${HC_COLORS.line}`, textAlign: 'center', lineHeight: 1.5 }}>
            No connections yet. Accept a move in <b style={{ color: HC_COLORS.ink }}>moves</b> to start a conversation.
          </div>
        ) : (
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 2, background: HC_COLORS.card, borderRadius: 18, border: `1px solid ${HC_COLORS.line}`, overflow: 'hidden' }}>
            {chats.map((c, i) => {
              const p = window.PROFILES_BY_ID[c.profileId];
              const last = c.messages[c.messages.length - 1];
              return (
                <button key={c.id} onClick={() => { setActiveChatId(c.id); setRoute('chat'); }} style={{
                  display: 'flex', gap: 12, alignItems: 'center',
                  padding: '14px 14px', background: 'transparent', border: 'none',
                  borderTop: i === 0 ? 'none' : `1px solid ${HC_COLORS.line}`,
                  cursor: 'pointer', textAlign: 'left',
                }}>
                  <HCAvatar profile={p} size="md" style={{ borderRadius: 14 }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 17, fontWeight: 600, fontOpticalSizing: 'auto', fontVariationSettings: '"opsz" 24' }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: HC_COLORS.ink2 }}>{fmtAgo(nowMin - last.min)}</div>
                    </div>
                    <div style={{ fontSize: 13, color: HC_COLORS.ink2, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: 'Inter, -apple-system, system-ui' }}>
                      {last.from === 'you' ? 'You: ' : ''}{last.text}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 700, letterSpacing: 0.6,
      textTransform: 'uppercase', color: HC_COLORS.ink2,
      fontFamily: 'Inter, -apple-system, system-ui',
    }}>{children}</div>
  );
}

function ChatScreen({ app, chatId, setRoute }) {
  const chat = app.chats.find(c => c.id === chatId);
  const [draft, setDraft] = useStateMv('');
  const bottomRef = useRefMv(null);
  useEffectMv(() => { bottomRef.current?.scrollTo(0, 999999); }, [chat?.messages.length]);
  if (!chat) {
    setRoute('moves');
    return null;
  }
  const p = window.PROFILES_BY_ID[chat.profileId];

  const send = () => {
    if (!draft.trim()) return;
    app.sendChatMessage(chat.id, draft.trim());
    setDraft('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', borderBottom: `1px solid ${HC_COLORS.line}`,
        background: HC_COLORS.bg,
      }}>
        <button onClick={() => setRoute('moves')} style={{
          width: 36, height: 36, borderRadius: 999, background: '#fff',
          border: `1px solid ${HC_COLORS.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
        }}>{HCIcons.chevL(HC_COLORS.ink, 18)}</button>
        <HCAvatar profile={p} size="sm" style={{ borderRadius: 12 }}/>
        <div>
          <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 18, fontWeight: 600 }}>{p.name}</div>
          <div style={{ fontSize: 11, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui' }}>{p.work}</div>
        </div>
      </div>
      {/* Msgs */}
      <div ref={bottomRef} style={{ flex: 1, overflow: 'auto', padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {chat.messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.from === 'you' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '78%', padding: '9px 13px', borderRadius: 18,
              background: m.from === 'you' ? HC_COLORS.accent : '#fff',
              color: HC_COLORS.ink, fontSize: 14, lineHeight: 1.4,
              fontFamily: 'Inter, -apple-system, system-ui',
              border: m.from === 'you' ? 'none' : `1px solid ${HC_COLORS.line}`,
              borderBottomRightRadius: m.from === 'you' ? 6 : 18,
              borderBottomLeftRadius: m.from === 'them' ? 6 : 18,
            }}>{m.text}</div>
          </div>
        ))}
      </div>
      {/* Compose */}
      <div style={{ padding: '10px 12px 16px', display: 'flex', gap: 8, alignItems: 'center', borderTop: `1px solid ${HC_COLORS.line}` }}>
        <input value={draft} onChange={e => setDraft(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Write back…"
          style={{
            flex: 1, padding: '11px 14px', borderRadius: 999,
            border: `1px solid ${HC_COLORS.line}`, background: '#fff',
            fontFamily: 'Inter, -apple-system, system-ui', fontSize: 14,
            outline: 'none',
          }}/>
        <button onClick={send} style={{
          width: 42, height: 42, borderRadius: 999, background: HC_COLORS.accent, border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>{HCIcons.arrow(HC_COLORS.ink, 18)}</button>
      </div>
    </div>
  );
}

Object.assign(window, { MovesScreen, ConnectionsScreen, ChatScreen });
