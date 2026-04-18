// Saved screen — capped list, expiring timers, and a visible cap bar.

function fmtCountdown(mins) {
  if (mins <= 0) return 'Expired';
  const h = Math.floor(mins / 60);
  const m = Math.floor(mins % 60);
  if (h >= 24) return `${Math.floor(h / 24)}d ${h % 24}h left`;
  if (h > 0)   return `${h}h ${m}m left`;
  return `${m}m left`;
}

function SavedScreen({ app, onPaywall, onMoveCompose }) {
  const { saved, limits, nowMin, toggleSave, tier } = app;
  const cap = limits.saveCap;
  const expH = limits.saveExpiryH;

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Header */}
      <div style={{ padding: '52px 16px 4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 30, fontWeight: 500, fontOpticalSizing: 'auto', fontVariationSettings: '"opsz" 40, "SOFT" 0, "wght" 500', letterSpacing: -0.6, color: HC_COLORS.ink }}>
            Saved
          </div>
          <HCTierPill tier={tier} />
        </div>
        <div style={{ fontSize: 13, color: HC_COLORS.ink2, marginTop: 2, fontFamily: 'Inter, -apple-system, system-ui' }}>
          {cap === Infinity ? 'Saves last' : `Up to ${cap} at a time · saves last`} {expH >= 168 ? '1 week' : `${expH}h`}
        </div>
      </div>

      {/* Cap bar */}
      <div style={{ padding: '14px 16px 6px' }}>
        <div style={{
          background: HC_COLORS.card, borderRadius: 18, padding: '14px 16px',
          border: `1px solid ${HC_COLORS.line}`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', letterSpacing: 0.3 }}>
            <span>SHELF USAGE</span>
            <span>{saved.length} / {cap === Infinity ? '∞' : cap}</span>
          </div>
          <div style={{ display: 'flex', gap: 4, marginTop: 10 }}>
            {Array.from({ length: cap === Infinity ? 20 : cap }).map((_, i) => (
              <div key={i} style={{
                flex: 1, height: 6, borderRadius: 3,
                background: i < saved.length ? HC_COLORS.accent : '#EEE7D3',
              }} />
            ))}
          </div>
          {saved.length >= cap && tier !== 'premium_plus' && tier !== 'super_premium' && (
            <button onClick={onPaywall} style={{
              marginTop: 12, width: '100%', padding: '10px 12px', borderRadius: 999,
              background: HC_COLORS.ink, color: HC_COLORS.accent, border: 'none',
              fontFamily: 'Inter, -apple-system, system-ui', fontSize: 13, fontWeight: 600, cursor: 'pointer',
              display: 'inline-flex', gap: 6, alignItems: 'center', justifyContent: 'center',
            }}>
              {HCIcons.sparkle(HC_COLORS.accent, 14)} Shelf full — upgrade for more
            </button>
          )}
        </div>
      </div>

      {/* Saved items */}
      <div style={{ padding: '6px 16px' }}>
        {saved.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: HC_COLORS.ink2 }}>
            <HCHex size={48} fill={HC_COLORS.amber}><div style={{ fontSize: 20 }}>⌂</div></HCHex>
            <div style={{ marginTop: 12, fontFamily: '"Fraunces", Georgia, serif', fontSize: 22, color: HC_COLORS.ink }}>
              Nothing on the shelf
            </div>
            <div style={{ marginTop: 4, fontSize: 13, fontFamily: 'Inter, -apple-system, system-ui' }}>
              Save someone from today's deck to come back later. They'll be here {expH >= 168 ? 'for a week' : `for ${expH} hours`}.
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
            {saved.map(s => {
              const p = window.PROFILES_BY_ID[s.profileId];
              const remaining = s.expiresAtMin - nowMin;
              const pct = Math.max(0, Math.min(1, remaining / (expH * 60)));
              const urgent = remaining < 60 * 12; // <12h
              return (
                <div key={s.profileId} style={{
                  background: HC_COLORS.card, borderRadius: 20, padding: 12,
                  border: `1px solid ${HC_COLORS.line}`,
                  display: 'flex', gap: 12, alignItems: 'center',
                }}>
                  <HCAvatar profile={p} size="md" style={{ flexShrink: 0, borderRadius: 14 }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                      <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 19, fontWeight: 600, color: HC_COLORS.ink }}>{p.name}</div>
                      <div style={{ fontSize: 14, color: HC_COLORS.ink2 }}>{p.age}</div>
                    </div>
                    <div style={{ fontSize: 12, color: HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.work}
                    </div>
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ flex: 1, height: 4, borderRadius: 2, background: '#EEE7D3', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct * 100}%`, background: urgent ? HC_COLORS.berry : HC_COLORS.accent, transition: 'width 400ms' }}/>
                      </div>
                      <div style={{ fontSize: 11, color: urgent ? HC_COLORS.berry : HC_COLORS.ink2, fontFamily: 'Inter, -apple-system, system-ui', fontWeight: 600, minWidth: 68, textAlign: 'right' }}>
                        {fmtCountdown(remaining)}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <button onClick={() => onMoveCompose(p, false)} style={{
                      padding: '7px 12px', fontSize: 12, fontWeight: 600, color: HC_COLORS.ink,
                      borderRadius: 999, background: HC_COLORS.accent, border: 'none', cursor: 'pointer',
                      fontFamily: 'Inter, -apple-system, system-ui',
                    }}>Move</button>
                    <button onClick={() => toggleSave(p.id)} style={{
                      padding: '7px 10px', fontSize: 11, fontWeight: 500, color: HC_COLORS.ink2,
                      borderRadius: 999, background: 'transparent', border: `1px solid ${HC_COLORS.line}`, cursor: 'pointer',
                      fontFamily: 'Inter, -apple-system, system-ui',
                    }}>Remove</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { SavedScreen });
