/*
==========================================================================
  Studio Mogli Language Pack — English
  Project: Taxi vip - Transfer Aeropuerto
==========================================================================
*/
window.SM_LANGS = window.SM_LANGS || {};

window.SM_LANGS.en = {
  code: 'en',
  label: 'EN',
  meta: {
    title: 'Taxi vip - Transfer Aeropuerto | San Pedro de Atacama ↔ Calama (CJC)',
    description: 'Private 24/7 airport transfers between Calama El Loa Airport (CJC) and San Pedro de Atacama. 4.7-star Google rating. Direct WhatsApp booking with Edson.'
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
      meta: '~1h 15m · Private arrivals pickup',
      full: 'Calama El Loa Airport (CJC) → San Pedro de Atacama'
    },
    spa_to_cjc: {
      label: 'San Pedro → Calama Airport',
      meta: '~1h 15m · Punctual hotel departure',
      full: 'San Pedro de Atacama → Calama El Loa Airport (CJC)'
    },
    round_trip: {
      label: 'Round Trip (CJC ↔ San Pedro)',
      meta: 'Lock arrival & return in one message',
      full: 'Round-Trip Calama Airport Transfer (CJC ↔ San Pedro)'
    },
    local_spa: {
      label: 'Local San Pedro / Dawn Pickup',
      meta: 'Balloons, lodges, Quitor & night rides',
      full: 'Local / Pre-Dawn Pickup in San Pedro de Atacama'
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
      meta: 'Custom group inquiry'
    }
  },
  wa: {
    general: "Hello Edson! I'd like to request a rate for a private transfer with Taxi vip - Transfer Aeropuerto.",
    vehicle: "Hello Edson! I'd like to reserve the private sedan (Nissan Versa, 1–4 passengers) for a transfer in San Pedro de Atacama.",
    group: "Hello Edson! We are traveling with 5+ passengers. Could you let us know our options for arranging a transfer?",
    routeIntro: "Hello Edson! I'd like to check the rate for a private transfer:\n• Route: ",
    localIntro: "Hello Edson! I'd like to schedule a local ride in San Pedro de Atacama to/from: ",
    quoteIntro: "Hello Edson! I'd like a quote for a private transfer:",
    quoteRoute: 'Route',
    quotePax: 'Passengers',
    quoteDate: 'Date',
    destinations: {
      'San Pedro Centro': 'San Pedro Centro',
      'Camino a Quitor': 'Camino a Quitor',
      'Hot Air Balloon Zone': 'Hot Air Balloon Zone',
      'Outer Hotels & Lodges': 'Outer Hotels & Lodges'
    }
  },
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
    nav_routes: 'Airport Route',
    nav_vehicle: 'The Vehicle',
    nav_local: '24/7 Pickups',
    nav_trust: 'Google Rating (4.7★)',
    nav_whatsapp: 'WhatsApp',

    hero_trust_pill: '4.7 · 15 Google Reviews · Open 24/7 ↗',
    hero_corridor_badge: 'CJC ↔ SAN PEDRO · ~100 KM',
    hero_headline: 'Private Calama Airport Transfers to <span class="text-ochre">San Pedro de Atacama.</span>',
    hero_subheadline: 'Direct door-to-door private sedan with Edson. Zero shared-van delays, 24/7 flight pickups from El Loa Airport (CJC), and instant confirmation on WhatsApp.',
    hero_perk_1: '100% Private Sedan (1–4 Pax)',
    hero_perk_2: '24/7 Dawn & Late-Night Pickups',
    hero_perk_3: 'Direct Contact with Driver',

    quote_eyebrow: 'INSTANT WHATSAPP QUOTE',
    quote_title: 'Coordinate Your Atacama Transfer',
    quote_online: '24/7 Direct',
    quote_route_label: 'Route',
    quote_pax_label: 'Passengers',
    quote_date_label: 'Date (Optional)',
    quote_cta: 'Check Rate on WhatsApp',
    quote_note: 'Direct message to Edson (+56 9 3268 0150) · Zero agency fees',
    cal_clear: 'Clear',
    cal_today: 'Today',

    routes_eyebrow: 'EL LOA AIRPORT CORRIDOR',
    routes_title: 'Direct Between Calama (CJC) & San Pedro de Atacama',
    routes_subtitle: 'Skip crowded shared minivans that stop at ten hotels before yours. Step outside El Loa arrivals straight into a private air-conditioned sedan waiting exclusively for you.',
    stat_distance: '~100 KM DESERT HIGHWAY',
    stat_duration: '~1H 15M DIRECT',
    stat_private: 'PRIVATE SEDAN',
    airport_caption: 'El Loa Airport (CJC) · Arrivals Curbside Pickup',

    route_popular_tag: 'MOST REQUESTED',
    route_time_approx: '~1h 15m',
    route_1_title: 'Calama Airport (CJC) → San Pedro de Atacama',
    route_1_desc: 'Private arrivals pickup at El Loa Terminal with flight-time coordination and direct drop-off at your hotel, lodge, or Airbnb.',
    badge_private: '✓ 100% Private Ride',
    badge_flight: '✓ Flight Coordination',
    badge_door: '✓ Door-to-Door',
    route_cta: 'Check Rate on WhatsApp',

    route_2_title: 'San Pedro de Atacama → Calama Airport (CJC)',
    route_2_desc: 'Punctual pickup directly from your San Pedro accommodation—built for early-morning departures and late-night flights out of Calama.',
    badge_247: '✓ 24/7 Departures',
    badge_ac: '✓ Climate Controlled',

    route_round_tag: '2 WAYS',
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
    spec_driver_val: 'Direct Driver Contact',
    vehicle_cta: 'Reserve Private Sedan on WhatsApp',
    vehicle_group_link: 'Traveling with 5+ passengers? Ask Edson on WhatsApp →',

    local_eyebrow: '24/7 SCHEDULED LOCAL TRANSFERS',
    local_title: 'Pre-Dawn, Stargazing & San Pedro Pickups',
    local_subtitle: 'Atacama schedules start before sunrise and end after midnight. Pre-book reliable private rides around San Pedro de Atacama when regular street taxis are unavailable.',
    local_card1_badge: 'PRE-DAWN · 24/7',
    local_card1_title: 'Pre-Dawn & Balloon Launch Pickups',
    local_card1_desc: 'Reliable 5:00 AM–6:00 AM private transfers from your hotel to hot air balloon meeting points, early desert departures, and sunrise drop-offs.',
    local_card2_badge: 'LODGES & NIGHT RIDES',
    local_card2_title: 'Outer Lodges, Quitor & Night Pickups',
    local_card2_desc: 'Safe, scheduled point-to-point rides between San Pedro town center, Camino a Quitor lodges, desert viewpoints, and late-night stargazing returns.',
    local_chips_prompt: 'TAP A ZONE TO MESSAGE EDSON DIRECTLY:',
    chip_centro: 'San Pedro Centro',
    chip_quitor: 'Camino a Quitor',
    chip_balloon: 'Hot Air Balloon Zone',
    chip_lodges: 'Outer Hotels & Lodges',

    trust_rating_meta: 'VERIFIED ON GOOGLE MAPS · 15 REVIEWS',
    trust_title: 'Trusted Local Service in San Pedro de Atacama',
    trust_desc: 'Check real traveler feedback and exact base location directly on our official Google Maps listing before you book.',
    trust_cta: 'Read Reviews on Google Maps ↗',
    reviews_swipe_hint: 'Swipe to read verified traveler reviews →',
    rev_google_label: 'Verified Google Review',
    rev_verify: 'Verify on Maps ↗',

    steps_eyebrow: 'ZERO-FRICTION BOOKING',
    steps_title: 'How Your Transfer Works',
    step_1_title: 'Share Flight & Time on WhatsApp',
    step_1_desc: 'Send your Calama (CJC) flight time or San Pedro hotel address and passenger count directly to Edson.',
    step_2_title: 'Get Direct Rate from Edson',
    step_2_desc: 'Receive a clear private fare immediately on WhatsApp with pickup confirmation and zero platform markups.',
    step_3_title: 'Meet Outside Arrivals / Your Hotel',
    step_3_desc: 'Step out to your private dark grey Nissan Versa for a quiet, direct ride across the Atacama desert.',

    footer_host: 'Driver & Direct Dispatch: Edson',
    footer_about: '24/7 private airport transfers between El Loa Airport in Calama (CJC) and San Pedro de Atacama, plus pre-scheduled local desert pickups.',
    footer_hours: 'Open 24 Hours · Monday to Sunday',
    footer_cta: 'Message Edson on WhatsApp →',
    footer_map_caption: 'Camino a Quitor · San Pedro de Atacama',
    footer_open_maps: 'Open Official Google Listing ↗',
    footer_rights: 'All rights reserved.',
    credit_powered: 'Powered by',

    sticky_reviews: '(15 Reviews)',
    sticky_cta: 'Book on WhatsApp'
  }
};