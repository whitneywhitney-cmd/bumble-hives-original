// Profiles — all men (viewer is a woman). Short, playful, witty. Arthur Brooks-inspired but light.
// Every profile has a "This or That" game and a few punchy prompts.

const PORTRAITS = {
  p01: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&q=80',
  p02: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=800&q=80',
  p03: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=800&q=80',
  p04: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800&q=80',
  p05: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=800&q=80',
  p06: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&q=80',
  p07: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=800&q=80',
  p08: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  p09: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&q=80',
  p10: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
  p11: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
  p12: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=800&q=80',
  p13: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80',
  p14: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&q=80',
  p15: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=800&q=80',
  p16: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80',
};

const PHOTOS = {
  p01: [PORTRAITS.p01, PORTRAITS.p01, PORTRAITS.p01, PORTRAITS.p01, PORTRAITS.p01, PORTRAITS.p01],
  p02: [PORTRAITS.p02, PORTRAITS.p02, PORTRAITS.p02, PORTRAITS.p02, PORTRAITS.p02, PORTRAITS.p02],
  p03: [PORTRAITS.p03, PORTRAITS.p03, PORTRAITS.p03, PORTRAITS.p03, PORTRAITS.p03, PORTRAITS.p03],
  p04: [PORTRAITS.p04, PORTRAITS.p04, PORTRAITS.p04, PORTRAITS.p04, PORTRAITS.p04, PORTRAITS.p04],
  p05: [PORTRAITS.p05, PORTRAITS.p05, PORTRAITS.p05, PORTRAITS.p05, PORTRAITS.p05, PORTRAITS.p05],
  p06: [PORTRAITS.p06, PORTRAITS.p06, PORTRAITS.p06, PORTRAITS.p06, PORTRAITS.p06, PORTRAITS.p06],
  p07: [PORTRAITS.p07, PORTRAITS.p07, PORTRAITS.p07, PORTRAITS.p07, PORTRAITS.p07, PORTRAITS.p07],
  p08: [PORTRAITS.p08, PORTRAITS.p08, PORTRAITS.p08, PORTRAITS.p08, PORTRAITS.p08, PORTRAITS.p08],
  p09: [PORTRAITS.p09, PORTRAITS.p09, PORTRAITS.p09, PORTRAITS.p09, PORTRAITS.p09, PORTRAITS.p09],
  p10: [PORTRAITS.p10, PORTRAITS.p10, PORTRAITS.p10, PORTRAITS.p10, PORTRAITS.p10, PORTRAITS.p10],
  p11: [PORTRAITS.p11, PORTRAITS.p11, PORTRAITS.p11, PORTRAITS.p11, PORTRAITS.p11, PORTRAITS.p11],
  p12: [PORTRAITS.p12, PORTRAITS.p12, PORTRAITS.p12, PORTRAITS.p12, PORTRAITS.p12, PORTRAITS.p12],
  p13: [PORTRAITS.p13, PORTRAITS.p13, PORTRAITS.p13, PORTRAITS.p13, PORTRAITS.p13, PORTRAITS.p13],
  p14: [PORTRAITS.p14, PORTRAITS.p14, PORTRAITS.p14, PORTRAITS.p14, PORTRAITS.p14, PORTRAITS.p14],
  p15: [PORTRAITS.p15, PORTRAITS.p15, PORTRAITS.p15, PORTRAITS.p15, PORTRAITS.p15, PORTRAITS.p15],
  p16: [PORTRAITS.p16, PORTRAITS.p16, PORTRAITS.p16, PORTRAITS.p16, PORTRAITS.p16, PORTRAITS.p16],
};

const CULTURE = {
  p01: { watching: 'Severance, S2', reading: 'The Overstory — Richard Powers', podcast: 'Song Exploder', music: 'Phoebe Bridgers' },
  p02: { watching: 'The Bear', reading: 'Salt, Fat, Acid, Heat — Samin Nosrat', podcast: 'The Sporkful', music: 'Paolo Nutini' },
  p03: { watching: 'Slow Horses', reading: 'A Little Life — Hanya Yanagihara', podcast: 'The Ezra Klein Show', music: 'Big Thief' },
  p04: { watching: 'Poker Face', reading: 'Tomorrow, and Tomorrow, and Tomorrow', podcast: '99% Invisible', music: 'Tame Impala' },
  p05: { watching: 'Shogun', reading: 'The Idiot — Elif Batuman', podcast: 'Throughline', music: 'Lianne La Havas' },
  p06: { watching: 'Industry', reading: 'The Nix — Nathan Hill', podcast: 'The Daily', music: 'Bon Iver' },
  p07: { watching: 'Fleishman Is In Trouble', reading: 'Stoner — John Williams', podcast: 'This American Life', music: 'Sharon Van Etten' },
  p08: { watching: 'Beef', reading: 'Trust — Hernan Diaz', podcast: 'Reply All (in mourning)', music: 'Arctic Monkeys' },
  p09: { watching: 'Atlanta, rewatching', reading: 'Just Kids — Patti Smith', podcast: 'The Moth', music: 'SZA' },
  p10: { watching: 'True Detective: Night Country', reading: 'Pachinko — Min Jin Lee', podcast: 'Radiolab', music: 'Mitski' },
  p11: { watching: 'Succession, again', reading: 'Demon Copperhead — Kingsolver', podcast: 'Acquired', music: 'Sufjan Stevens' },
  p12: { watching: 'Reservation Dogs', reading: 'Piranesi — Susanna Clarke', podcast: 'Hidden Brain', music: 'Khruangbin' },
  p13: { watching: 'The Curse', reading: 'Crying in H Mart — Michelle Zauner', podcast: 'Conan O\'Brien Needs a Friend', music: 'Japanese Breakfast' },
  p14: { watching: 'Ripley', reading: 'The Covenant of Water', podcast: 'Radio Ambulante', music: 'Hozier' },
  p15: { watching: 'Mr. & Mrs. Smith', reading: 'Station Eleven', podcast: 'Smartless', music: 'Leon Bridges' },
  p16: { watching: 'The Diplomat', reading: 'A Gentleman in Moscow', podcast: 'Revisionist History', music: 'Fleet Foxes' },
};

