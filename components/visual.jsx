// Shared visual primitives — placeholder avatars, honey-gradient motif, icons.
// No branded marks. Logo is a custom hex monogram.

// ── Design system (Claude-style minimalism, yellow accent) ───────────────────
// White/near-white surfaces, a single ink color, one accent (yellow),
// glass = translucent white + backdrop blur + 1px hairline.
// No more tinted pastel cards. Quiet and confident.
const HC_COLORS = {
  bg:       '#FAFAF7',     // off-white, barely warm
  surface:  '#FFFFFF',
  card:     '#FFFFFF',
  ink:      '#1A1714',
  ink2:     '#6B6762',     // secondary text
  ink3:     '#A3A09A',     // tertiary / meta
  line:     'rgba(26,23,20,0.08)',
  lineSoft: 'rgba(26,23,20,0.05)',
  accent:   '#FFC83D',     // yellow (signal only)
  accentDk: '#C89200',     // yellow-ink (readable yellow text on light)
  amber:    '#FFF3D1',     // subtle yellow wash
  // Priority — same yellow family, darker
  priority:     '#D99400',
  priorityDk:   '#9E6D00',
  priorityBg:   '#FFF8E1',
  priorityGlow: 'rgba(217,148,0,0.28)',
  // legacy (do not use for new work)
  berry:    '#C13E63', sage: '#3E8E7E', sky: '#6B8EC4',
};

// Glass — canonical recipe for every card-like surface.
const HC_GLASS = {
  background: 'rgba(255,255,255,0.72)',
  backdropFilter: 'blur(20px) saturate(140%)',
  WebkitBackdropFilter: 'blur(20px) saturate(140%)',
  border: '1px solid rgba(26,23,20,0.06)',
  boxShadow: '0 1px 2px rgba(26,23,20,0.03), 0 8px 24px rgba(26,23,20,0.03)',
};
// Stronger glass (for overlays on photos)
const HC_GLASS_DARK = {
  background: 'rgba(26,23,20,0.45)',
  backdropFilter: 'blur(24px) saturate(160%)',
  WebkitBackdropFilter: 'blur(24px) saturate(160%)',
  border: '1px solid rgba(255,255,255,0.12)',
};

window.HC_COLORS = HC_COLORS;
window.HC_GLASS = HC_GLASS;
window.HC_GLASS_DARK = HC_GLASS_DARK;

// Logo — custom hexagon monogram "H" (hive-style)
function HCLogo({ size = 26, color = HC_COLORS.ink }) {
  const w = size * (26/28);
  return (
    <svg width={w} height={size} viewBox="0 0 26 28" style={{ display: 'block' }}>
      <path d="M13 1l10.39 6v14L13 27 2.61 21V7L13 1z" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M9 9v10M17 9v10M9 14h8" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

// Hex badge — used in many places (counter, premium mark)
function HCHex({ size = 20, fill = HC_COLORS.accent, stroke = 'none', children }) {
  return (
    <div style={{ position: 'relative', width: size * (26/28), height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size * (26/28)} height={size} viewBox="0 0 26 28" style={{ position: 'absolute', inset: 0 }}>
        <path d="M13 1l10.39 6v14L13 27 2.61 21V7L13 1z" fill={fill} stroke={stroke} strokeWidth="1.3"/>
      </svg>
      <div style={{ position: 'relative', zIndex: 1, lineHeight: 1 }}>{children}</div>
    </div>
  );
}

// Placeholder avatar — portrait with initials, gradient by hue, subtle silhouette.
function HCAvatar({ profile, size = 'card', style = {} }) {
  if (!profile) return null;
  const { name, hue, align = 'center' } = profile;
  const dims = size === 'card' ? { width: '100%', aspectRatio: '3/4' }
              : size === 'sm' ? { width: 44, height: 44 }
              : size === 'md' ? { width: 64, height: 64 }
              : size === 'xs' ? { width: 32, height: 32 }
              : { width: '100%', aspectRatio: '1/1' };
  const initials = name.split(' ').map(s => s[0]).join('').slice(0,2);
  const c1 = `oklch(0.88 0.09 ${hue})`;
  const c2 = `oklch(0.72 0.12 ${(hue + 40) % 360})`;
  const c3 = `oklch(0.58 0.11 ${(hue + 80) % 360})`;
  const objectAlign = align === 'left' ? '22%' : align === 'right' ? '78%' : '50%';
  return (
    <div style={{
      ...dims,
      position: 'relative',
      borderRadius: size === 'card' ? 20 : 999,
      overflow: 'hidden',
      background: `linear-gradient(155deg, ${c1} 0%, ${c2} 55%, ${c3} 100%)`,
      ...style,
    }}>
      {profile.photo && (
        <img src={profile.photo} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => { e.target.style.display = 'none'; }}/>
      )}
      {/* soft silhouette shape */}
      <svg viewBox="0 0 200 260" preserveAspectRatio={`xMidYMid slice`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id={`glo-${profile.id}`} cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
          </radialGradient>
        </defs>
        <rect width="200" height="260" fill={`url(#glo-${profile.id})`}/>
        {/* shoulders */}
        <ellipse cx={objectAlign === '22%' ? 70 : objectAlign === '78%' ? 130 : 100} cy="220" rx="95" ry="70" fill="rgba(255,255,255,0.18)"/>
        {/* head */}
        <circle cx={objectAlign === '22%' ? 70 : objectAlign === '78%' ? 130 : 100} cy="115" r="42" fill="rgba(255,255,255,0.28)"/>
      </svg>
      {/* bottom vignette */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.28) 100%)' }}/>
      {/* initials */}
      {size !== 'card' && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'rgba(255,255,255,0.9)', fontWeight: 600, fontSize: size === 'sm' ? 15 : size === 'xs' ? 12 : 20, letterSpacing: 0.3, fontFamily: 'Inter, -apple-system, system-ui' }}>
          {initials}
        </div>
      )}
    </div>
  );
}

