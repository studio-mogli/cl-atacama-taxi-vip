/*
==========================================================================
  Studio Mogli Language Pack — Español (Chile / Atacama)
  Project: Taxi vip - Transfer Aeropuerto
==========================================================================
*/
window.SM_LANGS = window.SM_LANGS || {};

window.SM_LANGS.es = {
  code: 'es',
  label: 'ES',
  meta: {
    title: 'Taxi vip - Transfer Aeropuerto | San Pedro de Atacama ↔ Calama (CJC)',
    description: 'Traslados privados 24/7 entre el Aeropuerto El Loa de Calama (CJC) y San Pedro de Atacama. Calificación 4.7 estrellas en Google. Reserva directa por WhatsApp con Edson.'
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
      meta: '~1h 15m · Recogida privada en llegadas',
      full: 'Aeropuerto El Loa de Calama (CJC) → San Pedro de Atacama'
    },
    spa_to_cjc: {
      label: 'San Pedro → Aeropuerto Calama',
      meta: '~1h 15m · Salida puntual desde tu hotel',
      full: 'San Pedro de Atacama → Aeropuerto El Loa de Calama (CJC)'
    },
    round_trip: {
      label: 'Ida y Vuelta (CJC ↔ San Pedro)',
      meta: 'Asegura llegada y regreso de una vez',
      full: 'Traslado Ida y Vuelta Aeropuerto de Calama (CJC ↔ San Pedro)'
    },
    local_spa: {
      label: 'Local San Pedro / Madrugada',
      meta: 'Globos, lodges, Quitor y recogidas nocturnas',
      full: 'Traslado Local / Madrugada en San Pedro de Atacama'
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
    general: '¡Hola Edson! Quisiera consultar tarifa para un traslado privado con Taxi vip - Transfer Aeropuerto.',
    vehicle: '¡Hola Edson! Quisiera reservar el sedán privado (Nissan Versa, 1–4 pasajeros) para un traslado en San Pedro de Atacama.',
    group: '¡Hola Edson! Viajamos en un grupo de 5 o más personas. ¿Nos podría orientar sobre disponibilidad para nuestro traslado?',
    routeIntro: '¡Hola Edson! Quisiera consultar la tarifa para un traslado privado:\n• Ruta: ',
    localIntro: '¡Hola Edson! Quisiera coordinar un traslado local en San Pedro de Atacama hacia/desde: ',
    quoteIntro: '¡Hola Edson! Quisiera cotizar un traslado privado:',
    quoteRoute: 'Ruta',
    quotePax: 'Pasajeros',
    quoteDate: 'Fecha',
    destinations: {
      'San Pedro Centro': 'San Pedro Centro',
      'Camino a Quitor': 'Camino a Quitor',
      'Hot Air Balloon Zone': 'Zona de Globos Aerostáticos',
      'Outer Hotels & Lodges': 'Hoteles y Lodges en las Afueras'
    }
  },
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
    nav_routes: 'Ruta Aeropuerto',
    nav_vehicle: 'El Vehículo',
    nav_local: 'Recogidas 24/7',
    nav_trust: 'Reseñas (4.7★)',
    nav_whatsapp: 'WhatsApp',

    hero_trust_pill: '4.7 · 15 Reseñas en Google · Abierto 24/7 ↗',
    hero_corridor_badge: 'CJC ↔ SAN PEDRO · ~100 KM',
    hero_headline: 'Traslados Privados del Aeropuerto de Calama a <span class="text-ochre">San Pedro de Atacama.</span>',
    hero_subheadline: 'Sedán privado puerta a puerta directo con Edson. Sin esperas de transfers compartidos, recogidas 24/7 en Aeropuerto El Loa (CJC) y confirmación inmediata por WhatsApp.',
    hero_perk_1: 'Sedán 100% Privado (1–4 Pax)',
    hero_perk_2: 'Recogidas de Madrugada y Noche 24/7',
    hero_perk_3: 'Trato Directo con el Conductor',

    quote_eyebrow: 'COTIZACIÓN INMEDIATA POR WHATSAPP',
    quote_title: 'Coordina Tu Traslado en Atacama',
    quote_online: 'Directo 24/7',
    quote_route_label: 'Ruta',
    quote_pax_label: 'Pasajeros',
    quote_date_label: 'Fecha (Opcional)',
    quote_cta: 'Consultar Tarifa por WhatsApp',
    quote_note: 'Mensaje directo a Edson (+56 9 3268 0150) · Sin comisiones de agencia',
    cal_clear: 'Borrar',
    cal_today: 'Hoy',

    routes_eyebrow: 'CORREDOR AEROPUERTO EL LOA',
    routes_title: 'Directo Entre Calama (CJC) y San Pedro de Atacama',
    routes_subtitle: 'Evita vans compartidas que hacen diez paradas antes de tu alojamiento. Sal de llegadas en El Loa directo hacia un sedán privado con aire acondicionado reservado solo para ti.',
    stat_distance: '~100 KM RUTA DEL DESIERTO',
    stat_duration: '~1H 15M DIRECTO',
    stat_private: 'SEDÁN PRIVADO',
    airport_caption: 'Aeropuerto El Loa (CJC) · Recogida en Zona de Llegadas',

    route_popular_tag: 'MÁS SOLICITADA',
    route_time_approx: '~1h 15m',
    route_1_title: 'Aeropuerto de Calama (CJC) → San Pedro de Atacama',
    route_1_desc: 'Recogida privada en terminal El Loa coordinada con tu horario de vuelo y traslado directo hasta la puerta de tu hotel, lodge o Airbnb.',
    badge_private: '✓ Viaje 100% Privado',
    badge_flight: '✓ Coordinación de Vuelo',
    badge_door: '✓ Puerta a Puerta',
    route_cta: 'Consultar Tarifa por WhatsApp',

    route_2_title: 'San Pedro de Atacama → Aeropuerto de Calama (CJC)',
    route_2_desc: 'Recogida puntual en tu alojamiento de San Pedro—ideal para vuelos de primera hora en la madrugada o salidas nocturnas desde Calama.',
    badge_247: '✓ Salidas 24/7',
    badge_ac: '✓ Aire Acondicionado',

    route_round_tag: 'IDA Y VUELTA',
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

    local_eyebrow: 'TRASLADOS LOCALES AGENDADOS 24/7',
    local_title: 'Madrugadas, Astroturismo y Recogidas en San Pedro',
    local_subtitle: 'En Atacama el día parte antes del amanecer y termina pasada la medianoche. Agenda traslados privados puntuales dentro de San Pedro cuando no hay taxis circulando.',
    local_card1_badge: 'MADRUGADA · 24/7',
    local_card1_title: 'Recogidas de Madrugada y Zona de Globos',
    local_card1_desc: 'Traslados puntuales entre 5:00 y 6:00 AM desde tu hotel hasta puntos de encuentro de globos aerostáticos y salidas tempranas al desierto.',
    local_card2_badge: 'LODGES Y NOCHE',
    local_card2_title: 'Hoteles en las Afueras, Quitor y Regresos Nocturnos',
    local_card2_desc: 'Viajes seguros punto a punto entre el centro de San Pedro, lodges en Camino a Quitor, miradores cercanos y retornos de tours astronómicos.',
    local_chips_prompt: 'TOCA UNA ZONA PARA ESCRIBIR DIRECTO A EDSON:',
    chip_centro: 'San Pedro Centro',
    chip_quitor: 'Camino a Quitor',
    chip_balloon: 'Zona de Globos Aerostáticos',
    chip_lodges: 'Hoteles y Lodges en las Afueras',

    trust_rating_meta: 'VERIFICADO EN GOOGLE MAPS · 15 RESEÑAS',
    trust_title: 'Servicio Local de Confianza en San Pedro de Atacama',
    trust_desc: 'Revisa opiniones reales de viajeros y nuestra ubicación verificada directamente en Google Maps antes de reservar.',
    trust_cta: 'Ver Reseñas en Google Maps ↗',
    reviews_swipe_hint: 'Desliza para leer reseñas verificadas →',
    rev_google_label: 'Reseña Verificada en Google',
    rev_verify: 'Ver en Maps ↗',

    steps_eyebrow: 'RESERVA SIN COMPLICACIONES',
    steps_title: 'Cómo Funciona Tu Traslado',
    step_1_title: 'Envía Tu Vuelo y Hora por WhatsApp',
    step_1_desc: 'Compártele a Edson tu horario de vuelo en Calama (CJC) o dirección en San Pedro y la cantidad de pasajeros.',
    step_2_title: 'Recibe Tarifa Directa de Edson',
    step_2_desc: 'Te respondemos al instante con un precio claro por vehículo privado y confirmación directa sin cargos extra.',
    step_3_title: 'Encuentro en Llegadas o Tu Hotel',
    step_3_desc: 'Al salir te espera tu sedán privado Nissan Versa gris oscuro para un viaje tranquilo y directo por Atacama.',

    footer_host: 'Conductor y Despacho Directo: Edson',
    footer_about: 'Traslados privados de aeropuerto 24/7 entre el Aeropuerto El Loa en Calama (CJC) y San Pedro de Atacama, además de recogidas locales programadas.',
    footer_hours: 'Abierto las 24 Horas · Lunes a Domingo',
    footer_cta: 'Escribir a Edson por WhatsApp →',
    footer_map_caption: 'Camino a Quitor · San Pedro de Atacama',
    footer_open_maps: 'Abrir Perfil Oficial en Google ↗',
    footer_rights: 'Todos los derechos reservados.',
    credit_powered: 'Desarrollado por',

    sticky_reviews: '(15 Reseñas)',
    sticky_cta: 'Reservar por WhatsApp'
  }
};