const SPOTS = {
  p01: [{ q: 'Friday night go-to', a: 'Sunken Harbor Club, downstairs booth.' }, { q: 'My go-to brunch', a: 'Miriam, sitting at the counter.' }, { q: 'Favorite cocktail', a: 'Old Fashioned, orange peel, no cherry.' }],
  p02: [{ q: 'My go-to dinner', a: 'Lilia — the sheep\'s milk dumplings.' }, { q: 'Friday night go-to', a: 'Leon\'s in Clinton Hill, always a spritz.' }, { q: 'Favorite brunch', a: 'Buvette on Grove. Always the ham omelet.' }],
  p03: [{ q: 'Dinner with the guys', a: 'Peter Luger — porterhouse, rare.' }, { q: 'Friday night go-to', a: 'Bemelmans. Always.' }, { q: 'Favorite coffee', a: 'Partners, hot cap, outside.' }],
  p04: [{ q: 'Brunch is', a: 'Golda, the shakshuka, no line magic.' }, { q: 'Friday after work', a: 'Temple Bar — negronis.' }, { q: 'Favorite cocktail', a: 'Paloma, extra lime, salt rim.' }],
  p05: [{ q: 'Friday night go-to', a: 'Cafe Mogador, the Moroccan platter.' }, { q: 'Go-to brunch', a: 'Dimes Deli, outside when it\'s nice.' }, { q: 'Favorite bookshop', a: 'Three Lives. It\'s holy.' }],
  p06: [{ q: 'Dinner spot', a: 'Laser Wolf. The salatim.' }, { q: 'Friday go-to', a: 'The Long Island Bar, booth in back.' }, { q: 'Favorite cocktail', a: 'Martini, 50/50, twist.' }],
  p07: [{ q: 'Go-to brunch', a: 'Sweet Chick on Grand. Chicken and waffles.' }, { q: 'Dinner with the crew', a: 'Estela. The ricotta dumplings.' }, { q: 'Friday night spot', a: 'Attaboy. Dealer\'s choice.' }],
  p08: [{ q: 'Friday go-to', a: 'Jimmy\'s No. 43. Burger, no fries.' }, { q: 'Brunch is', a: 'Cafe Luxembourg. Uptown energy.' }, { q: 'Favorite cocktail', a: 'Mezcal neat, grapefruit chaser.' }],
  p09: [{ q: 'Dinner spot', a: 'Emily, Clinton Hill. The Colony pizza.' }, { q: 'Go-to coffee', a: 'Sey. Outside. People watching.' }, { q: 'Friday night', a: 'Rosemary\'s Greenpoint rooftop.' }],
  p10: [{ q: 'Go-to brunch', a: 'Buttermilk Channel, always the pecan waffle.' }, { q: 'Friday go-to', a: 'Hart\'s in Bed-Stuy.' }, { q: 'Favorite cocktail', a: 'Gin Gimlet, extra cold.' }],
  p11: [{ q: 'Dinner spot', a: 'Bar Pisellino, sidewalk table.' }, { q: 'Favorite coffee', a: 'Cafe Integral, Mexican Latte.' }, { q: 'Friday night', a: 'The Odeon. Always The Odeon.' }],
  p12: [{ q: 'Brunch is', a: 'Cervo\'s, Dungeness crab rice.' }, { q: 'Dinner with friends', a: 'Claud — the tagliatelle.' }, { q: 'Favorite cocktail', a: 'Vesper. Shaken not stirred, yes.' }],
  p13: [{ q: 'Go-to spot', a: 'Four Horsemen. Always.' }, { q: 'Friday night', a: 'Diamond Reef. Jerk wings, lychee.' }, { q: 'Brunch', a: 'Sunday In Brooklyn, oatmeal pancakes.' }],
  p14: [{ q: 'Dinner spot', a: 'Via Carota. Insalata verde, Svizzerina.' }, { q: 'Favorite coffee', a: 'Devocion. Library room.' }, { q: 'Friday go-to', a: 'The Commodore in Williamsburg.' }],
  p15: [{ q: 'Brunch is', a: 'Cafe Mogador LES. The eggs.' }, { q: 'Friday night', a: 'Double Chicken Please. Waldorf cocktail.' }, { q: 'Favorite cocktail', a: 'Espresso martini, yes, still.' }],
  p16: [{ q: 'Dinner spot', a: 'King — the salt cod fritters.' }, { q: 'Friday go-to', a: 'Maison Premiere — oysters, sazerac.' }, { q: 'Favorite brunch', a: 'Jack\'s Wife Freda. The green shakshuka.' }],
};

