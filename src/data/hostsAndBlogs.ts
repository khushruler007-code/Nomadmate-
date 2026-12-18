import { BlogArticle, TripHost } from '../types/travel';

export const TRIP_HOSTS: TripHost[] = [
  {
    id: 'kabir-mehta',
    name: 'Kabir Mehta',
    handle: '@kabir.outdoors',
    role: 'Travel Creator & Mountain Photographer',
    discipline: 'Travel & Photography',
    verified: true,
    verifiedLabel: 'Verified Profile · Identity & Route Audited',
    followersLabel: '185K Instagram · 42K YouTube',
    baseCity: 'Manali / Delhi',
    tripsLed: 14,
    rating: 4.95,
    initials: 'KM',
    accentHex: '#FF5A36',
    bio: 'Followed by over 220K outdoor travelers for his high-altitude photo stories across Ladakh, Spiti, and Zanskar. On NomadMate trips, Kabir hosts dawn ridge walks, candid portrait framing sessions, and relaxed homestay evenings.',
    workshopTitle: 'Creator Reel & Golden-Hour Ridge Framing',
    workshopSummary:
      'Daily 30-minute evening reviews over ginger tea covering manual exposure in snow glare, candid portraits, and mobile travel storytelling.',
    pastDestinations: ['Ladakh', 'Zanskar', 'Georgia', 'Dolomites'],
    upcomingTripId: 'ladakh-ridge-overland',
    guestQuote: {
      text: 'Kabir taught me more about reading mountain light in 5 days than two years of YouTube tutorials—without ever slowing the hike down.',
      author: 'Arjun Malhotra',
      batch: 'Ladakh June Batch'
    }
  },
  {
    id: 'ananya-rao',
    name: 'Ananya Rao',
    handle: '@ananya.tables',
    role: 'Food & Travel Creator',
    discipline: 'Food & Culture',
    verified: true,
    verifiedLabel: 'Verified Profile · Identity & Route Audited',
    followersLabel: '140K Instagram · 28K Substack',
    baseCity: 'Bengaluru / Naples',
    tripsLed: 11,
    rating: 4.94,
    initials: 'AR',
    accentHex: '#FBBF24',
    bio: 'Known for her deep-dive neighborhood food trails and supper clubs, Ananya builds itineraries around family-run bakeries, coastal fishermen, and village kitchens you rarely find on public maps.',
    workshopTitle: 'Campanian Handmade Pasta & Market Foraging',
    workshopSummary:
      'Morning market walks in Naples and Ravello followed by an afternoon courtyard cooking table with regional olive oils and lemons.',
    pastDestinations: ['Amalfi Coast', 'Sicily', 'Sri Lanka', 'Vietnam'],
    upcomingTripId: 'amalfi-coastal-sail',
    guestQuote: {
      text: 'Every meal felt like being invited into someone’s home rather than picking off a laminated tourist menu.',
      author: 'Meera Krishnan',
      batch: 'Amalfi July Batch'
    }
  },
  {
    id: 'devika-sen',
    name: 'Devika Sen',
    handle: '@devika.studio',
    role: 'Design Creator & Ceramicist',
    discipline: 'Design & Architecture',
    verified: true,
    verifiedLabel: 'Verified Profile · Identity & Route Audited',
    followersLabel: '98K Instagram · 65K YouTube',
    baseCity: 'Mumbai / Kyoto',
    tripsLed: 9,
    rating: 4.96,
    initials: 'DS',
    accentHex: '#38BDF8',
    bio: 'Spatial designer and studio vlogger Devika leads slow design-focused journeys connecting her community with Japanese ceramic kilns, independent bookshops, and quiet machiya neighbourhood stays.',
    workshopTitle: 'Wheel-Throwing & Architectural Sketch Walks',
    workshopSummary:
      'Private studio afternoon with a Kyoto potter plus guided pocket-sketchbook walks through wooden machiya lanes.',
    pastDestinations: ['Kyoto', 'Naoshima', 'Copenhagen', 'Jaipur'],
    upcomingTripId: 'kyoto-craft-ramen',
    guestQuote: {
      text: 'Seeing Kyoto through Devika’s lens changed how I notice every courtyard, doorway, and teacup.',
      author: 'Sanya Kapoor',
      batch: 'Kyoto September Batch'
    }
  },
  {
    id: 'rohan-verma',
    name: 'Rohan Verma',
    handle: '@rohan.trails',
    role: 'Adventure Filmmaker & Creator',
    discipline: 'Adventure & Outdoors',
    verified: true,
    verifiedLabel: 'Verified Profile · Identity & Route Audited',
    followersLabel: '240K YouTube · 110K Instagram',
    baseCity: 'Chandigarh / Bir',
    tripsLed: 18,
    rating: 4.91,
    initials: 'RV',
    accentHex: '#14B8A6',
    bio: 'Outdoor filmmaker and certified wilderness first responder Rohan leads high-energy mountain and river trips blending tandem paragliding, ridge hikes, and campfire storytelling with his subscriber community.',
    workshopTitle: 'Action-Cam Rigging & Trail Filmmaking',
    workshopSummary:
      'Learn action-cam rigging for paragliding and rafting plus compact multi-day trek packing systems.',
    pastDestinations: ['Bir Billing', 'Spiti', 'Rishikesh', 'Meghalaya'],
    upcomingTripId: 'bir-spiti-paragliding-camp',
    guestQuote: {
      text: 'Rohan keeps the whole group calm and laughing even at 2,400m take-off before everyone’s first paraglide.',
      author: 'Nikhil Joshi',
      batch: 'Bir & Barot October Batch'
    }
  },
  {
    id: 'zoya-qureshi',
    name: 'Zoya Qureshi',
    handle: '@zoya.underwater',
    role: 'Ocean Creator & PADI Dive Lead',
    discipline: 'Adventure & Outdoors',
    verified: true,
    verifiedLabel: 'Verified Profile · Identity & Route Audited',
    followersLabel: '165K Instagram · 54K YouTube',
    baseCity: 'Goa / Andaman',
    tripsLed: 12,
    rating: 4.93,
    initials: 'ZQ',
    accentHex: '#2DD4BF',
    bio: 'Marine conservation storyteller Zoya spends half the year filming coral restoration reefs and the other half introducing first-time travelers to freediving and coastal island life.',
    workshopTitle: 'Reef Ecology & Underwater Framing',
    workshopSummary:
      'Hands-on mask comfort, buoyancy habits, and beginner underwater camera tips before stepping onto any dive boat.',
    pastDestinations: ['Andaman Islands', 'Goa', 'Komodo', 'Oman'],
    guestQuote: {
      text: 'I had never put my face underwater with a regulator before—Zoya made it feel effortless.',
      author: 'Rhea Deshmukh',
      batch: 'Andaman Reef Week'
    }
  },
  {
    id: 'siddharth-nair',
    name: 'Siddharth Nair',
    handle: '@sid.nightsky',
    role: 'Astrophotography Creator',
    discipline: 'Travel & Photography',
    verified: true,
    verifiedLabel: 'Verified Profile · Identity & Route Audited',
    followersLabel: '132K Instagram · 76K YouTube',
    baseCity: 'Pune / Hanle',
    tripsLed: 8,
    rating: 4.92,
    initials: 'SN',
    accentHex: '#A78BFA',
    bio: 'Siddharth runs dark-sky expeditions in Hanle and Spiti, helping small groups capture deep-sky Milky Way arcs while keeping nights cozy with portable telescopes and hot kahwa.',
    workshopTitle: 'Night-Sky Tripod Setup & Milky Way Stacking',
    workshopSummary:
      'Evening calibration sessions covering star-tracker basics, foreground lighting, and phone astrophotography.',
    pastDestinations: ['Hanle', 'Spiti', 'Rann of Kutch', 'Atacama'],
    upcomingTripId: 'ladakh-ridge-overland',
    guestQuote: {
      text: 'Seeing Saturn’s rings through a Dobsonian telescope at 14,000 ft with hot tea was unforgettable.',
      author: 'Vikramaditya Sen',
      batch: 'Hanle Dark-Sky Run'
    }
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'ladakh-strangers-to-crew',
    title: 'Why 12 Strangers in Ladakh Leave with a Lifelong Group Chat',
    excerpt:
      'Inside the pacing, homestay dinners, and shared high-pass moments that turn a curated group batch into real friendship.',
    category: 'Host Dispatches',
    authorName: 'Kabir Mehta',
    authorRole: 'Verified Creator · @kabir.outdoors',
    authorHostId: 'kabir-mehta',
    publishedDate: 'Nov 18, 2026',
    readTime: '6 min read',
    destination: 'Ladakh & Hanle',
    imageUrl: '/src/assets/images/hero_nomadmate_expedition_1797336690227.jpg',
    relatedTripId: 'ladakh-ridge-overland',
    paragraphs: [
      'Most group tours fail on day one for a simple reason: they try to cram forty people onto a coach and sprint between viewpoints with twenty-minute photo stops. Nobody remembers a view when you spend six hours checking your watch.',
      'When we designed our Ladakh High Passes route at NomadMate, we capped the convoy at twelve guests across three 4x4 vehicles and added a dedicated acclimatisation day in Sham Valley before touching Khardung La. That single extra day changes everything—headaches drop, appetites return, and people actually talk at dinner.',
      'By day four in Turtuk, guests who arrived solo from Bengaluru, Mumbai, and Delhi are trading camera lenses, sharing trail mix in the back seat, and helping each other shoot golden-hour portraits along the apricot orchards.',
      'On night six in Hanle—under Bortle Class 1 skies—there is no cell tower distraction, just twelve people wrapped in wool blankets watching the Milky Way rise above the observatory ridge.'
    ],
    takeaways: [
      'Keep group size strictly between 10 and 14 so conversations stay personal.',
      'Always pace the first 48 hours below 11,500 ft before crossing high passes.',
      'Pre-trip crew introductions two weeks out eliminate day-one awkwardness.'
    ]
  },
  {
    id: 'procida-quiet-amalfi',
    title: '48 Hours in Procida: Sailing the Quiet Side of the Amalfi Coast',
    excerpt:
      'Skip the crowded Positano bus queues—how anchoring a wooden boat off pastel harbours gives you Campania back.',
    category: 'Host Dispatches',
    authorName: 'Ananya Rao',
    authorRole: 'Verified Creator · @ananya.tables',
    authorHostId: 'ananya-rao',
    publishedDate: 'Nov 04, 2026',
    readTime: '5 min read',
    destination: 'Procida · Amalfi',
    imageUrl: '/src/assets/images/trip_coastal_amalfi_1797336691329.jpg',
    relatedTripId: 'amalfi-coastal-sail',
    paragraphs: [
      'Everyone pictures Positano from the highway, and yes, it is breathtaking—until you spend 90 minutes wedged inside an August shuttle bus. The secret to loving southern Italy in summer is starting on the water before 9 AM.',
      'Our route begins just forty minutes by hydrofoil from Naples on Procida, a tiny fishing island where laundry still hangs over lemon-yellow facades and harbour cafes serve warm sfogliatella at €2.50.',
      'From there, our skippered wooden gozzo boat threads between Ischia’s volcanic coves and Praiano’s quiet swimming bays, letting the crew jump straight off the bow into turquoise water without fighting a single beach-club queue.'
    ],
    takeaways: [
      'Start coastal hikes like Path of the Gods at 6:30 AM before heat and day-trippers arrive.',
      'Base in Praiano or Procida for half the crowd and twice the local hospitality.',
      'Book private small-boat charters early for 10-person groups—it often costs less per person than ferries + taxis.'
    ]
  },
  {
    id: 'kyoto-after-hours-craft',
    title: 'Inside Kyoto’s After-Hours Machiya Studios and Uji Matcha Kilns',
    excerpt:
      'How stepping two blocks off Kyoto’s main shrine avenues opens up centuries-old pottery, weaving, and quiet kissaten coffee.',
    category: 'Host Dispatches',
    authorName: 'Devika Sen',
    authorRole: 'Verified Creator · @devika.studio',
    authorHostId: 'devika-sen',
    publishedDate: 'Oct 22, 2026',
    readTime: '7 min read',
    destination: 'Kyoto · Uji',
    imageUrl: '/src/assets/images/trip_kyoto_lanterns_1797336691939.jpg',
    relatedTripId: 'kyoto-craft-ramen',
    paragraphs: [
      'Kyoto has two parallel cities. One runs from 10 AM to 4 PM around three crowded bus corridors; the other wakes up at 6 AM in cedar alleys smelling of rain-washed stone and roasted hojicha tea.',
      'On our Kyoto Craft & Midnight Izakaya batch, we visit Fushimi Inari at dawn before walking south to Uji, where sixth-generation tea farmers still stone-mill ceremonial matcha in temperature-controlled rooms.',
      'The highlight for most travelers isn’t a monument—it is sitting at a wooden counter in Nishijin listening to a third-generation potter explain why slight asymmetry gives a tea bowl warmth.'
    ],
    takeaways: [
      'Visit major Kyoto shrines between 6:00 AM and 7:45 AM for near-empty paths.',
      'Spend at least half a day in Uji—22 minutes south of Kyoto Station on the JR Nara line.',
      'Pack slip-on shoes: you will take them off constantly at machiya stays and workshops.'
    ]
  },
  {
    id: 'rishikesh-rafting-stretches-guide',
    title: '9 km vs 16 km vs 26 km: Choosing Your First Rishikesh Rafting Stretch',
    excerpt:
      'A practical breakdown of rapid grades, launch points, cliff jumps, and what safety gear to check before stepping into a raft.',
    category: 'Adventure Playbooks',
    authorName: 'Rohan Verma',
    authorRole: 'Verified Creator · @rohan.trails',
    authorHostId: 'rohan-verma',
    publishedDate: 'Oct 09, 2026',
    readTime: '5 min read',
    destination: 'Rishikesh',
    imageUrl: '/src/assets/images/adventure_river_rafting_1797336691494.jpg',
    relatedAdventureId: 'rishikesh-whitewater-rafting',
    paragraphs: [
      'First-timers booking river rafting in Rishikesh often pick the longest stretch thinking longer automatically means better. In reality, your swim comfort, season water volume, and crew energy matter far more.',
      'The 9 km Brahmpuri stretch is ideal if you have non-swimmers or younger family members—four mellow rapids with generous calm pools. The 16 km Shivpuri-to-Nim Beach run is the sweet spot for almost everyone: you hit Roller Coaster and Golf Course (Grade III+) right after learning paddle commands.',
      'Save the 26 km Marine Drive run for days when you want a full half-day river expedition with a hot riverside stop midway. Regardless of stretch, verify your operator puts a safety rescue kayaker alongside every batch—all bookmybucketlist partners require it.'
    ],
    takeaways: [
      '16 km Shivpuri–Nim Beach is the best all-round stretch for first-time adventure seekers.',
      'Wear quick-dry synthetics and strapped sandals—avoid cotton jeans or loose flip-flops.',
      'Always confirm IRF-certified guide + trailing safety kayak before launch.'
    ]
  },
  {
    id: 'amalfi-solo-story',
    title: '“I Booked Amalfi Solo at 29—Here’s What Actually Happened on Day One”',
    excerpt:
      'Meera Krishnan shares her honest diary from arriving nervous at Naples Central to jumping off a wooden boat off Ischia.',
    category: 'Traveler Stories',
    authorName: 'Meera Krishnan',
    authorRole: 'Product Designer · NomadMate Member',
    publishedDate: 'Sep 28, 2026',
    readTime: '4 min read',
    destination: 'Amalfi Coast',
    imageUrl: '/src/assets/images/trip_coastal_amalfi_1797336691329.jpg',
    relatedTripId: 'amalfi-coastal-sail',
    paragraphs: [
      'Three days before my flight to Naples, I almost backed out. None of my college friends had Schengen leave approved, and joining ten strangers in Italy felt like signing up for an awkward networking mixer in linen shirts.',
      'Instead, our pre-trip WhatsApp group started sharing flight timings two weeks early, and three of us ended up splitting an airport taxi straight to the espresso bar where Ananya had reserved an outdoor table.',
      'By day two, anchored in a volcanic bay off Ischia with lemon granita and a deck speaker playing old Indie classics, I realised nobody was trying to perform for Instagram. Everyone was just relieved someone else had handled the ferries, villas, and dinner bookings.'
    ],
    takeaways: [
      'Over 70% of NomadMate club guests sign up solo—everyone is open to making friends.',
      'Pre-departure airport coordination removes the hardest hour of solo international travel.',
      'Shared rooms are paired thoughtfully by age and schedule preferences.'
    ]
  },
  {
    id: 'visa-packet-playbook',
    title: 'How We Built a Stress-Free Schengen & Japan Visa Packet for First-Timers',
    excerpt:
      'Confirmed day-by-day itineraries, cover letter templates, and realistic appointment lead times so your visa never stalls.',
    category: 'Route & Visa Guides',
    authorName: 'NomadMate Operations Desk',
    authorRole: 'Visa & Logistics Team',
    publishedDate: 'Sep 12, 2026',
    readTime: '4 min read',
    destination: 'Europe & Japan',
    relatedTripId: 'kyoto-craft-ramen',
    paragraphs: [
      'Half the stress of booking an international group trip isn’t the flight—it is staring at a VFS checklist wondering whether your hotel booking dates match your intercity ferry schedule.',
      'Every NomadMate international departure ships with a verified visa folder 45 days before takeoff: stamped accommodation confirmations, day-by-day route letters, internal rail or ferry tickets, and a cover-letter draft matched to your employment profile.',
      'For Japan e-Visas and Schengen tourist slots, we also align batch payment milestones with visa appointment windows so your travel budget stays protected.'
    ],
    takeaways: [
      'Start Schengen VFS bookings at least 60 days ahead for summer Europe departures.',
      'Ensure bank statements show consistent balances rather than sudden last-week deposits.',
      'NomadMate supplies full day-wise hotel and transfer vouchers immediately upon seat reservation.'
    ]
  }
];
