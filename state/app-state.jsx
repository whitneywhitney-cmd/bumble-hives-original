// Global app state — tier, remixes, saves (with expiries), priority moves, conversations.
// Exposes useAppState(). Dates are mocked as minutes-since-mount for prototype realism.

const { useState, useEffect, useMemo, useRef, useCallback } = React;

const TIER_LIMITS = {
  free:         { remixesPerDay: 1, saveCap: 5,  saveExpiryH: 48,  priorityPerDay: 1 },
  premium:      { remixesPerDay: 2, saveCap: 10, saveExpiryH: 48,  priorityPerDay: 3 },
  premium_plus: { remixesPerDay: Infinity, saveCap: 20, saveExpiryH: 168, priorityPerDay: Infinity },
  super_premium:{ remixesPerDay: Infinity, saveCap: Infinity, saveExpiryH: Infinity, priorityPerDay: Infinity },
};
window.TIER_LIMITS = TIER_LIMITS;

// Seed a realistic inbox of "moves" (incoming likes)
const SEED_MOVES = [
  { id: 'm01', profileId: 'p09', message: 'Hey — your bookshelf in pic 3 is suspiciously curated. Recommend me one?', priority: false, sentMinAgo: 15 },
  { id: 'm02', profileId: 'p11', message: 'Your Sunday answer sold me. Where\'s the best market near Fort Greene?', priority: true,  sentMinAgo: 32 },
  { id: 'm03', profileId: 'p13', message: 'Film editor here — also a big fan of weird documentaries. Have you seen Stop Making Sense in theaters yet?', priority: false, sentMinAgo: 180 },
  { id: 'm04', profileId: 'p15', message: 'Octopus fact checked out. What\'s your next one?', priority: false, sentMinAgo: 720 },
];

const SEED_CHATS = [
  { id: 'c01', profileId: 'p06', messages: [
      { from: 'them', text: 'I owe you a croissant now.', min: 120 },
      { from: 'you',  text: 'I will accept payment in pastry.', min: 118 },
      { from: 'them', text: 'Sunday morning? I\'ll be at the bakery by 8.', min: 90 },
  ]},
];

function useAppState() {
  const [tier, setTier] = useState('free'); // 'free' | 'premium' | 'premium_plus'
  const [deck, setDeck] = useState('A');    // current visible deck of 8
  const [remixesUsed, setRemixesUsed] = useState(0);
  const [priorityUsed, setPriorityUsed] = useState(0);

  const [passed, setPassed]   = useState(new Set());   // profile ids user dismissed (within current cycle)
  const [liked, setLiked]     = useState(new Set());   // profile ids user sent a move to
  const [priorityIds, setPriorityIds] = useState(new Set()); // which liked profiles got priority move

  const [saved, setSaved] = useState([]);   // [{profileId, addedAtMin, expiresAtMin}]
  const [nowMin, setNowMin] = useState(0);  // virtual clock, minutes since mount

  const [moves, setMoves] = useState(SEED_MOVES);       // incoming (your "moves" inbox)
  const [chats, setChats] = useState(SEED_CHATS);

  // virtual clock — 1 real second = 1 virtual minute (so 48h = 48min real). Plenty for demo.
  // Actually: too fast. Use: 1 real second = 15 virtual minutes. 48h = 192 sec. Good enough.
  useEffect(() => {
    const id = setInterval(() => setNowMin(m => m + 15), 1000);
    return () => clearInterval(id);
  }, []);

  const limits = TIER_LIMITS[tier];

  // Visible deck of 5 (scarcity)
  const visibleDeckIds = useMemo(() => {
    if (deck === 'A') return window.DECK_A;
    if (deck === 'B') return window.DECK_B;
    return window.DECK_C;
  }, [deck]);
  const visibleProfiles = useMemo(() => visibleDeckIds.map(id => window.PROFILES_BY_ID[id]), [visibleDeckIds]);

  // Current card (next un-acted profile in visible deck)
  const currentProfile = useMemo(() => {
    return visibleProfiles.find(p => !passed.has(p.id) && !liked.has(p.id)) || null;
  }, [visibleProfiles, passed, liked]);

  const remainingInDeck = useMemo(() => visibleProfiles.filter(p => !passed.has(p.id) && !liked.has(p.id)).length, [visibleProfiles, passed, liked]);
  const viewedInDeck = 5 - remainingInDeck;

  // Auto-expire saved
  useEffect(() => {
    setSaved(s => s.filter(x => x.expiresAtMin > nowMin));
  }, [nowMin]);

  const canRemix = remixesUsed < limits.remixesPerDay;
  const canPriority = priorityUsed < limits.priorityPerDay;
  const canSaveMore = saved.length < limits.saveCap;

  const isSaved = (id) => saved.some(s => s.profileId === id);

  // ───── actions ─────
  const pass = (id) => setPassed(s => new Set(s).add(id));

  const like = (id, { priority = false, message = '' } = {}) => {
    setLiked(s => new Set(s).add(id));
    if (priority) {
      setPriorityIds(s => new Set(s).add(id));
      setPriorityUsed(u => u + 1);
    }
    // Simulate that the move appears in the *other* person's moves (we don't model this).
    // Response simulation: if priority, they "reply" faster (not modeled; design story).
  };

  const toggleSave = (id) => {
    setSaved(prev => {
      const existing = prev.find(s => s.profileId === id);
      if (existing) return prev.filter(s => s.profileId !== id);
      if (prev.length >= limits.saveCap) return prev; // blocked — UI should paywall
      return [...prev, { profileId: id, addedAtMin: nowMin, expiresAtMin: nowMin + limits.saveExpiryH * 60 }];
    });
  };

  const remix = () => {
    if (!canRemix) return false;
    setDeck(d => d === 'A' ? 'B' : d === 'B' ? 'C' : 'A');
    setPassed(new Set());
    setLiked(new Set());
    setRemixesUsed(u => u + 1);
    return true;
  };

  const upgrade = (toTier) => {
    setTier(toTier);
    // Allow 1 extra remix when upgrading mid-day is the "value" of upgrading; don't reset used count though —
    // the new limit simply exceeds old used count.
  };

  // Respond to an incoming move (accept -> opens chat)
  const acceptMove = (moveId) => {
    const mv = moves.find(m => m.id === moveId);
    if (!mv) return null;
    setMoves(ms => ms.filter(m => m.id !== moveId));
    const newChat = {
      id: 'c_' + moveId,
      profileId: mv.profileId,
      messages: [{ from: 'them', text: mv.message, min: nowMin - mv.sentMinAgo }],
    };
    setChats(cs => [newChat, ...cs]);
    return newChat.id;
  };
  const dismissMove = (moveId) => setMoves(ms => ms.filter(m => m.id !== moveId));

  const sendChatMessage = (chatId, text) => {
    setChats(cs => cs.map(c => c.id === chatId
      ? { ...c, messages: [...c.messages, { from: 'you', text, min: nowMin }] }
      : c));
  };

  return {
    tier, setTier: upgrade,
    limits,
    deck,
    remixesUsed, canRemix,
    priorityUsed, canPriority,
    saved, isSaved, canSaveMore,
    moves, chats,
    visibleProfiles, currentProfile, remainingInDeck, viewedInDeck,
    nowMin,
    passed, liked, priorityIds,
    // actions
    pass, like, toggleSave, remix, acceptMove, dismissMove, sendChatMessage,
    // dev
    resetDay: () => { setRemixesUsed(0); setPriorityUsed(0); setPassed(new Set()); setLiked(new Set()); setDeck('A'); setPriorityIds(new Set()); },
  };
}

window.useAppState = useAppState;