// Mutuals — people, shared concerts, shared places (Whitney: tap-to-reveal who).
const MUTUALS = {
  p01: {
    friends: 3, shows: 4, spots: 2,
    people: [
      { name: 'Nora K.',  initials: 'NK', context: 'College + his coworker', hue: 25 },
      { name: 'Jamie R.', initials: 'JR', context: 'Your climbing gym',      hue: 55 },
      { name: 'Will S.',  initials: 'WS', context: 'Mutual ex-roommate',     hue: 180 },
    ],
    showList: [
      { name: 'Big Thief at Kings Theatre', when: 'Mar 2024' },
      { name: 'Phoebe Bridgers at MSG',     when: 'Oct 2023' },
      { name: 'Caroline Polachek',          when: 'Aug 2023' },
      { name: 'Jon Batiste, Summerstage',   when: 'Jul 2023' },
    ],
    spotList: [
      { name: 'Four & Twenty Blackbirds', neigh: 'Gowanus' },
      { name: 'Rule of Thirds',           neigh: 'Williamsburg' },
    ],
  },
  p02: {
    friends: 1, shows: 2, spots: 3,
    people: [{ name: 'Sofia M.', initials: 'SM', context: 'Her chef friend', hue: 30 }],
    showList: [
      { name: 'Sufjan Stevens at BAM', when: 'Feb 2024' },
      { name: 'Japanese Breakfast',    when: 'Sep 2023' },
    ],
    spotList: [
      { name: 'Radio Bakery',    neigh: 'Greenpoint' },
      { name: 'Lilia',           neigh: 'Williamsburg' },
      { name: 'Partners Coffee', neigh: 'Williamsburg' },
    ],
  },
  p03: {
    friends: 5, shows: 3, spots: 1,
    people: [
      { name: 'Dev P.',  initials: 'DP', context: 'His studio',          hue: 210 },
      { name: 'Clara J.',initials: 'CJ', context: 'Your running club',   hue: 0 },
      { name: 'Mike T.', initials: 'MT', context: 'Mutual college friend',hue: 45 },
      { name: 'Anna L.', initials: 'AL', context: 'Both at her wedding', hue: 300 },
      { name: 'Ben F.',  initials: 'BF', context: 'His high school',     hue: 140 },
    ],
    showList: [
      { name: 'Jon Hopkins, Pioneer Works', when: 'Nov 2023' },
      { name: 'Nick Cave at Beacon',        when: 'Mar 2024' },
      { name: 'Floating Points',            when: 'Jun 2023' },
    ],
    spotList: [
      { name: 'Partners Coffee', neigh: 'Williamsburg' },
    ],
  },
  p04: {
    friends: 2, shows: 5, spots: 2,
    people: [
      { name: 'Lena V.',  initials: 'LV', context: 'Her gallery',         hue: 320 },
      { name: 'Oscar B.', initials: 'OB', context: 'Mutual brother',      hue: 60 },
    ],
    showList: [
      { name: 'Mitski at Radio City',    when: 'Feb 2024' },
      { name: 'Sharon Van Etten',        when: 'Nov 2023' },
      { name: 'Bon Iver, Forest Hills',  when: 'Aug 2023' },
      { name: 'Angel Olsen',             when: 'May 2023' },
      { name: 'Weyes Blood at Brooklyn', when: 'Feb 2023' },
    ],
    spotList: [
      { name: 'Metrograph',    neigh: 'LES' },
      { name: 'Court Street Grocers', neigh: 'Cobble Hill' },
    ],
  },
  p05: {
    friends: 0, shows: 4, spots: 3,
    people: [],
    showList: [
      { name: 'Orville Peck at BK Steel', when: 'Oct 2023' },
      { name: 'Kacey Musgraves',          when: 'Sep 2023' },
      { name: 'Maggie Rogers',            when: 'Jun 2023' },
      { name: 'Zach Bryan, Barclays',     when: 'Apr 2023' },
    ],
    spotList: [
      { name: 'Prospect Park loop',     neigh: 'Park Slope' },
      { name: 'Daughter',               neigh: 'Bed-Stuy' },
      { name: 'Smith Canteen',          neigh: 'Carroll Gardens' },
    ],
  },
  p06: {
    friends: 4, shows: 2, spots: 1,
    people: [
      { name: 'Jasper L.', initials: 'JL', context: 'His co-op',        hue: 130 },
      { name: 'Rita N.',   initials: 'RN', context: 'Your yoga studio', hue: 20 },
      { name: 'Omar T.',   initials: 'OT', context: 'Mutual book club', hue: 260 },
      { name: 'Eva K.',    initials: 'EK', context: 'Her neighbor',     hue: 100 },
    ],
    showList: [
      { name: 'Vampire Weekend, Forest', when: 'Sep 2023' },
      { name: 'MUNA at Brooklyn Steel',  when: 'Mar 2023' },
    ],
    spotList: [
      { name: 'Roberta\'s', neigh: 'Bushwick' },
    ],
  },
  p07: {
    friends: 2, shows: 6, spots: 2,
    people: [
      { name: 'Iris D.', initials: 'ID', context: 'Her gallery',    hue: 340 },
      { name: 'Max G.',  initials: 'MG', context: 'Mutual cousin',  hue: 80 },
    ],
    showList: [
      { name: 'Four Tet, Pier 17',      when: 'Jul 2023' },
      { name: 'Caribou at Forest Hills',when: 'Aug 2023' },
      { name: 'Aphex Twin, Knockdown',  when: 'Oct 2023' },
      { name: 'Arca at National Sawdust',when:'Feb 2024' },
      { name: 'Rosalía at MSG',         when: 'Apr 2023' },
      { name: 'Grimes at Brooklyn Mirage',when:'Sep 2023' },
    ],
    spotList: [
      { name: 'House of Yes',    neigh: 'Bushwick' },
      { name: 'Public Records',  neigh: 'Gowanus' },
    ],
  },
  p08: {
    friends: 1, shows: 3, spots: 2,
    people: [{ name: 'Vera S.', initials: 'VS', context: 'Her shop', hue: 160 }],
    showList: [
      { name: 'Brad Mehldau, Village Vgd', when: 'Mar 2024' },
      { name: 'Robert Glasper at Blue Note',when:'Jan 2024' },
      { name: 'Esperanza Spalding',        when: 'Oct 2023' },
    ],
    spotList: [
      { name: 'Smalls Jazz Club', neigh: 'West Village' },
      { name: 'Café Mogador',     neigh: 'East Village' },
    ],
  },
  p09: {
    friends: 3, shows: 4, spots: 3,
    people: [
      { name: 'Theo M.',  initials: 'TM', context: 'Mutual trainer',   hue: 15 },
      { name: 'Paige W.', initials: 'PW', context: 'His sister',       hue: 280 },
      { name: 'Cal J.',   initials: 'CJ', context: 'Both summer-camp', hue: 110 },
    ],
    showList: [
      { name: 'Noah Kahan, Forest Hills', when: 'Aug 2023' },
      { name: 'Hozier at Radio City',     when: 'Oct 2023' },
      { name: 'Lord Huron',               when: 'Jun 2023' },
      { name: 'Mt. Joy',                  when: 'Apr 2023' },
    ],
    spotList: [
      { name: 'Rockaway Beach Surf Club', neigh: 'Queens' },
      { name: 'Hometown BBQ',             neigh: 'Red Hook' },
      { name: 'Prospect Park',            neigh: 'Brooklyn' },
    ],
  },
  p10: {
    friends: 0, shows: 3, spots: 1,
    people: [],
    showList: [
      { name: 'Tyler, The Creator',  when: 'Nov 2023' },
      { name: 'Kali Uchis, Barclays',when: 'Sep 2023' },
      { name: 'Steve Lacy',          when: 'Jul 2023' },
    ],
    spotList: [{ name: 'Lovely Day', neigh: 'Nolita' }],
  },
  p11: {
    friends: 2, shows: 5, spots: 2,
    people: [
      { name: 'Rosa B.', initials: 'RB', context: 'Her lab',         hue: 230 },
      { name: 'Nate K.', initials: 'NK', context: 'Mutual PhD friend',hue: 170 },
    ],
    showList: [
      { name: 'Explosions in the Sky', when: 'Apr 2024' },
      { name: 'Godspeed You!',         when: 'Oct 2023' },
      { name: 'This Will Destroy You', when: 'May 2023' },
      { name: 'Mogwai at Kings',       when: 'Mar 2023' },
      { name: 'Sigur Rós',             when: 'Sep 2022' },
    ],
    spotList: [
      { name: 'Café Loup',    neigh: 'West Village' },
      { name: 'Bar Pisellino',neigh: 'West Village' },
    ],
  },
  p12: {
    friends: 4, shows: 2, spots: 3,
    people: [
      { name: 'Alex F.', initials: 'AF', context: 'His gym',          hue: 0 },
      { name: 'Kim S.',  initials: 'KS', context: 'Mutual trainer',   hue: 310 },
      { name: 'Tom B.',  initials: 'TB', context: 'College',          hue: 80 },
      { name: 'Liv P.',  initials: 'LP', context: 'Yoga studio',      hue: 200 },
    ],
    showList: [
      { name: 'ODESZA at Forest Hills', when: 'Sep 2023' },
      { name: 'Flume at Brooklyn',      when: 'Aug 2023' },
    ],
    spotList: [
      { name: 'Equinox Bryant Park', neigh: 'Midtown' },
      { name: 'Sweetgreen Soho',     neigh: 'Soho' },
      { name: 'Domino Park',         neigh: 'Williamsburg' },
    ],
  },
  p13: {
    friends: 1, shows: 4, spots: 2,
    people: [{ name: 'Ruth A.', initials: 'RA', context: 'Her design studio', hue: 40 }],
    showList: [
      { name: 'Thom Yorke solo',       when: 'Feb 2024' },
      { name: 'James Blake, Kings',    when: 'Oct 2023' },
      { name: 'Moses Sumney',          when: 'Aug 2023' },
      { name: 'FKA twigs',             when: 'Apr 2023' },
    ],
    spotList: [
      { name: 'MoMA PS1',  neigh: 'LIC' },
      { name: 'Bemelmans', neigh: 'UES' },
    ],
  },
  p14: {
    friends: 3, shows: 3, spots: 1,
    people: [
      { name: 'Hugo B.', initials: 'HB', context: 'His agency',    hue: 60 },
      { name: 'Ada R.',  initials: 'AR', context: 'Mutual sister', hue: 150 },
      { name: 'Sam K.',  initials: 'SK', context: 'Your book club',hue: 250 },
    ],
    showList: [
      { name: 'LCD Soundsystem, Brooklyn',when:'Nov 2023' },
      { name: 'The National, Forest',     when: 'Aug 2023' },
      { name: 'Tame Impala, MSG',         when: 'Mar 2023' },
    ],
    spotList: [{ name: 'Emmy Squared', neigh: 'Williamsburg' }],
  },
  p15: {
    friends: 2, shows: 4, spots: 2,
    people: [
      { name: 'Nina F.', initials: 'NF', context: 'Her surf crew',  hue: 190 },
      { name: 'Reid T.', initials: 'RT', context: 'Mutual chef',    hue: 30 },
    ],
    showList: [
      { name: 'Jack Johnson, Forest', when: 'Jul 2023' },
      { name: 'Ben Harper',           when: 'May 2023' },
      { name: 'G. Love',              when: 'Sep 2023' },
      { name: 'Donavon Frankenreiter',when: 'Apr 2023' },
    ],
    spotList: [
      { name: 'Rockaway Taco',  neigh: 'Queens' },
      { name: 'Pilot at Grand Army', neigh: 'Brooklyn' },
    ],
  },
  p16: {
    friends: 1, shows: 5, spots: 3,
    people: [{ name: 'Leo B.', initials: 'LB', context: 'Mutual classmate', hue: 100 }],
    showList: [
      { name: 'Radiohead tribute, BK',  when: 'Sep 2023' },
      { name: 'Arcade Fire',            when: 'Oct 2022' },
      { name: 'The War on Drugs',       when: 'May 2023' },
      { name: 'Parquet Courts',         when: 'Feb 2023' },
      { name: 'Interpol at Kings',      when: 'Nov 2022' },
    ],
    spotList: [
      { name: 'Bar Goto',          neigh: 'LES' },
      { name: 'Joyface',           neigh: 'East Village' },
      { name: 'Katz\'s',           neigh: 'LES' },
    ],
  },
};

