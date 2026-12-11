/*
==========================================================================
  Studio Mogli Language Pack — Español (Chile / Atacama)
  Project: Taxi vip - Transfer Aeropuerto × Cielo del Desierto
==========================================================================
*/
window.SM_LANGS = window.SM_LANGS || {};

window.SM_LANGS.es = {
  code: 'es',
  label: 'ES',
  meta: {
    title: 'Taxi vip - Transfer Aeropuerto & Cielo del Desierto | San Pedro de Atacama',
    description: 'Traslados privados Aeropuerto de Calama (CJC) a San Pedro de Atacama ($90.000 CLP), 9 excursiones privadas y vuelos en globo aerostático con Edson. 4.7★ en Google.'
  },
  calendar: {
    months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
    shortMonths: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    weekdays: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'],
    placeholder: 'Elegir fecha'
  },
  routes: {
    cjc_to_spa: {
      label: 'Aeropuerto Calama → San Pedro',
      meta: '$90.000 CLP · ~1h 15m · Vehículo privado',
      full: 'Aeropuerto El Loa de Calama (CJC) → San Pedro de Atacama ($90.000 CLP)'
    },
    spa_to_cjc: {
      label: 'San Pedro → Aeropuerto Calama',
      meta: '$90.000 CLP · ~1h 15m · Salida desde tu hotel',
      full: 'San Pedro de Atacama → Aeropuerto El Loa de Calama (CJC) ($90.000 CLP)'
    },
    round_trip: {
      label: 'Ida y Vuelta (CJC ↔ San Pedro)',
      meta: '$180.000 CLP · Llegada y regreso asegurados',
      full: 'Traslado Ida y Vuelta Aeropuerto de Calama (CJC ↔ San Pedro) ($180.000 CLP)'
    },
    private_tour: {
      label: 'Excursión Privada en Atacama',
      meta: 'Desde $70.000 CLP · Cielo del Desierto',
      full: 'Excursión Privada en San Pedro de Atacama (Cielo del Desierto)'
    },
    balloon: {
      label: 'Experiencia en Globos Aerostáticos',
      meta: '$300.000 CLP / persona · 45 min – 1 hr',
      full: 'Experiencia en Globos Aerostáticos ($300.000 CLP por persona)'
    }
  },
  pax: {
    '1-2': {
      label: '1–2 Pasajeros',
      meta: 'Sedán Privado · Nissan Versa'
    },
    '3-4': {
      label: '3–4 Pasajeros',
      meta: 'Sedán Privado · Nissan Versa'
    },
    '5+': {
      label: '5+ Pasajeros',
      meta: 'Consulta directa para grupo'
    }
  },
  wa: {
    general: '¡Hola Edson! Quisiera consultar disponibilidad con Taxi vip / Cielo del Desierto en San Pedro de Atacama.',
    vehicle: '¡Hola Edson! Quisiera reservar su sedán privado (Nissan Versa, 1–4 pasajeros) en San Pedro de Atacama.',
    group: '¡Hola Edson! Viajamos en un grupo de 5 o más personas. ¿Nos podría orientar sobre opciones para coordinar nuestro traslado o excursión?',
    balloon: '¡Hola Edson! Quisiera reservar la Experiencia en Globos Aerostáticos ($300.000 CLP por persona, vuelo de 45 min a 1 hora) en San Pedro de Atacama.',
    routeIntro: '¡Hola Edson! Quisiera reservar un traslado privado:\n• Servicio: ',
    tourIntro: '¡Hola Edson! Quisiera reservar esta excursión privada con Cielo del Desierto:\n• Excursión: ',
    tourRateLabel: 'Tarifa publicada',
    localIntro: '¡Hola Edson! Quisiera coordinar un traslado local en San Pedro de Atacama hacia/desde: ',
    quoteIntro: '¡Hola Edson! Quisiera coordinar y reservar:',
    quoteRoute: 'Servicio / Ruta',
    quotePax: 'Pasajeros',
    quoteDate: 'Fecha',
    destinations: {
      'San Pedro Centro': 'San Pedro Centro',
      'Camino a Quitor': 'Camino a Quitor',
      'Hot Air Balloon Zone': 'Zona de Globos Aerostáticos',
      'Outer Hotels & Lodges': 'Hoteles y Lodges en las Afueras'
    }
  },
  tours: [
    {
      id: 'chaxa',
      name: 'Chaxa',
      price: '$80.000 CLP',
      badge: 'ESPERA 1H 20M',
      inclusion: 'Incluye 1 hora y 20 minutos de espera en traslado privado.',
      featured: false
    },
    {
      id: 'cejar',
      name: 'Laguna Cejar',
      price: '$80.000 CLP',
      badge: 'ESPERA 1H 20M',
      inclusion: 'Incluye 1 hora y 20 minutos de espera en traslado privado.',
      featured: false
    },
    {
      id: 'piedras_rojas',
      name: 'Piedras Rojas + Lagunas Altiplánicas',
      price: '$180.000 CLP',
      badge: 'ALTIPLANO',
      inclusion: 'Incluye 1 hora y 30 minutos de espera en ruta privada.',
      featured: true
    },
    {
      id: 'valle_luna',
      name: 'Valle de la Luna',
      price: '$80.000 CLP',
      badge: 'RECORRIDO COMPLETO',
      inclusion: 'Servicio privado durante todo el recorrido.',
      featured: false
    },
    {
      id: 'valle_muerte',
      name: 'Valle de la Muerte',
      price: '$70.000 CLP',
      badge: 'RECORRIDO COMPLETO',
      inclusion: 'Servicio privado durante todo el recorrido.',
      featured: false
    },
    {
      id: 'vallecito',
      name: 'Vallecito + Autobús Mágico',
      price: '$80.000 CLP',
      badge: 'RECORRIDO COMPLETO',
      inclusion: 'Servicio privado durante todo el recorrido.',
      featured: false
    },
    {
      id: 'tatio',
      name: 'Géiseres del Tatio',
      price: '$220.000 CLP',
      badge: 'TODO INCLUIDO',
      inclusion: 'Servicio completo, todo incluido.',
      featured: true
    },
    {
      id: 'puritama',
      name: 'Termas de Puritama',
      price: '$80.000 CLP',
      badge: 'ESPERA ~1H 20M',
      inclusion: 'Incluye aproximadamente 1 hora y 20 minutos de espera.',
      featured: false
    },
    {
      id: 'puri_libre',
      name: 'Puri Libre',
      price: '$70.000 CLP',
      badge: 'ESPERA 1H',
      inclusion: 'Incluye 1 hora de espera en servicio privado.',
      featured: false
    }
  ],
  reviews: [
    {
      author: 'Thomas Stur · Local Guide',
      rating: 5,
      tag: 'Aeropuerto y WhatsApp',
      text: 'Excelente experiencia con Edson desde San Pedro al aeropuerto. Coordinar por WhatsApp fue muy fácil (efectivo o transferencia bancaria chilena), llegó puntual, esperó amablemente cuando nos atrasamos y fue súper simpático. Sin duda lo volveríamos a contactar en San Pedro.'
    },
    {
      author: 'Alexis Arroyo',
      rating: 5,
      tag: 'Aeropuerto y Confianza',
      text: 'Contactamos a Edson antes de salir de México para recogernos en el aeropuerto y fue muy puntual y presentable. Un amigo olvidó su celular en el auto y Edson amablemente coordinó para devolverlo al día siguiente. Además nos dio muy buenas recomendaciones como las Lagunas de Baltinache y comida local. Muy recomendado.'
    },
    {
      author: 'Maite Sanchez Martín',
      rating: 5,
      tag: 'Excursiones en Atacama',
      text: 'Contratamos a Edson para varias excursiones en San Pedro de Atacama. Fue una suerte dar con él: es muy confiable, puntual, maneja con mucho cuidado, tiene muy buenos precios y es una persona extraordinaria. Los paseos fueron muy agradables gracias a él. Lo recomiendo 100%, no se arrepentirán.'
    }
  ],
  ui: {
    nav_routes: 'Aeropuerto ($90k)',
    nav_tours: 'Excursiones y Globo',
    nav_vehicle: 'El Vehículo',
    nav_trust: 'Reseñas (4.7★)',
    nav_whatsapp: 'WhatsApp',

    hero_trust_pill: '4.7 · 15 Reseñas en Google · Abierto 24/7 ↗',
    hero_corridor_badge: 'AEROPUERTO $90.000 CLP · TOURS PRIVADOS',
    hero_headline: 'Traslados Privados y Excursiones en <span class="text-ochre">San Pedro de Atacama.</span>',
    hero_subheadline: 'Aeropuerto de Calama (CJC) a San Pedro por $90.000 CLP, 9 excursiones privadas con Cielo del Desierto y vuelos en globo aerostático directo con Edson.',
    hero_perk_1: 'Transfer CJC Privado ($90.000 CLP)',
    hero_perk_2: '9 Excursiones Privadas y Globos',
    hero_perk_3: 'Trato Directo 24/7 con Edson',

    quote_eyebrow: 'RESERVA DIRECTA POR WHATSAPP',
    quote_title: 'Coordina Tu Traslado o Excursión',
    quote_online: 'Directo 24/7',
    quote_route_label: 'Servicio / Ruta',
    quote_pax_label: 'Pasajeros',
    quote_date_label: 'Fecha (Opcional)',
    quote_cta: 'Reservar por WhatsApp',
    quote_note: 'Mensaje directo a Edson (+56 9 3268 0150) · Tarifas claras en CLP',
    cal_clear: 'Borrar',
    cal_today: 'Hoy',

    routes_eyebrow: 'TAXI VIP · CORREDOR AEROPUERTO EL LOA',
    routes_title: 'Directo Entre Calama (CJC) y San Pedro de Atacama',
    routes_subtitle: 'Evita vans compartidas con diez paradas antes de tu alojamiento. Sal de llegadas en El Loa directo hacia un sedán privado con aire acondicionado a tarifa fija.',
    stat_rate: '$90.000 CLP · VEHÍCULO PRIVADO',
    stat_duration: '~1H 15M DIRECTO',
    stat_distance: '~100 KM RUTA DEL DESIERTO',
    airport_caption: 'Aeropuerto El Loa (CJC) · Recogida en Zona de Llegadas',

    route_popular_tag: 'MÁS SOLICITADA',
    route_time_approx: '~1h 15m',
    route_price_unit: 'por vehículo privado',
    route_1_title: 'Aeropuerto de Calama (CJC) → San Pedro de Atacama',
    route_1_desc: 'Recogida privada en terminal El Loa coordinada con tu horario de vuelo y traslado directo hasta la puerta de tu hotel, lodge o Airbnb.',
    badge_private: '✓ Viaje 100% Privado',
    badge_flight: '✓ Coordinación de Vuelo',
    badge_door: '✓ Puerta a Puerta',
    route_cta_book: 'Reservar Traslado por WhatsApp',

    route_2_title: 'San Pedro de Atacama → Aeropuerto de Calama (CJC)',
    route_2_desc: 'Recogida puntual en tu alojamiento de San Pedro—ideal para vuelos de primera hora en la madrugada o salidas nocturnas desde Calama.',
    badge_247: '✓ Salidas 24/7',
    badge_ac: '✓ Aire Acondicionado',

    route_round_tag: 'IDA Y VUELTA',
    route_round_unit: 'llegada + regreso',
    route_3_title: 'Traslado Ida y Vuelta (CJC ↔ San Pedro)',
    route_3_desc: 'Deja confirmados tanto tu llegada como tu regreso al aeropuerto en un solo WhatsApp directo con Edson antes de aterrizar.',
    badge_one_driver: '✓ Mismo Conductor de Confianza',
    badge_direct: '✓ Sin Intermediarios',

    vehicle_photo_badge: 'VEHÍCULO REAL · 1–4 PAX',
    vehicle_eyebrow: 'TU VEHÍCULO PRIVADO',
    vehicle_title: 'Sedán Privado Nissan Versa',
    vehicle_desc: 'Recorre el desierto de Atacama en un sedán gris oscuro limpio y bien mantenido, exclusivo para ti y tus acompañantes—sin asientos apretados, sin paradas extra y con comunicación directa desde que aterrizas.',
    spec_pax_label: 'CAPACIDAD',
    spec_pax_val: '1–4 Pasajeros',
    spec_cabin_label: 'COMODIDAD',
    spec_cabin_val: 'Cabina Privada con A/C',
    spec_bags_label: 'EQUIPAJE',
    spec_bags_val: 'Maletero Amplio',
    spec_driver_label: 'ATENCIÓN',
    spec_driver_val: 'Contacto Directo 24/7',
    vehicle_cta: 'Reservar Sedán Privado por WhatsApp',
    vehicle_group_link: '¿Viajas con 5 o más personas? Consulta con Edson por WhatsApp →',

    tours_eyebrow: 'CIELO DEL DESIERTO · TOURS PRIVADOS',
    tours_title: 'Excursiones Privadas en Atacama y Globos Aerostáticos',
    tours_subtitle: 'Recorre San Pedro de Atacama a tu propio ritmo en vehículo privado y con tarifas claras en CLP—sin buses llenos, con tiempos de espera definidos o acompañamiento en todo el recorrido.',
    tours_scenic_caption: 'Rutas Privadas en Atacama · Tarifas Oficiales en CLP',

    balloon_badge: 'EXPERIENCIA ESTRELLA · AMANECER',
    balloon_eyebrow: 'EXPERIENCIA EN GLOBOS AEROSTÁTICOS',
    balloon_title: 'Sobrevuela el Desierto de Atacama al Amanecer',
    balloon_desc: 'Una experiencia única para contemplar los paisajes del desierto desde las alturas, coordinada directamente con Edson en San Pedro de Atacama.',
    balloon_price_label: 'TARIFA',
    balloon_per_person: '/ persona',
    balloon_duration_label: 'DURACIÓN DEL VUELO',
    balloon_duration_val: '45 min a 1 hora aprox.',
    balloon_cta: 'Reservar Vuelo en Globo por WhatsApp',

    excursions_eyebrow: '9 EXCURSIONES PRIVADAS · TARIFAS OFICIALES',
    excursions_note: 'Valores publicados en pesos chilenos (CLP) por vehículo privado · Toca cualquier excursión para reservar directo por WhatsApp.',
    tour_cta: 'Reservar por WhatsApp',

    trust_rating_meta: 'VERIFICADO EN GOOGLE MAPS · 15 RESEÑAS',
    trust_title: 'Servicio Local de Confianza en San Pedro de Atacama',
    trust_desc: 'Revisa opiniones reales de viajeros y nuestra ubicación verificada directamente en Google Maps antes de reservar.',
    trust_cta: 'Ver Reseñas en Google Maps ↗',
    reviews_swipe_hint: 'Desliza para leer reseñas verificadas →',
    rev_google_label: 'Reseña Verificada en Google',
    rev_verify: 'Ver en Maps ↗',

    steps_eyebrow: 'RESERVA SIN COMPLICACIONES',
    steps_title: 'Cómo Funciona Tu Reserva',
    step_1_title: 'Elige Tu Traslado o Excursión',
    step_1_desc: 'Envíale a Edson por WhatsApp tu horario de vuelo en Calama (CJC), tu hotel en San Pedro o la excursión privada que deseas hacer.',
    step_2_title: 'Confirmación Directa con Edson',
    step_2_desc: 'Te confirmamos hora de recogida y tarifa clara en CLP directo por WhatsApp, con pago en efectivo o transferencia bancaria chilena.',
    step_3_title: 'Disfruta Atacama en Privado',
    step_3_desc: 'Te esperamos puntualmente en llegadas o en tu alojamiento en tu sedán privado Nissan Versa para un viaje cómodo y seguro.',

    footer_host: 'Conductor y Despacho Directo: Edson',
    footer_about: 'Traslados privados 24/7 entre el Aeropuerto El Loa en Calama (CJC) y San Pedro de Atacama ($90.000 CLP), además de excursiones privadas y experiencia en globos aerostáticos.',
    footer_hours: 'Abierto las 24 Horas · Lunes a Domingo',
    footer_cta: 'Escribir a Edson por WhatsApp →',
    footer_map_caption: 'San Pedro de Atacama · Perfiles Oficiales:',
    footer_rights: 'Todos los derechos reservados.',
    credit_powered: 'Desarrollado por',

    sticky_reviews: '(15 Reseñas)',
    sticky_cta: 'Reservar por WhatsApp'
  }
};