// Icons — minimal custom set (no brand marks)
const HCIcons = {
  heart:   (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M12 20s-7-4.35-7-10a4 4 0 017-2.65A4 4 0 0119 10c0 5.65-7 10-7 10z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  heartF:  (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 20s-7-4.35-7-10a4 4 0 017-2.65A4 4 0 0119 10c0 5.65-7 10-7 10z"/></svg>,
  x:       (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg>,
  send:    (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M3 12l18-9-6 18-3-7-9-2z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" fill={c} fillOpacity="0.15"/></svg>,
  bookmark:(c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M6 4h12v17l-6-4-6 4V4z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  bookmarkF:(c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M6 4h12v17l-6-4-6 4V4z"/></svg>,
  chat:    (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M4 6.5A2.5 2.5 0 016.5 4h11A2.5 2.5 0 0120 6.5v8A2.5 2.5 0 0117.5 17H10l-4 3.5V17H6.5A2.5 2.5 0 014 14.5v-8z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  bolt:    (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>,
  shuffle: (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M17 4l4 3-4 3M17 14l4 3-4 3" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  arrow:   (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chev:    (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevL:   (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  clock:   (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8"/><path d="M12 7v5l3 2" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  plus:    (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg>,
  sparkle: (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2zM19 16l.9 2.6L22.5 19.5l-2.6.9L19 23l-.9-2.6L15.5 19.5l2.6-.9L19 16z"/></svg>,
  lock:    (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="5" y="10" width="14" height="10" rx="2" stroke={c} strokeWidth="1.8"/><path d="M8 10V7a4 4 0 018 0v3" stroke={c} strokeWidth="1.8"/></svg>,
  user:    (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke={c} strokeWidth="1.8"/><path d="M4 20c1.2-4 4.5-6 8-6s6.8 2 8 6" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  sliders: (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M4 12h6M14 12h6" stroke={c} strokeWidth="1.8" strokeLinecap="round"/><circle cx="16" cy="7" r="2.2" fill={c}/><circle cx="8" cy="17" r="2.2" fill={c}/><circle cx="12" cy="12" r="2.2" fill={c}/></svg>,
  mic:     (c = 'currentColor', s = 22) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="12" rx="3" stroke={c} strokeWidth="1.8"/><path d="M5 11a7 7 0 0014 0M12 18v3" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
};

// Tier pill — visual only
function HCTierPill({ tier }) {
  if (tier === 'free') return null;
  const isSuper = tier === 'super_premium';
  const isPlus = tier === 'premium_plus';
  const bg = isSuper ? '#1A1714' : isPlus ? HC_COLORS.ink : HC_COLORS.amber;
  const fg = isSuper ? '#FFC83D' : isPlus ? HC_COLORS.accent : HC_COLORS.ink;
  const label = isSuper ? 'SUPERPREMIUM' : isPlus ? 'PREMIUM+' : 'PREMIUM';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 8px', borderRadius: 999,
      fontSize: 11, fontWeight: 600, letterSpacing: 0.2,
      background: bg, color: fg,
      fontFamily: 'Inter, -apple-system, system-ui',
      border: isSuper ? `1px solid ${HC_COLORS.accent}` : 'none',
    }}>
      {HCIcons.sparkle('currentColor', 11)}
      {label}
    </span>
  );
}

Object.assign(window, { HCLogo, HCHex, HCAvatar, HCIcons, HCTierPill });