const FACTOIDS = {
  p01: [{ icon: '🍷', label: "Wine guy, never beer" }, { icon: '👶', label: "Wants kids, not rushing" }, { icon: '🏝️', label: "Favorite place: Lisbon" }, { icon: '👨‍👦', label: "Oldest of three" }, { icon: '🎻', label: "Plays in a chamber trio on Sundays" }],
  p02: [{ icon: '🚫', label: "Not a drinker, full stop" }, { icon: '👶', label: "No kids yet, open to it" }, { icon: '🇮🇹', label: "Home: Lake Como in August" }, { icon: '👨‍👧', label: "Only child" }, { icon: '🥐', label: "Bakes his own sourdough. Every Sunday." }],
  p03: [{ icon: '🍸', label: "Social drinker, two max" }, { icon: '🚫', label: "No kids, doesn't want them" }, { icon: '🏝️', label: "Favorite: The Bahamas, Exumas" }, { icon: '👯', label: "Middle child of four" }, { icon: '🏃‍♂️', label: "Runs the Brooklyn Bridge every Saturday" }],
  p04: [{ icon: '🌿', label: "Mostly sober, sometimes mezcal" }, { icon: '👶', label: "Wants kids someday" }, { icon: '🇯🇵', label: "Favorite place: Kyoto in November" }, { icon: '👨‍👦', label: "Youngest, so — spoiled" }, { icon: '🎨', label: "Collects vintage film cameras" }],
  p05: [{ icon: '🍸', label: "Makes a proper martini at home" }, { icon: '👶', label: "Open to kids with the right person" }, { icon: '🌊', label: "Favorite: Big Sur, off-season" }, { icon: '👨‍👧‍👦', label: "Second of three" }, { icon: '📚', label: "Reads 50+ books a year" }],
  p06: [{ icon: '🍺', label: "Beer over wine, always" }, { icon: '👶', label: "Wants kids, two ideally" }, { icon: '🏔️', label: "Favorite place: Dolomites" }, { icon: '👦', label: "Older brother to a brother" }, { icon: '🚴', label: "Bikes to work, rain or shine" }],
  p07: [{ icon: '🍷', label: "Wine, but only the one he likes" }, { icon: '🚫', label: "Doesn't want kids" }, { icon: '🇲🇽', label: "Favorite: Oaxaca for Day of the Dead" }, { icon: '👨‍👧', label: "Middle child" }, { icon: '🎸', label: "Teaches guitar on weekends" }],
  p08: [{ icon: '🚫', label: "Sober since 2021" }, { icon: '👶', label: "Has a daughter, 6" }, { icon: '🏜️', label: "Favorite place: Joshua Tree" }, { icon: '👯', label: "Only child" }, { icon: '🎙️', label: "Hosts a small podcast about cities" }],
  p09: [{ icon: '🍸', label: "Two-drink max, then he dances" }, { icon: '👶', label: "Wants kids, eventually" }, { icon: '🌴', label: "Favorite: Tulum in March" }, { icon: '👨‍👧‍👦', label: "Oldest of four" }, { icon: '🎨', label: "Paints — badly, happily" }],
  p10: [{ icon: '🍷', label: "Wine person, reds in winter" }, { icon: '👶', label: "Open to kids, not a deal-breaker" }, { icon: '🏞️', label: "Favorite: Hudson Valley in October" }, { icon: '👨‍👦', label: "Youngest brother, four older" }, { icon: '🥾', label: "Thru-hiked the JMT in 2022" }],
  p11: [{ icon: '🍸', label: "Negroni, every time" }, { icon: '🚫', label: "No kids, probably never" }, { icon: '🇫🇷', label: "Favorite place: Paris in the rain" }, { icon: '👨‍👧', label: "Middle child" }, { icon: '📖', label: "Writes at 5am before work" }],
  p12: [{ icon: '🚫', label: "Doesn't drink" }, { icon: '👶', label: "Wants kids, one day" }, { icon: '🏝️', label: "Favorite: The Bahamas" }, { icon: '👯', label: "Twin (identical)" }, { icon: '🧘', label: "Meditates 20 min every morning" }],
  p13: [{ icon: '🍷', label: "Natural wine, sulfite snob" }, { icon: '👶', label: "Wants kids, three ideally" }, { icon: '🇰🇷', label: "Favorite place: Jeju Island" }, { icon: '👨‍👦', label: "Oldest of two" }, { icon: '🍜', label: "Obsessive ramen tracker (87 bowls in 2024)" }],
  p14: [{ icon: '🍸', label: "Old fashioneds only" }, { icon: '🚫', label: "Doesn't want kids" }, { icon: '🇮🇪', label: "Favorite: Dingle Peninsula" }, { icon: '👨‍👧‍👦', label: "Middle of three" }, { icon: '🎭', label: "Season pass to BAM" }],
  p15: [{ icon: '🍻', label: "Natural wine, lagers too" }, { icon: '👶', label: "Open to kids" }, { icon: '🌋', label: "Favorite place: Iceland in October" }, { icon: '👨‍👦', label: "Only child" }, { icon: '🎾', label: "Plays tennis at McCarren, Tuesday nights" }],
  p16: [{ icon: '🍷', label: "A glass with dinner" }, { icon: '👶', label: "Wants kids, one day" }, { icon: '🇵🇹', label: "Favorite: Porto in June" }, { icon: '👦', label: "Younger brother to a sister" }, { icon: '📸', label: "Shoots 35mm, develops at home" }],
};

