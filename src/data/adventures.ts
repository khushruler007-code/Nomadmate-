import { AdventureActivity } from '../types/travel';

export const ADVENTURE_ACTIVITIES: AdventureActivity[] = [
  {
    id: 'rishikesh-whitewater-rafting',
    title: 'Rishikesh White-Water Ganga Rafting',
    location: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Water Sports',
    duration: '2.5 – 4 Hours',
    difficulty: 'Moderate',
    rating: 4.9,
    reviewCount: 1420,
    basePriceInr: 699,
    operatorName: 'Ganga Rapids Guild · Certified',
    coordinates: '30.1304° N, 78.3428° E',
    elevationOrStretch: '16 km · Grade III+ Rapids',
    minAge: 14,
    weightRange: '35 – 110 kg',
    imageUrl: '/src/assets/images/adventure_river_rafting_1797336691494.jpg',
    plateKind: 'rafting',
    overview:
      'Navigate legendary Himalayan rapids including Roller Coaster, Golf Course, and Club House with IRF-certified river guides, rescue kayakers, and dry-bag gear.',
    safetyProtocols: [
      'IRF-certified river guides & safety rescue kayak trailing every batch',
      'CE-approved buoyancy life jackets, helmets, and pre-launch swim drill',
      '24/7 on-ground emergency extraction access along Badrinath highway'
    ],
    timeSlots: ['07:30 AM', '10:30 AM', '02:00 PM'],
    packages: [
      { id: 'raft-9', name: '9 km Brahmpuri Stretch', detail: 'Beginner-friendly · 4 gentle rapids · 1.5 hrs', priceInr: 699, duration: '1.5 Hours' },
      { id: 'raft-16', name: '16 km Shivpuri to Nim Beach', detail: 'Most popular · 8 Grade III rapids · Cliff jump', priceInr: 1199, duration: '3 Hours' },
      { id: 'raft-26', name: '26 km Marine Drive Expedition', detail: 'Full canyon run · 12 rapids · Riverside Maggi stop', priceInr: 1699, duration: '4 Hours' }
    ],
    addons: [
      { id: 'gopro-raft', label: 'Helmet GoPro HD Video Reel', priceInr: 499 },
      { id: 'pickup-rishikesh', label: 'Tapovan Hotel Pickup & Drop', priceInr: 299 }
    ]
  },
  {
    id: 'rishikesh-himalayan-bungee',
    title: '117m Himalayan Canyon Bungee Jump',
    location: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Extreme & Aerial',
    duration: '1.5 Hours',
    difficulty: 'High Adrenaline',
    rating: 4.95,
    reviewCount: 890,
    basePriceInr: 3699,
    operatorName: 'Canyon Edge Jump · SANZ Audited',
    coordinates: '30.0869° N, 78.4125° E',
    elevationOrStretch: '117m Cantilever Platform',
    minAge: 14,
    weightRange: '40 – 105 kg',
    imageUrl: '/src/assets/images/adventure_bungee_canyon_1797336692643.jpg',
    plateKind: 'bungee',
    overview:
      'Step onto a steel cantilever platform suspended directly above a forested Himalayan gorge and free-fall toward emerald rapids under New Zealand-trained jump masters.',
    safetyProtocols: [
      'SANZ-compliant dual ankle + chest backup harness system',
      'Jump cords retired strictly below 50% manufacturer cycle limit',
      'Pre-jump blood pressure check and certified canyon retrieval team'
    ],
    timeSlots: ['09:00 AM', '11:30 AM', '03:00 PM'],
    packages: [
      { id: 'bungee-83', name: '83m Classic Gorge Bungy', detail: 'Includes Dare-to-Jump certificate & entry', priceInr: 3699, duration: '1 Hour' },
      { id: 'bungee-117', name: '117m Himalayan Ultimate Bungy', detail: 'Highest river-canyon jump + digital certificate', priceInr: 4499, duration: '1.5 Hours' },
      { id: 'bungee-combo', name: 'Bungee + Giant Swing Combo', detail: 'Double adrenaline pass · Save ₹900', priceInr: 6899, duration: '2.5 Hours' }
    ],
    addons: [
      { id: 'dslr-video', label: 'Multi-Angle DSLR + Wrist GoPro Video', priceInr: 950 },
      { id: 'transport-shivpuri', label: 'Shuttle from Laxman Jhula', priceInr: 350 }
    ]
  },
  {
    id: 'bir-billing-paragliding',
    title: 'Bir Billing 2,400m Tandem Paragliding',
    location: 'Bir Billing',
    state: 'Himachal Pradesh',
    category: 'Extreme & Aerial',
    duration: '2 Hours (25 min flight)',
    difficulty: 'Beginner Friendly',
    rating: 4.92,
    reviewCount: 1185,
    basePriceInr: 2899,
    operatorName: 'Dhauladhar Air Club · APPI',
    coordinates: '32.0544° N, 76.7443° E',
    elevationOrStretch: '2,400m ASL Take-off',
    minAge: 12,
    weightRange: '30 – 95 kg',
    imageUrl: '/src/assets/images/adventure_paragliding_bir_1797336693275.jpg',
    plateKind: 'paragliding',
    overview:
      'Take off from the world-famous Billing ridge alongside an APPI-licensed tandem pilot, gliding over terraced Kangra villages and Dhauladhar pine forests to Bir landing zone.',
    safetyProtocols: [
      'APPI & Himachal Tourism certified tandem pilots (1,000+ logged flights)',
      'Reserve parachute, variometer, and live wind-speed dispatch checks',
      '4x4 mountain transfer from Bir Colony to Billing ridge included'
    ],
    timeSlots: ['08:00 AM', '11:00 AM', '04:00 PM'],
    packages: [
      { id: 'para-classic', name: 'Classic Valley Glide (15–20 min)', detail: 'Includes 4x4 take-off transfer & GoPro footage', priceInr: 2899, duration: '2 Hours' },
      { id: 'para-thermal', name: 'High-Thermal Long Flight (30–40 min)', detail: 'Cloud-base soar + mild acro maneuvers on request', priceInr: 4299, duration: '2.5 Hours' }
    ],
    addons: [
      { id: 'insta360-air', label: 'Insta360 Panoramic Flight Edit', priceInr: 650 }
    ]
  },
  {
    id: 'rishikesh-giant-swing',
    title: 'Giant Canyon Swing & Flying Fox Zipline',
    location: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Extreme & Aerial',
    duration: '1.5 Hours',
    difficulty: 'High Adrenaline',
    rating: 4.86,
    reviewCount: 640,
    basePriceInr: 2499,
    operatorName: 'Canyon Edge Jump · SANZ Audited',
    coordinates: '30.0881° N, 78.4140° E',
    elevationOrStretch: '83m Arc · 140 km/h Zipline',
    minAge: 12,
    weightRange: '35 – 115 kg',
    plateKind: 'swing',
    overview:
      'Jump solo or tandem in a seated chest harness and arc smoothly across the valley floor, or race 1 km across twin river valleys on Asia’s longest Flying Fox rig.',
    safetyProtocols: [
      'Triple-redundant dynamic steel cables inspected every morning',
      'Tandem-capable harness option for pairs wanting to jump together',
      'Zero ankle strain — full body seated suspension system'
    ],
    timeSlots: ['09:30 AM', '12:00 PM', '03:30 PM'],
    packages: [
      { id: 'fox-solo', name: '1 km Flying Fox Zipline', detail: 'Can ride solo or tandem up to 3 flyers', priceInr: 2499, duration: '1 Hour' },
      { id: 'swing-solo', name: '83m Giant Canyon Swing', detail: '2-second freefall into smooth valley pendulum', priceInr: 3499, duration: '1.5 Hours' }
    ],
    addons: [
      { id: 'gopro-swing', label: 'Action Cam POV Recording', priceInr: 550 }
    ]
  },
  {
    id: 'tehri-lake-watersports',
    title: 'Tehri Lake Jet Ski, Kayaking & Parasailing',
    location: 'Tehri Lake',
    state: 'Uttarakhand',
    category: 'Water Sports',
    duration: '2 – 3 Hours',
    difficulty: 'Beginner Friendly',
    rating: 4.78,
    reviewCount: 412,
    basePriceInr: 1499,
    operatorName: 'Garhwal Marina Adventures',
    coordinates: '30.3822° N, 78.4811° E',
    elevationOrStretch: '42 sq km Alpine Reservoir',
    minAge: 10,
    weightRange: '30 – 110 kg',
    plateKind: 'kayak',
    overview:
      'Spend an afternoon on the calm emerald waters of Tehri Dam reservoir surrounded by Garhwal peaks—combining high-speed jet skiing, banana rides, and sunset kayaking.',
    safetyProtocols: [
      'USCG-rated buoyancy vests mandatory for every craft',
      'Patrol speedboat monitoring active water lanes continuously',
      'Guided pilot accompaniment for first-time jet ski riders'
    ],
    timeSlots: ['09:00 AM', '12:30 PM', '03:30 PM'],
    packages: [
      { id: 'tehri-kayak', name: '2-Hour Guided Sea Kayaking', detail: 'Single or double touring kayaks + dry bag', priceInr: 1499, duration: '2 Hours' },
      { id: 'tehri-combo', name: 'Tehri 4-Activity Water Pack', detail: 'Jet Ski + Banana Boat + Bumper Ride + Speedboat', priceInr: 2499, duration: '2.5 Hours' },
      { id: 'tehri-para', name: 'Lake Parasailing + Jet Ski Combo', detail: '300 ft boat-towed parasail over the valley', priceInr: 3699, duration: '3 Hours' }
    ],
    addons: [
      { id: 'floating-house-tea', label: 'Floating Marina Lunch Platter', priceInr: 450 }
    ]
  },
  {
    id: 'jim-corbett-jungle-safari',
    title: 'Jim Corbett Open-Gypsy Tiger Safari',
    location: 'Jim Corbett',
    state: 'Uttarakhand',
    category: 'Land & Safaris',
    duration: '3.5 Hours',
    difficulty: 'Beginner Friendly',
    rating: 4.88,
    reviewCount: 730,
    basePriceInr: 5800,
    operatorName: 'Kumaon Wilderness Trackers',
    coordinates: '29.5300° N, 78.7747° E',
    elevationOrStretch: 'Bijrani / Jhirna Core Zones',
    minAge: 5,
    weightRange: 'All weights',
    plateKind: 'safari',
    overview:
      'Venture deep into Sal forests and river grasslands in an authorized 4x4 open Gypsy with a government-registered naturalist tracking Bengal tigers, wild elephants, and hornbills.',
    safetyProtocols: [
      'Official Uttarakhand Forest Department zone permit & GPS-tracked Gypsy',
      'Mandatory trained forest naturalist accompanying each vehicle',
      'Strict zero-offroad ethical wildlife viewing distance guidelines'
    ],
    timeSlots: ['06:00 AM', '02:15 PM'],
    packages: [
      { id: 'corbett-shared', name: 'Per-Seat Shared 4x4 Gypsy Safari', detail: 'Max 6 guests per jeep · Permit & driver included', priceInr: 1950, duration: '3.5 Hours' },
      { id: 'corbett-private', name: 'Private Chartered 4x4 Gypsy (Up to 6)', detail: 'Exclusive jeep + certified wildlife naturalist', priceInr: 5800, duration: '3.5 Hours' }
    ],
    addons: [
      { id: 'binoc-kit', label: 'Nikon Field Binoculars + Birding Guidebook', priceInr: 399 }
    ]
  },
  {
    id: 'jaipur-sunrise-balloon',
    title: 'Jaipur Amber Fort Sunrise Hot Air Balloon',
    location: 'Jaipur',
    state: 'Rajasthan',
    category: 'Extreme & Aerial',
    duration: '3 Hours (60 min flight)',
    difficulty: 'Beginner Friendly',
    rating: 4.94,
    reviewCount: 518,
    basePriceInr: 11500,
    operatorName: 'Rajputana Sky Voyages · DGCA',
    coordinates: '26.9855° N, 75.8513° E',
    elevationOrStretch: '1,200 ft Over Aravalli Hills',
    minAge: 7,
    weightRange: '25 – 120 kg',
    plateKind: 'balloon',
    overview:
      'Drift silently over Amber Fort ramparts, Maota Lake, and ancient Aravalli villages as sunrise warms the pink sandstone ridges of Jaipur.',
    safetyProtocols: [
      'DGCA-approved commercial hot air balloon fleet & international pilots',
      'Real-time meteorological wind telemetry check before inflation',
      'Full chase-crew pickup & post-flight celebratory refreshments'
    ],
    timeSlots: ['05:30 AM'],
    packages: [
      { id: 'balloon-shared', name: 'Shared Basket Sunrise Flight', detail: '60 min flight · Chai & pastries at launch site', priceInr: 11500, duration: '3 Hours' },
      { id: 'balloon-private', name: 'Private Two-Guest Basket Charter', detail: 'Dedicated pilot & custom celebration setup', priceInr: 34000, duration: '3 Hours' }
    ],
    addons: [
      { id: 'jaipur-pickup', label: 'Central Jaipur Hotel Chauffeur Transfer', priceInr: 900 }
    ]
  },
  {
    id: 'shivpuri-riverside-camping',
    title: 'Shivpuri Riverside Bonfire Camp & Night Trail',
    location: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Camping & Stays',
    duration: '20 Hours (Overnight)',
    difficulty: 'Beginner Friendly',
    rating: 4.81,
    reviewCount: 950,
    basePriceInr: 1499,
    operatorName: 'Heval Valley Eco Camps',
    coordinates: '30.1360° N, 78.3879° E',
    elevationOrStretch: 'Riverside Alpine Tents',
    minAge: 6,
    weightRange: 'All weights',
    plateKind: 'camp',
    overview:
      'Fall asleep to the rush of a Himalayan river tributary with Swiss weather-proof tents, acoustic bonfire sessions, guided waterfall walk, and hot buffet meals.',
    safetyProtocols: [
      'Elevated flood-safe campsite terrace with 24/7 camp marshals',
      'Sanitized private washrooms & solar backup lighting throughout camp',
      'First-aid station and clean RO mountain spring drinking water'
    ],
    timeSlots: ['12:00 PM Check-In'],
    packages: [
      { id: 'camp-alpine', name: 'Alpine Tent + 3 Meals & Bonfire', detail: 'Lunch, evening snacks, dinner, breakfast & music', priceInr: 1499, duration: '20 Hours' },
      { id: 'camp-raft-pack', name: 'Overnight Camp + 16 km Rafting Bundle', detail: 'Complete weekend adventure package · Save ₹400', priceInr: 2399, duration: '24 Hours' }
    ],
    addons: [
      { id: 'waterfall-hike', label: 'Guided Secret Waterfall Morning Hike', priceInr: 250 }
    ]
  },
  {
    id: 'goa-grande-island-scuba',
    title: 'Grande Island Scuba Diving & Coral Session',
    location: 'Goa',
    state: 'Goa',
    category: 'Water Sports',
    duration: '5 Hours',
    difficulty: 'Beginner Friendly',
    rating: 4.84,
    reviewCount: 684,
    basePriceInr: 2999,
    operatorName: 'Konkan Dive Center · PADI',
    coordinates: '15.3519° N, 73.7768° E',
    elevationOrStretch: '6m – 12m Arabian Sea Reef',
    minAge: 10,
    weightRange: '35 – 110 kg',
    plateKind: 'scuba',
    overview:
      'Boat out to Grande Island for a confined-water buoyancy briefing followed by a 1-on-1 instructor-guided reef dive among parrotfish, sea urchins, and sunken ship timbers—even for non-swimmers.',
    safetyProtocols: [
      'PADI & SSI Open Water instructors on strict 1:1 underwater ratio',
      'Hydrostatically tested tanks, sanitized mouthpieces & wetsuits',
      'No swimming skill required — confined shallow water practice first'
    ],
    timeSlots: ['07:30 AM', '11:00 AM'],
    packages: [
      { id: 'scuba-discover', name: 'Discover Scuba + Boat Cruise', detail: '20 min underwater dive + snorkeling + lunch on boat', priceInr: 2999, duration: '5 Hours' },
      { id: 'scuba-extended', name: 'Deep Reef 35-Min Dive + Parasailing', detail: 'Extended reef exploration + underwater video', priceInr: 4499, duration: '6 Hours' }
    ],
    addons: [
      { id: 'underwater-video', label: 'Edited Underwater GoPro Video + Photos', priceInr: 500 }
    ]
  },
  {
    id: 'rishikesh-aerial-yoga-aarti',
    title: 'Sunrise Aerial Yoga & Front-Row Ganga Aarti',
    location: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Wellness & Culture',
    duration: '3 Hours',
    difficulty: 'Beginner Friendly',
    rating: 4.91,
    reviewCount: 380,
    basePriceInr: 1299,
    operatorName: 'Tapovan Shala & Heritage Walkers',
    coordinates: '30.1235° N, 78.3294° E',
    elevationOrStretch: 'Riverbank Shala & Parmarth Ghat',
    minAge: 10,
    weightRange: '30 – 100 kg',
    plateKind: 'aarti',
    overview:
      'Begin with a hammock-supported aerial decompression class overlooking the river valley, and return at dusk for a hosted heritage walk to front-row riverside seating at the evening Ganga Aarti.',
    safetyProtocols: [
      'Weight-rated aerial silk rigging tested up to 300 kg load',
      'Small 8-mat class cap with certified Yoga Alliance instructor',
      'Guided heritage escort through crowded ghat lanes at dusk'
    ],
    timeSlots: ['06:30 AM', '04:30 PM'],
    packages: [
      { id: 'aerial-only', name: 'Sunrise Aerial Yoga Session (75 min)', detail: 'Small-group silk flow + herbal kahwa', priceInr: 799, duration: '1.5 Hours' },
      { id: 'aarti-combo', name: 'Aerial Yoga + Guided Ganga Aarti Ghat Pass', detail: 'Morning silk session + evening front-row ghat host', priceInr: 1299, duration: '3 Hours' }
    ],
    addons: [
      { id: 'sound-bath', label: 'Himalayan Singing Bowl Sound Bath Add-On', priceInr: 400 }
    ]
  }
];

export const ADVENTURE_LOCATIONS = [
  'All Cities',
  'Rishikesh',
  'Bir Billing',
  'Tehri Lake',
  'Jim Corbett',
  'Jaipur',
  'Goa'
] as const;
