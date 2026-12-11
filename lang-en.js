/*
==========================================================================
  Studio Mogli Language Pack — English
  Project: Taxi vip - Transfer Aeropuerto × Cielo del Desierto
==========================================================================
*/
window.SM_LANGS = window.SM_LANGS || {};

window.SM_LANGS.en = {
  code: 'en',
  label: 'EN',
  meta: {
    title: 'Taxi vip - Transfer Aeropuerto & Cielo del Desierto | San Pedro de Atacama',
    description: 'Private Calama Airport (CJC) transfers ($90.000 CLP), 9 private Atacama excursions, and Hot Air Balloon flights in San Pedro de Atacama with Edson. 4.7★ on Google.'
  },
  calendar: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    shortMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    placeholder: 'Select date'
  },
  routes: {
    cjc_to_spa: {
      label: 'Calama Airport → San Pedro',
      meta: '$90.000 CLP · ~1h 15m · Private vehicle',
      full: 'Calama El Loa Airport (CJC) → San Pedro de Atacama ($90.000 CLP)'
    },
    spa_to_cjc: {
      label: 'San Pedro → Calama Airport',
      meta: '$90.000 CLP · ~1h 15m · Hotel pickup',
      full: 'San Pedro de Atacama → Calama El Loa Airport (CJC) ($90.000 CLP)'
    },
    round_trip: {
      label: 'Round Trip (CJC ↔ San Pedro)',
      meta: '$180.000 CLP · Arrival & return secured',
      full: 'Round-Trip Calama Airport Transfer (CJC ↔ San Pedro) ($180.000 CLP)'
    },
    private_tour: {
      label: 'Private Atacama Excursion',
      meta: 'From $70.000 CLP · Cielo del Desierto',
      full: 'Private Excursion in San Pedro de Atacama (Cielo del Desierto)'
    },
    balloon: {
      label: 'Hot Air Balloon Experience',
      meta: '$300.000 CLP / person · 45 min – 1 hr',
      full: 'Hot Air Balloon Experience ($300.000 CLP per person)'
    }
  },
  pax: {
    '1-2': {
      label: '1–2 Passengers',
      meta: 'Private Sedan · Nissan Versa'
    },
    '3-4': {
      label: '3–4 Passengers',
      meta: 'Private Sedan · Nissan Versa'
    },
    '5+': {
      label: '5+ Passengers',
      meta: 'Direct group inquiry'
    }
  },
  wa: {
    general: "Hello Edson! I'd like to check availability with Taxi vip / Cielo del Desierto in San Pedro de Atacama.",
    vehicle: "Hello Edson! I'd like to reserve your private sedan (Nissan Versa, 1–4 passengers) in San Pedro de Atacama.",
    group: "Hello Edson! We are traveling with 5+ passengers. Could you share our options for coordinating a transfer or excursion?",
    balloon: "Hello Edson! I'd like to book the Hot Air Balloon Experience ($300.000 CLP per person, 45 min to 1 hr flight) in San Pedro de Atacama.",
    routeIntro: "Hello Edson! I'd like to book a private transfer:\n• Service: ",
    tourIntro: "Hello Edson! I'd like to book this private excursion with Cielo del Desierto:\n• Excursion: ",
    tourRateLabel: 'Published rate',
    localIntro: "Hello Edson! I'd like to schedule a local ride in San Pedro de Atacama to/from: ",
    quoteIntro: "Hello Edson! I'd like to coordinate and book:",
    quoteRoute: 'Service / Route',
    quotePax: 'Passengers',
    quoteDate: 'Date',
    destinations: {
      'San Pedro Centro': 'San Pedro Centro',
      'Camino a Quitor': 'Camino a Quitor',
      'Hot Air Balloon Zone': 'Hot Air Balloon Zone',
      'Outer Hotels & Lodges': 'Outer Hotels & Lodges'
    }
  },
  tours: [
    {
      id: 'chaxa',
      name: 'Chaxa Lagoon',
      price: '$80.000 CLP',
      badge: '1H 20M WAIT',
      inclusion: 'Includes 1 hour and 20 minutes of waiting time with private transport.',
      featured: false
    },
    {
      id: 'cejar',
      name: 'Laguna Cejar',
      price: '$80.000 CLP',
      badge: '1H 20M WAIT',
      inclusion: 'Includes 1 hour and 20 minutes of waiting time with private transport.',
      featured: false
    },
    {
      id: 'piedras_rojas',
      name: 'Piedras Rojas + Altiplanic Lagoons',
      price: '$180.000 CLP',
      badge: 'ALTIPLANO',
      inclusion: 'Includes 1 hour and 30 minutes of waiting time on a private route.',
      featured: true
    },
    {
      id: 'valle_luna',
      name: 'Valle de la Luna (Moon Valley)',
      price: '$80.000 CLP',
      badge: 'FULL ROUTE',
      inclusion: 'Private service throughout the entire tour.',
      featured: false
    },
    {
      id: 'valle_muerte',
      name: 'Valle de la Muerte (Death Valley)',
      price: '$70.000 CLP',
      badge: 'FULL ROUTE',
      inclusion: 'Private service throughout the entire tour.',
      featured: false
    },
    {
      id: 'vallecito',
      name: 'Vallecito + Magic Bus',
      price: '$80.000 CLP',
      badge: 'FULL ROUTE',
      inclusion: 'Private service throughout the entire tour.',
      featured: false
    },
    {
      id: 'tatio',
      name: 'El Tatio Geysers',
      price: '$220.000 CLP',
      badge: 'ALL-INCLUSIVE',
      inclusion: 'Full service, all-inclusive.',
      featured: true
    },
    {
      id: 'puritama',
      name: 'Puritama Hot Springs',
      price: '$80.000 CLP',
      badge: '~1H 20M WAIT',
      inclusion: 'Includes approximately 1 hour and 20 minutes of waiting time.',
      featured: false
    },
    {
      id: 'puri_libre',
      name: 'Puri Libre',
      price: '$70.000 CLP',
      badge: '1H WAIT',
      inclusion: 'Includes 1 hour of waiting time with private service.',
      featured: false
    }
  ],
  reviews: [
    {
      author: 'Thomas Stur · Local Guide',
      rating: 5,
      tag: 'Airport & WhatsApp',
      text: 'Great experience with Edson getting from San Pedro to the Airport. Organising via WhatsApp was easy (cash or Chilean bank transfer), Edson was there on time and kindly waited when we were running late & he was friendly. Would definitely reach out to Edson if we were in San Pedro again.'
    },
    {
      author: 'Alexis Arroyo',
      rating: 5,
      tag: 'Airport Pickup & Honesty',
      text: 'We contacted Edson before leaving Mexico to pick us up at the airport, and he was quite punctual and very presentable. A friend left his cell phone in the car, and Edson kindly arranged to return it the next day. He also gave great local tips like Baltinache Lagoon and food to try. Highly recommend.'
    },
    {
      author: 'Maite Sanchez Martín',
      rating: 5,
      tag: 'Atacama Excursions',
      text: "We hired Edson for excursions in San Pedro de Atacama. It was a stroke of luck—he is very reliable, punctual, drives carefully, has very good prices, and is an extraordinary person. The trips were very enjoyable thanks to Edson. I recommend him 100%; you won't regret it."
    }
  ],
  ui: {
    nav_routes: 'Airport ($90k)',
    nav_tours: 'Excursions & Balloon',
    nav_vehicle: 'The Vehicle',
    nav_trust: 'Reviews (4.7★)',
    nav_whatsapp: 'WhatsApp',

    hero_trust_pill: '4.7 · 15 Google Reviews · Open 24/7 ↗',
    hero_corridor_badge: 'AIRPORT $90.000 CLP · PRIVATE TOURS',
    hero_headline: 'Private Transfers & Excursions in <span class="text-ochre">San Pedro de Atacama.</span>',
    hero_subheadline: 'Calama Airport (CJC) to San Pedro for $90.000 CLP, 9 private excursions with Cielo del Desierto, and sunrise Hot Air Balloon flights booked directly with Edson.',
    hero_perk_1: 'Private CJC Transfer ($90.000 CLP)',
    hero_perk_2: '9 Private Excursions & Balloon',
    hero_perk_3: 'Direct 24/7 Contact with Edson',

    quote_eyebrow: 'DIRECT WHATSAPP BOOKING',
    quote_title: 'Coordinate Your Transfer or Tour',
    quote_online: '24/7 Direct',
    quote_route_label: 'Service / Route',
    quote_pax_label: 'Passengers',
    quote_date_label: 'Date (Optional)',
    quote_cta: 'Book on WhatsApp',
    quote_note: 'Direct message to Edson (+56 9 3268 0150) · Clear CLP rates',
    cal_clear: 'Clear',
    cal_today: 'Today',

    routes_eyebrow: 'TAXI VIP · EL LOA AIRPORT CORRIDOR',
    routes_title: 'Direct Between Calama (CJC) & San Pedro de Atacama',
    routes_subtitle: 'Skip crowded shared minivans that stop at ten hotels before yours. Step outside El Loa arrivals straight into a private air-conditioned sedan at a fixed rate.',
    stat_rate: '$90.000 CLP · PRIVATE VEHICLE',
    stat_duration: '~1H 15M DIRECT',
    stat_distance: '~100 KM HIGHWAY',
    airport_caption: 'El Loa Airport (CJC) · Arrivals Curbside Pickup',

    route_popular_tag: 'MOST REQUESTED',
    route_time_approx: '~1h 15m',
    route_price_unit: 'per private vehicle',
    route_1_title: 'Calama Airport (CJC) → San Pedro de Atacama',
    route_1_desc: 'Private arrivals pickup at El Loa Terminal with flight-time coordination and direct drop-off at your hotel, lodge, or Airbnb.',
    badge_private: '✓ 100% Private Ride',
    badge_flight: '✓ Flight Coordination',
    badge_door: '✓ Door-to-Door',
    route_cta_book: 'Book Transfer on WhatsApp',

    route_2_title: 'San Pedro de Atacama → Calama Airport (CJC)',
    route_2_desc: 'Punctual pickup directly from your San Pedro accommodation—built for early-morning departures and late-night flights out of Calama.',
    badge_247: '✓ 24/7 Departures',
    badge_ac: '✓ Climate Controlled',

    route_round_tag: '2 WAYS',
    route_round_unit: 'arrival + departure',
    route_3_title: 'Round-Trip Airport Transfer (CJC ↔ SPA)',
    route_3_desc: 'Lock both your arrival and departure transfers in a single WhatsApp chat with Edson so your return ride is secured before you land.',
    badge_one_driver: '✓ Same Trusted Driver',
    badge_direct: '✓ Zero Middlemen',

    vehicle_photo_badge: 'ACTUAL VEHICLE · 1–4 PAX',
    vehicle_eyebrow: 'YOUR PRIVATE VEHICLE',
    vehicle_title: 'Modern Nissan Versa Private Sedan',
    vehicle_desc: 'Travel across the Atacama desert in a clean, well-maintained dark grey sedan reserved exclusively for your party—no cramped van benches, no extra stops, and direct communication with your driver from landing to drop-off.',
    spec_pax_label: 'CAPACITY',
    spec_pax_val: '1–4 Passengers',
    spec_cabin_label: 'COMFORT',
    spec_cabin_val: 'Private A/C Cabin',
    spec_bags_label: 'LUGGAGE',
    spec_bags_val: 'Dedicated Trunk Space',
    spec_driver_label: 'SERVICE',
    spec_driver_val: 'Direct 24/7 Contact',
    vehicle_cta: 'Reserve Private Sedan on WhatsApp',
    vehicle_group_link: 'Traveling with 5+ passengers? Ask Edson on WhatsApp →',

    tours_eyebrow: 'CIELO DEL DESIERTO · PRIVATE TOURS',
    tours_title: 'Private Atacama Excursions & Hot Air Balloon',
    tours_subtitle: 'Explore San Pedro de Atacama at your own pace in a private vehicle with transparent CLP rates—no crowded tour buses, with dedicated waiting time or full-route service.',
    tours_scenic_caption: 'Private Desert Routes · Official CLP Rates',

    balloon_badge: 'SIGNATURE EXPERIENCE · SUNRISE',
    balloon_eyebrow: 'HOT AIR BALLOON EXPERIENCE',
    balloon_title: 'Fly Over the Atacama Desert at Sunrise',
    balloon_desc: 'A unique sunrise flight to take in the sweeping landscapes of San Pedro de Atacama from above, coordinated directly with Edson.',
    balloon_price_label: 'RATE',
    balloon_per_person: '/ person',
    balloon_duration_label: 'FLIGHT TIME',
    balloon_duration_val: '45 min – 1 hr approx.',
    balloon_cta: 'Book Balloon Flight on WhatsApp',

    excursions_eyebrow: '9 PRIVATE EXCURSIONS · OFFICIAL RATES',
    excursions_note: 'Rates shown in Chilean Pesos (CLP) per private vehicle · Tap any tour to reserve directly via WhatsApp.',
    tour_cta: 'Book on WhatsApp',

    trust_rating_meta: 'VERIFIED ON GOOGLE MAPS · 15 REVIEWS',
    trust_title: 'Trusted Local Service in San Pedro de Atacama',
    trust_desc: 'Check real traveler feedback and exact base location directly on our official Google Maps listing before you book.',
    trust_cta: 'Read Reviews on Google Maps ↗',
    reviews_swipe_hint: 'Swipe to read verified traveler reviews →',
    rev_google_label: 'Verified Google Review',
    rev_verify: 'Verify on Maps ↗',

    steps_eyebrow: 'ZERO-FRICTION BOOKING',
    steps_title: 'How Your Booking Works',
    step_1_title: 'Pick Your Transfer or Excursion',
    step_1_desc: 'Send your Calama (CJC) flight time, San Pedro hotel, or chosen private excursion directly to Edson on WhatsApp.',
    step_2_title: 'Direct Confirmation with Edson',
    step_2_desc: 'Receive your pickup time and clear CLP rate right away on WhatsApp—pay in cash or via Chilean bank transfer.',
    step_3_title: 'Enjoy Atacama Privately',
    step_3_desc: 'Meet your private dark grey Nissan Versa on time outside arrivals or your hotel for a smooth, direct desert ride.',

    footer_host: 'Driver & Direct Dispatch: Edson',
    footer_about: '24/7 private airport transfers between El Loa Airport in Calama (CJC) and San Pedro de Atacama ($90.000 CLP), plus private desert excursions and Hot Air Balloon experiences.',
    footer_hours: 'Open 24 Hours · Monday to Sunday',
    footer_cta: 'Message Edson on WhatsApp →',
    footer_map_caption: 'San Pedro de Atacama · Official Profiles:',
    footer_rights: 'All rights reserved.',
    credit_powered: 'Powered by',

    sticky_reviews: '(15 Reviews)',
    sticky_cta: 'Book on WhatsApp'
  }
};