// Ideal date — short, specific, so she can immediately picture what they could
// go do together. Used at the bottom of the Local Spots card.
const IDEAL_DATES = {
  p01: "Bemelmans at 7, cocktails with the piano. Walk it off through the Park after.",
  p02: "Bakery crawl in Carroll Gardens, then cook pasta at my place — you pick the wine.",
  p03: "Coffee at Partners, then a long walk across the Manhattan Bridge arguing about buildings.",
  p04: "Dog-watch at McCarren with iced coffees, then tacos at Oxomoco.",
  p05: "Three Lives for a book, Via Carota for dinner, a walk through the West Village after.",
  p06: "Oysters at Maison Premiere, split a bottle of Nebbiolo, end at a record store.",
  p07: "A matinee at Film Forum, dinner at Estela, nightcap at Attaboy.",
  p08: "A show at Public Records, late-night Levain cookie walk to the water.",
  p09: "Rent bikes, shoot film in Red Hook, end with hot dogs at Alpha Donuts.",
  p10: "Tasting menu at a tiny spot you've never heard of — I'll drive, you just show up.",
  p11: "A slow Sunday at Bar Pisellino, then browse Three Lives with no agenda.",
  p12: "Prospect Park walk with coffee, then Sunday brunch and two newspapers.",
  p13: "Ramen crawl through the East Village, vinyl shopping after.",
  p14: "Dinner at King, then BAM for whatever's on — I'll take notes, you take opinions.",
  p15: "Tennis at McCarren at 6pm, then dinner at Lilia — sheep's milk dumplings are non-negotiable.",
  p16: "Walk to the water with film camera in hand, end at Maison Premiere for oysters.",
};

