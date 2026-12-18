import { ClubTrip } from '../types/travel';

export const CLUB_TRIPS: ClubTrip[] = [
  {
    id: 'ladakh-ridge-overland',
    title: 'Ladakh High Passes & Starlight Ridge',
    subtitle: 'Slow overland crossing through Nubra, Pangong, and quiet Ladakhi homestays.',
    region: 'India & Himalayas',
    destination: 'Leh · Nubra · Pangong',
    dates: 'Jun 14 – Jun 21',
    durationDays: 8,
    groupSizeMax: 12,
    spotsLeft: 3,
    priceInr: 42500,
    hostId: 'kabir-mehta',
    hostName: 'Kabir Mehta',
    hostHandle: '@kabir.outdoors',
    hostRole: 'Mountain Photographer & Route Lead',
    imageUrl: '/src/assets/images/hero_nomadmate_expedition_1797336690227.jpg',
    plateTheme: 'ladakh',
    highlights: [
      'Private 4x4 overland convoy with acclimatisation pacing',
      'Sunrise ridge hike above Nubra Valley with local guides',
      'Boutique Ladakhi earth-house stays and stargazing at Hanle'
    ],
    inclusions: [
      '7 nights boutique & homestay accommodation',
      'Inner-line permits & local expedition captain',
      'Daily breakfast, trail lunches & 4x4 transfers',
      'Oxygen-equipped support vehicle across high passes'
    ],
    visaNote: 'Domestic departure from Leh (IXL). Zero visa required for Indian passport holders.',
    itinerary: [
      { day: 1, title: 'Arrive in Leh & Acclimatise', summary: 'Airport pickup, warm butter tea welcome, and slow evening walk through Leh Old Town.' },
      { day: 2, title: 'Sham Valley & Monastery Loop', summary: 'Gentle warm-up drive along the Indus confluence, Likir monastery, and local apricot orchard lunch.' },
      { day: 3, title: 'Khardung La to Nubra Dunes', summary: 'Cross the high pass into Hunder for double-humped camel trails and riverfront camp dinner.' },
      { day: 4, title: 'Turtuk Village Border Trail', summary: 'Spend the day in Balti heritage orchards with home-cooked buckwheat flatbreads.' },
      { day: 5, title: 'Shyok Route to Pangong Lake', summary: 'Dramatic canyon drive emerging onto turquoise Pangong shores before sunset.' },
      { day: 6, title: 'Hanle Dark-Sky Reserve', summary: 'Ride toward the remote observatory village for uninterrupted Milky Way astrophotography.' },
      { day: 7, title: 'Return Ridge Trek & Farewell Table', summary: 'Guided ridge hike above the Indus valley followed by a community Ladakhi feast in Leh.' },
      { day: 8, title: 'Morning Departure', summary: 'Coordinated airport drop-offs and photo archive sharing.' }
    ]
  },
  {
    id: 'amalfi-coastal-sail',
    title: 'Amalfi & Procida Wooden Boat Week',
    subtitle: 'Island-hopping along limestone coves, cliffside lemon groves, and village trattorias.',
    region: 'Europe',
    destination: 'Naples · Procida · Amalfi',
    dates: 'Jul 08 – Jul 14',
    durationDays: 7,
    groupSizeMax: 10,
    spotsLeft: 2,
    priceInr: 138000,
    hostId: 'ananya-rao',
    hostName: 'Ananya Rao',
    hostHandle: '@ananya.tables',
    hostRole: 'Culinary Host & Travel Writer',
    imageUrl: '/src/assets/images/trip_coastal_amalfi_1797336691329.jpg',
    plateTheme: 'amalfi',
    highlights: [
      'Private chartered wooden sailboat skippered along Positano and Capri',
      'Hands-on Campania pasta and limoncello workshop in Ravello',
      'Walk the Path of the Gods at sunrise before day-trippers arrive'
    ],
    inclusions: [
      '6 nights coastal villa & boutique harbour stays',
      '2 full-day private boat charters with skipper',
      'Schengen visa documentation & appointment checklist',
      'Curated dinners and Naples arrival transfers'
    ],
    visaNote: 'Full Schengen visa packet, hotel vouchers, and itinerary letters included 45 days prior.',
    itinerary: [
      { day: 1, title: 'Naples Espresso Meet & Ferry to Procida', summary: 'Meet the crew at Naples port and cross to pastel-painted Procida harbour.' },
      { day: 2, title: 'Ischia Thermal Coves by Sail', summary: 'Board our wooden boat for a full day anchoring at quiet swimming bays.' },
      { day: 3, title: 'Positano & Cliffside Check-In', summary: 'Coastal transfer to our Praiano terrace house overlooking the Tyrrhenian Sea.' },
      { day: 4, title: 'Path of the Gods Dawn Hike', summary: 'Early morning ridge walk above Positano followed by beach club downtime.' },
      { day: 5, title: 'Ravello Lemon Groves & Cooking Table', summary: 'Private garden lunch and handmade scialatielli pasta session.' },
      { day: 6, title: 'Capri Blue Grotto & Farewell Sunset Sail', summary: 'Circle the Faraglioni stacks with aperitivo on deck.' },
      { day: 7, title: 'Return to Naples', summary: 'Morning group espresso and express transfers to Naples Central or airport.' }
    ]
  },
  {
    id: 'kyoto-craft-ramen',
    title: 'Kyoto Craft, Tea & Midnight Izakaya',
    subtitle: 'A design-forward week exploring wooden machiya alleys, pottery kilns, and Osaka food stalls.',
    region: 'East Asia',
    destination: 'Kyoto · Uji · Osaka',
    dates: 'Sep 18 – Sep 24',
    durationDays: 7,
    groupSizeMax: 12,
    spotsLeft: 4,
    priceInr: 124000,
    hostId: 'devika-sen',
    hostName: 'Devika Sen',
    hostHandle: '@devika.studio',
    hostRole: 'Architectural Designer & Ceramicist',
    imageUrl: '/src/assets/images/trip_kyoto_lanterns_1797336691939.jpg',
    plateTheme: 'kyoto',
    highlights: [
      'Private after-hours wooden temple garden walk in Higashiyama',
      'Matcha grinding and tea-ceremony session in historic Uji',
      'Small-group street food crawl through Osaka Shinsekai'
    ],
    inclusions: [
      '6 nights restored machiya & design hotel stays',
      'ICOCA transit card & Shinkansen regional rail tickets',
      'Japan e-Visa guidance & curated city pocket map',
      'Welcome kaiseki dinner & pottery studio entry'
    ],
    visaNote: 'Complete Japan tourist visa assistance and confirmed stay vouchers supplied upon deposit.',
    itinerary: [
      { day: 1, title: 'Arrival & Pontocho Lantern Walk', summary: 'Check into our Kyoto machiya stay and gather for an intimate izakaya welcome.' },
      { day: 2, title: 'Fushimi Inari at First Light', summary: 'Beat the crowds at dawn, then visit a third-generation sake brewery.' },
      { day: 3, title: 'Arashiyama Bamboo & Ceramic Studio', summary: 'Morning river walk and hands-on wheel-throwing with a Kyoto master.' },
      { day: 4, title: 'Uji Matcha Farms & Tea House', summary: 'Short train south to stone-mill ceremonial Uji matcha.' },
      { day: 5, title: 'Philosopher’s Path & Indie Bookshops', summary: 'Slow architectural walk through Nishijin weaving studios and kissaten coffee bars.' },
      { day: 6, title: 'Osaka Dotonbori & Kuromon Market', summary: 'Evening street-food tasting trail across Osaka back-alleys.' },
      { day: 7, title: 'Farewell Breakfast & Kansai Transfers', summary: 'Wrap up with group polaroids and airport rail guidance.' }
    ]
  },
  {
    id: 'bir-spiti-paragliding-camp',
    title: 'Himachal Sky & Spiti Trail Collective',
    subtitle: 'Combine Bir Billing mountain flights with remote pine camps and Tibetan monastery trails.',
    region: 'India & Himalayas',
    destination: 'Bir Billing · Barot · Tirthan',
    dates: 'Oct 04 – Oct 09',
    durationDays: 6,
    groupSizeMax: 14,
    spotsLeft: 5,
    priceInr: 29500,
    hostId: 'rohan-verma',
    hostName: 'Rohan Verma',
    hostHandle: '@rohan.trails',
    hostRole: 'Adventure Filmmaker & Trek Leader',
    imageUrl: '/src/assets/images/adventure_paragliding_bir_1797336693275.jpg',
    plateTheme: 'spiti',
    highlights: [
      'Certified tandem paragliding flight from 2,400m Billing take-off',
      'Riverside glamping & acoustic bonfire evenings in Barot Valley',
      'Hidden waterfall hikes and Tibetan cafe crawl in Bir Colony'
    ],
    inclusions: [
      '5 nights mountain cottages & riverside tents',
      'Tandem flight with GoPro footage included',
      'All ground transport from Chandigarh / Delhi overnight',
      'Daily breakfast, mountain dinners & local guides'
    ],
    visaNote: 'Overnight Volvo & private tempo traveller pickup from Delhi / Chandigarh included.',
    itinerary: [
      { day: 1, title: 'Arrive in Bir & Sunset Landing Site', summary: 'Check into stone cottages, chai at Chokling Monastery, and landing-zone sunset.' },
      { day: 2, title: 'Billing Ridge Tandem Flight', summary: 'Morning jeep ascent to 2,400m take-off for a 20-minute thermal flight over Kangra Valley.' },
      { day: 3, title: 'Drive to Barot Trout Valley', summary: 'Cross pine ridgelines to riverside cedar camps and Uhl river trail.' },
      { day: 4, title: 'Winch Ridge Hike & Bonfire', summary: 'Guided forest hike to a ridge meadow with local Himachali dham dinner.' },
      { day: 5, title: 'Gunehar Waterfall & Pottery Afternoon', summary: 'Return to Bir for riverside dip and evening acoustic jam.' },
      { day: 6, title: 'Morning Market & Departure', summary: 'Wrap up with Tibetan thukpa lunch and evening bus back.' }
    ]
  }
];

export const CLUB_TESTIMONIALS = [
  {
    name: 'Meera Krishnan',
    role: 'Product Designer, Bengaluru',
    trip: 'Amalfi & Procida Week · July Batch',
    quote: 'I joined solo knowing nobody. By day two on the wooden sailboat in Ischia, twelve strangers felt like a university reunion—without any of the planning stress.'
  },
  {
    name: 'Arjun Malhotra',
    role: 'Founder, Delhi NCR',
    trip: 'Ladakh High Passes · June Batch',
    quote: 'NomadMate handled permits, backup oxygen, and homestay hosts seamlessly. Having a photographer lead the pacing meant we hit every ridge at golden hour.'
  },
  {
    name: 'Sanya Kapoor',
    role: 'Creative Strategist, Mumbai',
    trip: 'Kyoto Craft & Tea · September Batch',
    quote: 'My Japan visa packet arrived completely organized 40 days out, and the back-alley machiya dinner alone was worth the entire flight.'
  }
];
