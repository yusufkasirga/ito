// Spanish text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Spain and Latin America with "tú" and neutral vocabulary,
// not translated line by line. Spanish has its own guides under /es/blog; links
// to pages that exist only in English carry `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Planifica tu visita', language: 'Idioma', navigation: 'Navegación principal', open: 'Abrir el menú', close: 'Cerrar el menú', menu: 'Tu camino a Turquía', search: 'Buscar en las guías', guideTopics: 'Temas del blog y las guías', help: 'Ayuda urgente',
  contactHref: '/es#contact',
  searchHref: '/es/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Viajes privados', href: '/es/services',
      description: 'Un viaje a la medida de tus intereses, tus fechas y el ritmo que te gusta.',
      overview: 'Cómo planificamos los viajes privados',
      links: [
        { label: 'Descubre los destinos', href: '/all-turkiye-destinations' },
        { label: 'Cultura, gastronomía y experiencias', href: '/blog?topic=experiences' },
        { label: 'Antes de viajar', href: '/blog?topic=planning' },
        { label: 'Cuándo ir', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Turismo médico', href: '/services/medical-tourism',
      description: 'Conoce tus opciones, prepara tus preguntas y organiza el viaje en torno al tratamiento.',
      overview: 'Leer las guías',
      links: [
        { label: 'Cómo verificar una clínica y un médico', href: '/blog?topic=health&focus=verification' },
        { label: 'Costes y presupuestos por escrito', href: '/blog?topic=health&focus=costs' },
        { label: 'Recuperación y organización del viaje', href: '/blog?topic=health&focus=recovery' },
        { label: 'Derechos del paciente y privacidad', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Destinos', href: '/all-turkiye-destinations',
      description: 'Encuentra tu Turquía: de unos días de ciudad a una costa tranquila.',
      overview: 'Todos los destinos',
      links: [
        { label: 'Estambul', href: '/destinations/istanbul' },
        { label: 'Capadocia', href: '/destinations/cappadocia' },
        { label: 'Éfeso', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Comparar destinos', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Blog y guías', href: '/es/blog',
      description: 'Respuestas prácticas a las dudas que surgen antes del viaje.',
      overview: 'Todos los artículos',
      links: [
        { label: 'Buscar en las guías', href: '/es/blog#guide-search' },
        { label: 'Turismo médico', href: '/blog?topic=health' },
        { label: 'Destinos e itinerarios', href: '/blog?topic=destinations' },
        { label: 'Alojamiento y experiencias', href: '/blog?topic=experiences' },
        { label: 'Antes de viajar', href: '/blog?topic=planning' },
        { label: 'Temporadas y eventos', href: '/blog?topic=seasons' },
        { label: 'Negocios y vida en Turquía', href: '/blog?topic=business' },
        { label: 'Ayuda urgente', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'Sobre ITO', href: '/about',
      description: 'Conoce ITO, nuestra forma de trabajar y nuestros principios editoriales.',
      overview: 'Conócenos',
      links: [
        { label: 'Cómo trabajamos y tarifas del servicio', href: '/how-we-work' },
        { label: 'Criterios de revisión de proveedores', href: '/standard' },
        { label: 'Política editorial', href: '/editorial-policy' },
        { label: 'Datos de la empresa', href: '/legal-notice' },
        { label: 'Contactar con ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['¿Qué te trae a Turquía?', '¿Qué viaje tienes en mente?', '¿Cómo podemos contactarte?'],
  interest: 'Motivo de la consulta', interestPlaceholder: 'Elige un motivo',
  interests: ['Planificación de un viaje privado', 'Pregunta general'],
  unavailable: 'Las solicitudes en línea no están disponibles para este servicio por ahora.',
  timeline: '¿Cuándo te gustaría viajar?', timelinePlaceholder: 'Elige un plazo aproximado',
  timelines: ['En las próximas 2 semanas', 'Dentro de 2 a 4 semanas', 'Dentro de 1 a 2 meses', 'Dentro de 2 a 3 meses', 'Dentro de 3 a 6 meses', 'Dentro de más de 6 meses', 'Aún no lo he decidido'],
  optional: 'Opcional',
  tripLabels: { groupSize: 'Número de viajeros', destination: 'Lugares que estás considerando', support: '¿En qué necesitas ayuda?' },
  destinations: ['Estambul', 'Capadocia', 'Costa del Egeo', 'Costa mediterránea', 'Varias regiones', 'Otra región', 'Aún no lo he decidido'],
  support: ['Itinerario', 'Opciones de alojamiento', 'Opciones de transporte', 'Planificar todo el viaje'],
  styles: ['Cultura y vida urbana', 'Gastronomía y experiencias locales', 'Costa y viaje pausado', 'Viaje en familia'],
  stylesLabel: '¿Qué te gustaría descubrir?',
  tripNote: '¿Qué es lo más importante para ti en este viaje?',
  samples: {
    'istanbul-3-days': 'A partir del itinerario de tres días por Estambul',
    'istanbul-food-days': 'Días gastronómicos en Estambul',
    'kas-3-days': 'Tres días tranquilos en Kaş',
    'turkiye-5-days': 'Cinco días entre Estambul y Capadocia',
    'istanbul-car-free-family': 'Estambul con niños y sin coche',
  },
  removeSample: 'Quitar el ejemplo',
  questionTitle: '¿Qué te gustaría preguntar?',
  question: 'Tu pregunta',
  questionHelp: `Hasta ${QUESTION_LIMIT} caracteres. No incluyas información de salud, números de documentos ni datos de pago.`,
  name: 'Tu nombre', namePlaceholder: 'Nombre y apellidos', country: 'País', countryPlaceholder: 'España, México, Argentina…',
  contact: 'Forma de contacto preferida', contactPlaceholder: 'Elige una forma',
  contacts: ['Correo electrónico', 'WhatsApp', 'Llamada telefónica', 'Videollamada'],
  email: 'Correo electrónico', phone: 'Número de teléfono', phoneHelp: 'Escribe el número con el prefijo del país, por ejemplo +34 612 345 678.',
  back: 'Atrás', next: 'Continuar →', send: 'Enviar solicitud', sending: 'Enviando…', retry: 'Volver a intentarlo',
  errors: { select: 'Elige una de las opciones.', required: 'Este campo es obligatorio.', email: 'Escribe un correo electrónico válido.', phone: 'Escribe un número de teléfono válido, con + y el prefijo del país.', question: 'Escribe un mensaje breve en texto sencillo.' },
  failure: 'No hemos podido confirmar la recepción. Tus datos siguen en el formulario. Puedes volver a intentarlo o escribir directamente a ITO.',
  successTitle: 'Gracias. Hemos registrado tu solicitud.',
  successTrip: 'El equipo de ITO revisará tu solicitud y hablará contigo sobre la ruta y la ayuda que necesitas para planificarla.',
  successQuestion: 'El equipo de ITO revisará tu pregunta.',
  successChannels: ['Te responderemos por correo electrónico.', 'Te escribiremos por WhatsApp.', 'Te llamaremos al número que has indicado.', 'Te escribiremos por correo para concertar una videollamada.'],
  whatsapp: 'Escríbenos por WhatsApp', directEmail: 'Escribir a ITO por correo',
  safety: 'En tu primer mensaje no envíes informes médicos, fotos, documentos de identidad ni datos de pago.',
  privacy: 'Usamos estos datos para responder a tu solicitud.', privacyLink: 'Política de privacidad',
  step: 'Paso {step} de {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Pregunta a ITO',
  title: '¿Tienes alguna duda sobre tu viaje?',
  lede: 'Déjanos tus datos y una persona del equipo de ITO te responderá personalmente. Sin compromiso y sin llamadas comerciales automáticas.',
  points: ['Cada solicitud la lee una persona', 'Respondemos por correo, WhatsApp, teléfono o videollamada', 'Planificación independiente: nos pagas tú, no los proveedores'],
  trip: 'Planificación de un viaje privado', other: 'Pregunta general',
};

export const home: HomeMessages = {
  meta: {
    title: 'Turquía: guías de viaje y planificación de viajes privados | Itinerary of Türkiye',
    description: 'Descubre los destinos de Turquía, lee guías prácticas de viaje y de turismo médico o planifica tu viaje privado con el equipo independiente de ITO.',
  },
  skip: 'Ir al contenido', eyebrow: 'Tu guía independiente de Turquía',
  title: 'Descubre Turquía con todo bien pensado.',
  intro: 'Compara destinos, lee guías prácticas o planifica tu viaje privado con ITO.',
  photoAlt: 'El perfil de Estambul con los minaretes de una mezquita bajo un cielo anaranjado al atardecer', caption: 'Estambul al atardecer',
  browse: 'Cuéntanos tu viaje', browseHref: '#contact',
  searchLabel: 'Buscar en las guías en español', searchHelp: 'Escribe una ciudad o un tema. Hay más guías disponibles en inglés.', searchButton: 'Buscar', searchPlaceholder: 'Por ejemplo, Estambul', moreGuides: 'Más guías en inglés',
  essentialsTitle: 'Lo que conviene saber antes de viajar',
  essentials: [
    { label: 'Visado y entrada', description: 'Lo que exige tu pasaporte', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'Del aeropuerto al hotel', description: 'Traslados desde los aeropuertos de Estambul', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Presupuesto del viaje', description: 'Un ejemplo de gastos', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Dónde alojarse', description: 'Elegir la zona adecuada', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM e internet', description: 'Conexión desde la llegada', href: '/es/blog/turkiye-mobile-data-sim-esim-visitors' },
    { label: 'Ayuda urgente', description: 'Número de emergencias y organismos oficiales', href: '/urgent-help', english: true },
  ],
  planningTitle: '¿Qué viaje tienes en mente?', planningIntro: 'En los viajes privados acordamos por escrito el alcance del trabajo y la tarifa del servicio antes de empezar. Los costes de otros proveedores se indican aparte.',
  tourismTitle: 'Viajes privados', tourismCopy: 'Una ruta según tus intereses, tu tiempo y tu ritmo. Vemos contigo qué ayuda necesitas con el alojamiento, los guías y los traslados.', tourismAction: 'Cómo planificamos los viajes privados',
  healthTitle: 'Guías de turismo médico', healthCopy: 'Lee cómo comprobar los datos de una clínica, comparar presupuestos por escrito y preparar tus preguntas sobre el seguimiento a la vuelta. Las decisiones médicas se toman con tu médico.', healthAction: 'Leer la página informativa',
  healthGuide: { label: 'Todas las guías sobre este tema', description: 'Información general para prepararte.', href: '/blog?topic=health', english: true },
  placesTitle: '¿Por dónde empezar?', places: [
    { label: 'Estambul', description: 'Barrios, museos y paseos junto al Bósforo.', href: '/destinations/istanbul', english: true },
    { label: 'Capadocia', description: 'Valles, ciudades excavadas en la roca y dónde alojarse.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'El casco antiguo, la costa y los yacimientos antiguos.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Primero, claridad. Después, la decisión.', steps: [
    { title: 'Cuéntanos tus planes', copy: 'Indica el motivo del viaje, las fechas posibles y la ayuda que buscas.' },
    { title: 'Acordamos el alcance', copy: 'Aclaramos de qué puede encargarse ITO y qué queda en tus manos o en las de otro proveedor.' },
    { title: 'Acuerdo por escrito', copy: 'Antes de cualquier trabajo de pago revisas la tarifa del servicio, lo que incluye y los costes aparte de los proveedores.' },
  ], processLink: 'Cómo trabajamos y tarifas del servicio', aboutTitle: 'Sobre ITO', aboutCopy: 'Guías para prepararte por tu cuenta y planificación personal cuando quieres que te acompañen.', aboutLink: 'Conoce ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: '¿Qué quieres planificar?', contactCopy: 'Solicita la planificación de un viaje privado o haz una pregunta general.', contactNote: 'En tu primera solicitud no envíes información de salud, documentos médicos, documentos de identidad ni datos de pago.',
  privateInterest: 'Planificación de un viaje privado', otherInterest: 'Pregunta general', footerLabel: 'Información sobre ITO',
  footerLinks: [
    { label: 'Privacidad', href: '/privacy', english: true },
    { label: 'Condiciones', href: '/terms', english: true },
    { label: 'Datos de la empresa', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/es', homeLabel: 'ITO. Itinerary of Türkiye, inicio', navLabel: 'Pie de página', legalLabel: 'Información legal',
  groups: [
    { title: 'Descubre Turquía', links: [{ label: 'The ITO List', href: '/es/the-ito-list' }, { label: 'Guías en español', href: '/es/blog' }, { label: 'Todos los destinos (en inglés)', href: '/all-turkiye-destinations' }] },
    { title: 'Planifica con ITO', links: [{ label: 'Servicios', href: '/es/services' }, { label: 'Contacto', href: '/es#contact' }] },
    { title: 'Sobre ITO', links: [{ label: 'Quiénes somos (en inglés)', href: '/about' }] },
  ],
  legal: [
    { label: 'Privacidad (en inglés)', href: '/privacy', hrefLang: 'en' },
    { label: 'Condiciones (en inglés)', href: '/terms', hrefLang: 'en' },
    { label: 'Datos de la empresa (en inglés)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Servicios: planificación de viajes privados por Turquía | Itinerary of Türkiye',
    description: 'Planificación de viajes privados por Turquía según tus intereses y fechas, y guías prácticas para preparar el viaje o un viaje médico.',
  },
  eyebrow: 'Qué hacemos',
  title: ['Nuestros', 'servicios.'],
  lede: 'Planificación personal de viajes privados y guías prácticas para preparar tu visita a Turquía.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Barcos en el puerto del casco antiguo de Kaleiçi, en Antalya', caption: 'Puerto de Kaleiçi, Antalya' },
  services: [
    {
      title: 'Planificación de viajes privados',
      text: 'Diseñamos una ruta privada según tus intereses y fechas. El alcance de la ayuda con el alojamiento, los guías y los traslados, y los honorarios fijos del nivel de servicio que elijas, se acuerdan por escrito antes de cualquier trabajo de pago.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Barcos en una bahía junto a Kaş, en la costa licia', caption: 'Kaş, costa licia' },
      href: '/es#contact',
      action: 'Solicitar la planificación',
      linksLabel: 'Artículos relacionados (en inglés)',
      links: [
        { label: 'Itinerario de siete días', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Capadocia y los globos', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'La Riviera turca', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Estambul por primera vez', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Visado y entrada', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Guías de turismo médico',
      text: 'Información general para preparar un viaje médico: qué se puede comprobar sobre una clínica y qué preguntas conviene comentar antes con tu médico. No ofrecemos asesoramiento médico.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Sala de tratamiento vacía con una camilla blanca y azul', caption: 'Imagen ilustrativa: sala de tratamiento' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Leer las guías (en inglés)',
      linksLabel: 'Artículos relacionados',
      links: [{ label: 'Todos los artículos sobre este tema (en inglés)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Cuéntanos', 'tu viaje.'], text: 'Cuéntanos qué viaje privado tienes en mente y qué ayuda necesitas para planificarlo.', href: '/es#contact', action: 'Enviar solicitud' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: clínicas, hoteles, restaurantes y traslados en Turquía', description: 'Clínicas de trasplante capilar y dentales, hoteles, restaurantes y empresas de traslados en Turquía, comprobados con preguntas publicadas. Cada dato indica quién lo afirma.' },
  eyebrow: 'Una guía elaborada con información pública',
  lede: 'Lugares de Turquía que hemos comprobado con las mismas preguntas publicadas. No cobramos a ninguno de ellos. Cada perfil muestra lo que dice una fuente independiente, lo que el lugar dice de sí mismo y lo que todavía no sabemos.',
  stats: { examined: 'Lugares examinados', published: 'Perfiles publicados', leftOut: 'No incluidos' },
  note: 'Última actualización: {date}. El orden es alfabético. No es una clasificación, y nada de lo que aparece aquí es un consejo médico.',
  tiers: {
    list: { label: 'En The ITO List', meaning: 'Cada pregunta de entrada está confirmada por una fuente que podemos citar.' },
    reviewed: { label: 'Revisado', meaning: 'Hemos leído la información pública. Al menos una pregunta de entrada sigue abierta.' },
  },
  categories: {
    hair: { label: 'Trasplante capilar', lede: 'Cirujanos y clínicas de Estambul, comprobados con cinco preguntas.' },
    dental: { label: 'Odontología', lede: 'Clínicas dentales, comprobadas con las mismas cinco preguntas.' },
    hotel: { label: 'Hoteles', lede: 'Alojamientos que una selección independiente ya ha destacado.' },
    restaurant: { label: 'Restaurantes', lede: 'Mesas que figuran en una guía independiente, comprobando además si la gente del lugar come allí.' },
    transfer: { label: 'Traslados VIP', lede: 'Empresas de traslados, comprobadas en cuanto a permisos y precio fijo por escrito.' },
  },
  profiles: 'Los perfiles están escritos en inglés.',
  leftOut: { title: 'A quién no incluimos', text: 'No nombramos los lugares que dejamos fuera. Publicamos el motivo y el número en la página en inglés.' },
  cta: { title: ['¿Quieres que comprobemos', 'un lugar por ti?'], text: 'Cuéntanos qué clínica, hotel o empresa estás valorando y qué quieres saber.', href: '/es#contact', action: 'Enviar solicitud' },
  byline: 'Investigación del equipo editorial de ITO. ITO no recibe ningún pago de los lugares de esta página.',
};