// Photo prompts — answer-a-question-with-a-photo. Seeded with a photo index
// that reuses one of the person's existing shots; in production these would
// be AI-generated sets tailored to the person. We attach 1 to key profiles.
const PHOTO_PROMPTS = {
  p01: { q: "Where you'll find me on a Sunday", photoIdx: 2, caption: "Prospect Park, always with coffee." },
  p02: { q: "Proof that I bake", photoIdx: 1, caption: "6am sourdough, still warm." },
  p03: { q: "My happy place", photoIdx: 3, caption: "The roof at golden hour." },
  p05: { q: "What my weekend looks like", photoIdx: 4, caption: "Books, coffee, park bench." },
  p07: { q: "My kind of evening", photoIdx: 2, caption: "Just me and a good book." },
};

function mk(id, base, sections) {
  const photos = PHOTOS[id] || [PORTRAITS[id]];
  // Splice a photoPrompt section in if one exists for this person.
  const pp = PHOTO_PROMPTS[id];
  if (pp) {
    const promptIdx = sections.findIndex(s => s.kind === 'prompt');
    const photoSection = { kind: 'photoPrompt', q: pp.q, caption: pp.caption, photo: photos[pp.photoIdx] || photos[0], hue: base.hue };
    // Insert right after the first prompt so it reads like a natural beat.
    if (promptIdx >= 0) sections = [...sections.slice(0, promptIdx + 1), photoSection, ...sections.slice(promptIdx + 1)];
    else sections = [photoSection, ...sections];
  }
  return { id, ...base, photos, culture: CULTURE[id], spots: SPOTS[id], mutuals: MUTUALS[id], factoids: FACTOIDS[id], idealDate: IDEAL_DATES[id], sections };
}

// Section kinds:
//   'prompt'    { q, a }        — short question/answer
//   'thisOrThat'{ pairs: [{left, right, pick:'left'|'right'}, ...] }  — playful game
//   'twoTruths' { items: [...] } — two truths and a lie
//   'list'      { title, items }

const ALL_PROFILES = [
  mk('p01', { name: 'Theo', age: 30, city: 'Brooklyn', work: 'Cellist', height: `6'1"`, hue: 200, from: 'Portland, OR', sign: 'Pisces' }, [
    { kind: 'prompt', q: 'My love language is', a: 'Bringing you a snack you didn\'t ask for.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Split the check", right: "One pays, next time's on me", pick: 'right' },
      { left: "Text at 11pm", right: "Call at 11pm", pick: 'right' },
      { left: "Love loud", right: "Love quiet", pick: 'right' },
      { left: "Share a calendar", right: "Keep it a mystery", pick: 'left' },
    ]},
    { kind: 'prompt', q: 'Green flag in your inbox', a: 'A reply longer than two words. Be brave.' },
  ]),
  mk('p02', { name: 'Marco', age: 31, city: 'Astoria', work: 'Pastry chef', height: `5'10"`, hue: 42, from: 'Milan', sign: 'Cancer' }, [
    { kind: 'prompt', q: 'My simple pleasure', a: 'Bread at 6am. I brought you some.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Room temp: 67°", right: "Room temp: 73°", pick: 'right' },
      { left: "Dishes before bed", right: "Dishes tomorrow's problem", pick: 'left' },
      { left: "Dinner at 7", right: "Dinner at 9", pick: 'right' },
      { left: "Cancel a plan to stay in", right: "Push through", pick: 'left' },
    ]},
    { kind: 'prompt', q: 'Most romantic thing to me', a: 'Someone noticing I\'m tired before I mention it.' },
  ]),
  mk('p03', { name: 'Alex', age: 28, city: 'Fort Greene', work: 'Architect', height: `5'11"`, hue: 220, from: 'Chicago', sign: 'Virgo' }, [
    { kind: 'prompt', q: 'Dating me is like', a: 'Having a human Google Maps with strong opinions.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Fight it out tonight", right: "Sleep on it", pick: 'right' },
      { left: "IKEA assembly, together", right: "You do it, I'll cheer", pick: 'left' },
      { left: "Therapy is normal", right: "Therapy, when needed", pick: 'left' },
      { left: "Plan Saturday", right: "Wake up and see", pick: 'left' },
    ]},
    { kind: 'hotTake', claim: 'The best date is the one you plan at 3pm for that same night.', hisVote: 'agree', agreePct: 68 },
    { kind: 'prompt', q: 'We\'ll get along if', a: 'You also correct the TV subtitles out loud.' },
  ]),
  mk('p04', { name: 'Jordan', age: 29, city: 'Greenpoint', work: 'Firefighter', height: `6'0"`, hue: 140, from: 'Denver', sign: 'Leo' }, [
    { kind: 'prompt', q: 'On a Sunday you\'ll find me', a: 'At the dog park, doing voices for strangers\' dogs.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Gym before work", right: "Pasta after work", pick: 'right' },
      { left: "Talk it out", right: "Walk it off", pick: 'left' },
      { left: "Group trips", right: "Just us", pick: 'right' },
      { left: "Dog in bed", right: "Dog has a bed", pick: 'left' },
    ]},
    { kind: 'prompt', q: 'The way to my heart', a: 'Laugh at my joke the second time, unprompted.' },
  ]),
  mk('p05', { name: 'Noah', age: 32, city: 'Upper West Side', work: 'Lawyer', height: `6'2"`, hue: 180, from: 'Boston', sign: 'Taurus' }, [
    { kind: 'prompt', q: 'My toxic trait', a: 'I will "just pop in" to one more bookstore.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Read the contract", right: "Vibe-check the contract", pick: 'left' },
      { left: "Split finances", right: "Shared pot", pick: 'right' },
      { left: "Open windows", right: "Climate controlled", pick: 'left' },
      { left: "Reply in 2 minutes", right: "Reply in 2 hours", pick: 'right' },
    ]},
    { kind: 'prompt', q: 'Green flag', a: 'You say what you mean the first time.' },
  ]),
  mk('p06', { name: 'Luca', age: 30, city: 'Cobble Hill', work: 'Winemaker', height: `6'0"`, hue: 60, from: 'Napa Valley', sign: 'Libra' }, [
    { kind: 'prompt', q: 'A hill I\'ll die on', a: 'The olive is a fruit and we should act accordingly.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Host the dinner", right: "Be the guest", pick: 'left' },
      { left: "Wine over pasta", right: "Pasta over wine", pick: 'left' },
      { left: "Cook every night", right: "Eat out twice a week", pick: 'right' },
      { left: "Kitchen-messy chef", right: "Clean-as-you-go chef", pick: 'right' },
    ]},
    { kind: 'prompt', q: 'Make me laugh if', a: 'You can pronounce Nebbiolo without trying too hard.' },
  ]),
  mk('p07', { name: 'Evan', age: 33, city: 'Prospect Heights', work: 'Writer', height: `5'11"`, hue: 120, from: 'Dublin', sign: 'Aquarius' }, [
    { kind: 'prompt', q: 'The quickest way to me', a: 'Recommend a book and actually mean it.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Talk all day", right: "Solo hours by default", pick: 'right' },
      { left: "Save the best seat", right: "Take the worst one", pick: 'right' },
      { left: "Journal it out", right: "Talk it out", pick: 'left' },
      { left: "Finish the book", right: "DNF the book", pick: 'right' },
    ]},
    { kind: 'hotTake', claim: 'Owning more than 3 streaming services is emotionally avoidant.', hisVote: 'agree', agreePct: 54 },
  ]),
  mk('p08', { name: 'Sam', age: 29, city: 'Bushwick', work: 'DJ + dentist', height: `5'10"`, hue: 350, from: 'Atlanta', sign: 'Sagittarius' }, [
    { kind: 'prompt', q: 'Two jobs, one weird Venn', a: 'I\'ll check your molars, then play you a house set.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Out til 2am", right: "Home by 11", pick: 'left' },
      { left: "Make the plan", right: "Ride along", pick: 'left' },
      { left: "Loud music in the car", right: "Podcast at 1.2x", pick: 'left' },
      { left: "Dentist every 6 mo", right: "Dentist eventually", pick: 'left' },
    ]},
    { kind: 'hotTake', claim: 'A guy who DJs at weddings is either a saint or has unresolved issues.', hisVote: 'agree', agreePct: 71 },
    { kind: 'prompt', q: 'I will bring', a: 'Snacks, and opinions about the snacks.' },
  ]),

  // Deck B (remix)
  mk('p09', { name: 'Ben', age: 31, city: 'Williamsburg', work: 'Photographer', height: `6'0"`, hue: 280, from: 'Seattle', sign: 'Gemini' }, [
    { kind: 'prompt', q: 'Ideal first date', a: 'A long walk and one terrible hot dog.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Plan trip 6 months out", right: "Book the flight tomorrow", pick: 'right' },
      { left: "Five-star hotel", right: "Weird guesthouse", pick: 'right' },
      { left: "Pack light", right: "Pack for 3 possible selves", pick: 'left' },
      { left: "Camera out the whole day", right: "Camera away, be present", pick: 'right' },
    ]},
  ]),
  mk('p10', { name: 'Kai', age: 28, city: 'Lower East Side', work: 'Chef', height: `5'9"`, hue: 16, from: 'Honolulu', sign: 'Scorpio' }, [
    { kind: 'prompt', q: 'My flirting technique', a: 'Cooking you the thing you mentioned once, 3 weeks later.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Order for the table", right: "Everyone picks their own", pick: 'left' },
      { left: "Dinner party of 8", right: "Dinner party of 4", pick: 'right' },
      { left: "Food opinions", right: "Food peace", pick: 'left' },
      { left: "Recipe, exact", right: "Recipe, suggestion", pick: 'right' },
    ]},
  ]),
  mk('p11', { name: 'Rhys', age: 30, city: 'LIC', work: 'Teacher', height: `5'11"`, hue: 320, from: 'Austin', sign: 'Aries' }, [
    { kind: 'prompt', q: 'My hidden talent', a: 'I can do a flawless impression of anyone I\'ve known 3+ years.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Kids, yes", right: "Kids, not sure", pick: 'left' },
      { left: "Live near family", right: "Live far from family", pick: 'left' },
      { left: "Loud love", right: "Written love", pick: 'right' },
      { left: "City forever", right: "Leave by 40", pick: 'right' },
    ]},
  ]),
  mk('p12', { name: 'Milo', age: 27, city: 'Park Slope', work: 'Vet', height: `5'10"`, hue: 90, from: 'Toronto', sign: 'Capricorn' }, [
    { kind: 'prompt', q: 'Fact about me', a: 'I\'ve been bitten by a parrot and it was worth it.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Text replies in hours", right: "Text replies in days", pick: 'left' },
      { left: "Pets in the bed", right: "Pets have rooms", pick: 'left' },
      { left: "Early to rise", right: "Slow Sunday", pick: 'right' },
      { left: "One big trip a year", right: "Small trips often", pick: 'right' },
    ]},
  ]),
  mk('p13', { name: 'Zack', age: 29, city: 'Gowanus', work: 'Engineer', height: `6'1"`, hue: 260, from: 'Minneapolis', sign: 'Virgo' }, [
    { kind: 'prompt', q: 'I overthink', a: 'Where to sit on a train for the smoothest ride.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Shared Google doc", right: "Verbal agreement", pick: 'left' },
      { left: "Thermostat at 67°", right: "Thermostat at 73°", pick: 'left' },
      { left: "Weeknights in", right: "Weeknights out", pick: 'left' },
      { left: "Merge closets", right: "Separate closets forever", pick: 'right' },
    ]},
  ]),
  mk('p14', { name: 'Omar', age: 32, city: 'Harlem', work: 'Journalist', height: `6'0"`, hue: 10, from: 'Cairo', sign: 'Aquarius' }, [
    { kind: 'prompt', q: 'Talk me into a second date', a: 'Order dessert without asking.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Big feelings, said out loud", right: "Big feelings, written down", pick: 'left' },
      { left: "Politics at dinner", right: "Politics elsewhere", pick: 'left' },
      { left: "Live abroad a year", right: "Roots stay put", pick: 'left' },
      { left: "Split the check", right: "Take turns", pick: 'right' },
    ]},
  ]),
  mk('p15', { name: 'Leo', age: 28, city: 'East Village', work: 'Musician', height: `5'11"`, hue: 340, from: 'New Orleans', sign: 'Pisces' }, [
    { kind: 'prompt', q: 'Red flags I wave', a: 'I will romanticize your grocery list.' },
    { kind: 'thisOrThat', pairs: [
      { left: "Big emotions on tour", right: "Steady at home", pick: 'left' },
      { left: "Write a song about us", right: "Keep us offline", pick: 'right' },
      { left: "Stay until close", right: "Irish goodbye at 10", pick: 'left' },
      { left: "Share everything", right: "Keep some mystery", pick: 'left' },
    ]},
  ]),
  mk('p16', { name: 'Ari', age: 30, city: 'Carroll Gardens', work: 'Doctor', height: `5'10"`, hue: 180, from: 'Tel Aviv', sign: 'Libra' }, [
    { kind: 'prompt', q: 'How to charm me in one move', a: 'Tell me a book changed your mind about something.' },
    { kind: 'thisOrThat', pairs: [
      { left: "On call, always reachable", right: "Phone down, fully here", pick: 'right' },
      { left: "Big wedding", right: "Courthouse + dinner", pick: 'right' },
      { left: "Save aggressively", right: "Spend on experiences", pick: 'right' },
      { left: "Fight hard, fix fast", right: "Cool off, come back", pick: 'right' },
    ]},
  ]),
];

ALL_PROFILES.forEach(p => {
  p.photo = PORTRAITS[p.id];
  const pr = p.sections.find(s => s.kind === 'prompt');
  p.prompt = pr?.q || '';
  p.answer = pr?.a || '';
  p.tags = [];
  p.bio = pr?.a || '';
});

const DECK_A = ALL_PROFILES.slice(0, 5).map(p => p.id);
const DECK_B = ALL_PROFILES.slice(5, 10).map(p => p.id);
const DECK_C = ALL_PROFILES.slice(10, 15).map(p => p.id);

window.ALL_PROFILES = ALL_PROFILES;
window.PROFILES_BY_ID = Object.fromEntries(ALL_PROFILES.map(p => [p.id, p]));
window.DECK_A = DECK_A;
window.DECK_B = DECK_B;
window.DECK_C = DECK_C;
