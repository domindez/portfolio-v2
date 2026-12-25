export interface WorkHighlight {
	title: string;
	description: string;
	icon: string;
}

export interface WorkResult {
	value: string;
	label: string;
}

export interface WorkTestimonial {
	quote: string;
	author: string;
	role: string;
}

export interface Work {
	slug: string;
	link: string;
	img: string;
	title: string;
	category: string;
	description: string;
	stack: string[];
	year: string;
	client: string;
	industry: string;
	duration?: string;
	role: string;
	services: string[];
	challenge: string;
	solution: string;
	highlights: WorkHighlight[];
	results: WorkResult[];
	testimonial?: WorkTestimonial;
	schemaType?: 'CreativeWork' | 'SoftwareApplication' | 'WebApplication' | 'WebSite';
}

export const works: Work[] = [
	{
		slug: 'gottan',
		link: 'https://gottangrill.com',
		img: '/works/gottan.jpg',
		title: 'Gottan Grill',
		category: 'Restauración',
		description:
			'Web de la hamburguesería galardonada con la mejor burger de España y Europa en 2024. Diseño atrevido y rendimiento top.',
		stack: ['astro', 'typescript', 'tailwind'],
		year: '2024',
		client: 'Gottan Grill',
		industry: 'Gastronomía / Hamburguesería gourmet',
		duration: '6 semanas',
		role: 'Diseño, desarrollo, SEO local, fotografía',
		services: ['Diseño web', 'Desarrollo a medida', 'SEO local', 'Reservas online'],
		challenge:
			'Tras ganar el premio a la mejor burger de España y Europa, necesitaban una web a la altura del reconocimiento. Su sitio anterior era un WordPress lento, sin identidad visual y que no aprovechaba el tirón mediático de la marca. Estaban perdiendo reservas a diario porque la experiencia móvil era pobre y el tiempo de carga superaba los 5 segundos.',
		solution:
			'Rediseño completo con estética atrevida que refleja la personalidad de la marca. Animaciones sutiles, fotografías en gran formato, sistema de reservas integrado con Cover Manager y conexión con sus redes sociales para viralizar cada lanzamiento. Lighthouse score perfecto en todas las métricas Core Web Vitals.',
		highlights: [
			{
				icon: '◆',
				title: 'Reservas en tiempo real',
				description: 'Integración con Cover Manager y widget propio con disponibilidad sincronizada al segundo.',
			},
			{
				icon: '◆',
				title: 'Carta interactiva',
				description: 'Menú digital con alérgenos, fotos en alta definición y sección destacada de la burger del mes.',
			},
			{
				icon: '◆',
				title: 'Lanzamientos virales',
				description: 'Sistema de teasers y animaciones que acompañan cada nuevo lanzamiento de producto.',
			},
		],
		results: [
			{ value: '+180%', label: 'Reservas online en 3 meses' },
			{ value: '#1', label: 'Posición en "mejor burger Málaga"' },
			{ value: '0.8s', label: 'Tiempo de carga LCP' },
			{ value: '+45%', label: 'Tiempo medio en página' },
		],
		testimonial: {
			quote:
				'Dani transformó nuestra presencia online. La web no solo se ve increíble, sino que hemos aumentado mucho las reservas online en tres meses.',
			author: 'Cliente',
			role: 'Propietario',
		},
	},
	{
		slug: 'barmanager',
		link: 'https://barmanager.app',
		img: '/works/barmanager.jpg',
		title: 'Barmanager.app',
		category: 'SaaS',
		description:
			'Plataforma para que los bares gestionen su menú digital, reservas sin comisiones y delivery propio desde un único panel.',
		stack: ['next', 'react', 'mongodb', 'typescript', 'tailwind'],
		year: '2024',
		client: 'Barmanager',
		industry: 'Software para hostelería',
		duration: '10 semanas',
		role: 'Producto, frontend, backend, diseño',
		services: ['Plataforma SaaS', 'Menú digital', 'Motor de reservas', 'Delivery propio'],
		challenge:
			'Los bares y restaurantes tenían que pagar hasta tres servicios distintos para estar online: un sitio para el menú, otro para las reservas (con comisiones por comensal) y otro para los pedidos a domicilio, quedándose con un margen mínimo. Querían una sola herramienta que cubriese las tres necesidades y les devolviese el control.',
		solution:
			'Plataforma centralizada donde el bar crea su menú digital, configura su motor de reservas sin comisiones y activa su propio sistema de delivery. Todo se gestiona desde un panel único y se publica en una web con la imagen del local. Diseño cuidado y rendimiento optimizado para que la experiencia del cliente final sea inmediata.',
		highlights: [
			{
				icon: '◆',
				title: 'Menú digital',
				description: 'Editor sencillo para que el bar mantenga su carta actualizada con fotos, alérgenos y precios.',
			},
			{
				icon: '◆',
				title: 'Reservas sin comisiones',
				description: 'Motor propio que evita pagar a intermediarios tipo TheFork o CoverManager por cada comensal.',
			},
			{
				icon: '◆',
				title: 'Delivery propio',
				description: 'Pedidos a domicilio gestionados directamente por el bar, sin ceder el margen a agregadores.',
			},
		],
		results: [
			{ value: '1', label: 'Plataforma para las 3 necesidades' },
			{ value: '0%', label: 'Comisión por reserva' },
			{ value: '100%', label: 'Control de la relación con el cliente' },
		],
		testimonial: {
			quote:
				'Profesional, rápido y con un ojo increíble para el detalle. Entendió nuestra visión desde el primer día y la llevó más allá de lo esperado.',
			author: 'Cliente',
			role: 'CEO',
		},
	},
	{
		slug: 'zerobil',
		link: 'https://www.zerobil.com',
		img: '/works/zerobil.jpg',
		title: 'Zerobil',
		category: 'SaaS',
		description:
			'Software de facturación compatible con Verifactu, con CRM, contabilidad, agenda y OCR de recibos para pymes y profesionales.',
		stack: ['next', 'react', 'mongodb', 'typescript'],
		year: '2025',
		client: 'Zerobil',
		industry: 'Software de gestión / Pymes',
		duration: '14 semanas',
		role: 'Producto, frontend, backend, diseño',
		services: ['SaaS', 'Facturación Verifactu', 'CRM', 'Contabilidad', 'Agenda', 'OCR'],
		challenge:
			'Los empresarios y pymes seguían lidiando con software de facturación anticuado, sin OCR para los recibos, sin agenda integrada y, sobre todo, sin estar al día de los requisitos de la AEAT. Necesitaban una herramienta moderna, intuitiva, que cumpliese con Verifactu desde el primer día y que reuniese en un solo lugar facturación, CRM, contabilidad y agenda.',
		solution:
			'Plataforma de gestión con una interfaz cuidada y muy fácil de usar. Incluye facturación compatible con Verifactu, OCR de recibos y facturas para olvidarse del papel, CRM para clientes, módulo de contabilidad y agenda. Todo conectado y pensado para que un autónomo o pyme monte su operativa diaria sin necesidad de formación técnica.',
		highlights: [
			{
				icon: '◆',
				title: 'Verifactu integrado',
				description: 'Facturación que cumple con el sistema de verificación de la AEAT desde el primer día.',
			},
			{
				icon: '◆',
				title: 'OCR de recibos y facturas',
				description: 'Escanea el ticket o la factura y la app extrae los datos relevantes automáticamente.',
			},
			{
				icon: '◆',
				title: 'CRM + contabilidad + agenda',
				description: 'Clientes, números y citas en una sola herramienta, sin saltar entre apps.',
			},
		],
		results: [
			{ value: 'Verifactu', label: 'Cumplimiento AEAT desde el día 1' },
			{ value: '0 papel', label: 'Recibos digitalizados por OCR' },
			{ value: '1 app', label: 'Para gestionar todo el negocio' },
		],
	},
	{
		slug: 'politichance',
		link: 'https://politichance.com',
		img: '/works/politichance.jpg',
		title: 'Politichance',
		category: 'Plataforma',
		description:
			'Plataforma que consume datos de mercados de predicción como Polymarket y los muestra en gráficas de probabilidad sobre eventos políticos y económicos en español.',
		stack: ['astro', 'react', 'typescript', 'tailwind', 'cloudflare'],
		year: '2024',
		client: 'Politichance',
		industry: 'Prediction markets / Información política',
		duration: '8 semanas',
		role: 'Plataforma, integración de datos, visualizaciones',
		services: ['Plataforma', 'Integración de datos', 'Gráficas de probabilidad', 'Análisis'],
		challenge:
			'Los mercados de predicción como Polymarket están en inglés y muy centrados en el mercado estadounidense. Para un público hispanohablante era muy difícil acceder a esta información útil: ¿cuál es la probabilidad real de que pase X evento político en España o LATAM? La respuesta estaba ahí fuera, pero había que ir a buscarla.',
		solution:
			'Plataforma que recoge los datos de mercados de predicción y los traduce al español, generando gráficas claras con la probabilidad de que ocurra cada evento. Cubre política y economía, con foco en el mercado en castellano. Es una herramienta informativa: no permite apostar, solo entender qué cree el mercado que va a pasar.',
		highlights: [
			{
				icon: '◆',
				title: 'Datos de Polymarket',
				description: 'Consumimos los datos de los principales mercados de predicción y los filtramos para el mercado hispano.',
			},
			{
				icon: '◆',
				title: 'Gráficas de probabilidad',
				description: 'Visualizaciones claras de cómo evoluciona la probabilidad de cada evento con el tiempo.',
			},
			{
				icon: '◆',
				title: 'Sin apuesta',
				description: 'Es 100% informativo. La idea es entender el mercado, no operar con él.',
			},
		],
		results: [
			{ value: 'Polymarket', label: 'Como fuente de datos' },
			{ value: 'ES', label: 'Mercado y eventos en español' },
			{ value: '0 apuestas', label: 'Plataforma solo informativa' },
		],
	},
	{
		slug: 'memento',
		link: 'https://mementogang.com',
		img: '/works/memento.jpg',
		title: 'Memento Tattoo Studio',
		category: 'Plataforma',
		description:
			'Web de un estudio de tatuajes con galerías por artista, reservas online, consentimientos firmados en digital y panel de administración.',
		stack: ['astro', 'typescript', 'css', 'cloudflare'],
		year: '2025',
		client: 'Memento Tattoo Studio',
		industry: 'Estudio de tatuajes',
		duration: 'Evolución continua desde 2025',
		role: 'Diseño, desarrollo, backend, devops',
		services: ['Diseño web', 'Reservas online', 'Panel de administración', 'Consentimientos digitales'],
		challenge:
			'El estudio gestionaba citas y consentimientos en papel y por mensajes sueltos. Necesitaba una web que mostrara el trabajo de cada artista con la calidad que merece y, a la vez, ordenara las reservas y el papeleo legal de cada sesión.',
		solution:
			'Una web con estética editorial y galería propia por artista, página de reserva y un panel privado para el equipo. El cliente firma el consentimiento en pantalla y se guarda como PDF, almacenado de forma segura junto a su cita.',
		highlights: [
			{
				icon: '◆',
				title: 'Galerías por artista',
				description: 'Cada tatuador tiene su perfil, estilos, tarifas y portfolio de trabajos.',
			},
			{
				icon: '◆',
				title: 'Consentimiento digital',
				description: 'Firma en pantalla y generación de PDF guardado en la nube, sin papel.',
			},
			{
				icon: '◆',
				title: 'Panel de administración',
				description: 'Acceso privado para que el equipo gestione reservas y documentos.',
			},
		],
		results: [
			{ value: '0 papel', label: 'Consentimientos firmados en digital' },
			{ value: '4', label: 'Artistas con galería propia' },
			{ value: '1', label: 'Panel para gestionarlo todo' },
		],
	},
	{
		slug: 'tombolator',
		link: 'https://tombolator.com',
		img: '/works/tombolator.jpg',
		title: 'Tombolator',
		category: 'Plataforma',
		description:
			'Plataforma para organizar tómbolas con papeletas QR: se crean en dos minutos, se imprimen y el sorteo se hace solo en la fecha elegida.',
		stack: ['next', 'typescript', 'react', 'tailwind', 'mongodb', 'firebase', 'stripe'],
		year: '2026',
		client: 'Tombolator',
		industry: 'Eventos / Tómbolas y rifas',
		duration: '8 semanas',
		role: 'Producto, diseño, plataforma, pagos',
		services: ['Plataforma', 'Rediseño completo', 'Papeletas con QR', 'Pagos con Stripe'],
		challenge:
			'Las tómbolas de bares, colegios, asociaciones y fiestas se siguen gestionando a mano: papelitos en una caja, listas en papel y ganadores a los que no hay forma de localizar. La primera versión de Tombolator ya automatizaba el sorteo, pero el producto había crecido y necesitaba una marca, una web y un panel a la altura.',
		solution:
			'Rehicimos el proyecto entero: marca, web, panel del organizador y panel de administración. El organizador pone los premios y la fecha, descarga las papeletas con QR en PDF y las reparte. Cada participante escanea la suya para registrarla y, el día del sorteo, el sistema elige a los ganadores al azar, les avisa por email y les da un QR para canjear el premio.',
		highlights: [
			{
				icon: '◆',
				title: 'Papeletas listas para imprimir',
				description: 'Un PDF con un código QR único en cada papeleta, 30 por hoja A4.',
			},
			{
				icon: '◆',
				title: 'Sorteo automático',
				description: 'Se hace solo a la hora fijada, con un generador aleatorio criptográfico. El organizador no puede elegir a los ganadores.',
			},
			{
				icon: '◆',
				title: 'Canje con QR',
				description: 'El ganador enseña su QR, se escanea y el premio queda entregado. Solo vale una vez.',
			},
		],
		results: [
			{ value: '2 min', label: 'Para crear una tómbola' },
			{ value: '6 idiomas', label: 'En la web y en los emails' },
			{ value: '5.000', label: 'Papeletas por tómbola como máximo' },
		],
	},
	{
		slug: 'rascator',
		link: 'https://rascator.com',
		img: '/works/rascator.jpg',
		title: 'Rascator',
		category: 'Plataforma',
		description:
			'Plataforma para crear rascas digitales con premios: se reparten por enlace o QR, se rascan con el dedo en el móvil y se canjean al momento.',
		stack: ['astro', 'preact', 'typescript', 'cloudflare', 'stripe'],
		year: '2026',
		client: 'Rascator',
		industry: 'Promociones / Rasca y gana',
		role: 'Producto, marca, diseño, plataforma, pagos',
		services: ['Plataforma', 'Identidad de marca', 'Motor de premios', 'Pagos con Stripe'],
		challenge:
			'Un rasca y gana funciona muy bien para que un cliente vuelva, pero hacerlo en papel exige imprenta, tiempo y controlar los premios a mano. Queríamos que cualquier negocio pudiera lanzar el suyo en minutos, sabiendo de antemano cuántos premios va a entregar y sin que nadie pudiera canjearlos dos veces.',
		solution:
			'El negocio elige los premios, el color y cuántos rascas reparte, y lo prueba antes de crear la cuenta. Cada rasca tiene su propio enlace y su QR, para enviarlo por WhatsApp o imprimirlo. El cliente lo rasca de verdad, con el dedo, sin app ni registro. Si gana, enseña un QR que el equipo valida con un PIN.',
		highlights: [
			{
				icon: '◆',
				title: 'Rascado real',
				description: 'La lámina se levanta con el dedo sobre la pantalla, con virutas y vibración en los móviles compatibles.',
			},
			{
				icon: '◆',
				title: 'Premios exactos',
				description: 'Los rascas se barajan al publicar: si pones 10 premios, hay exactamente 10 ganadores.',
			},
			{
				icon: '◆',
				title: 'Canje con QR y PIN',
				description: 'El equipo escanea el premio, pone el PIN y queda entregado. No se puede usar dos veces.',
			},
		],
		results: [
			{ value: '0 apps', label: 'Se juega en el navegador, sin registro' },
			{ value: '4 idiomas', label: 'Español, inglés, francés y alemán' },
			{ value: '5.000', label: 'Rascas por campaña como máximo' },
		],
	},
	{
		slug: 'asador-ovidio',
		link: 'https://www.asadorovidio.es/',
		img: '/works/ovidio.jpg',
		title: 'Asador Ovidio',
		category: 'Restauración',
		description: 'Web del asador con menú digital y reservas.',
		stack: ['astro', 'typescript', 'css'],
		year: '2023',
		client: 'Asador Ovidio',
		industry: 'Asador tradicional de leña',
		duration: '4 semanas',
		role: 'Web restaurante, carta, reservas',
		services: ['Web restaurante', 'Carta digital', 'Reservas'],
		challenge:
			'Asador con una larga tradición sin presencia online. Necesitaban digitalizarse sin perder la esencia de un local clásico. La web tenía que transmitir el mismo cuidado que ponen en cada plato y servir para que nuevos clientes les descubriesen.',
		solution:
			'Web cuidada, con carta digital actualizada, sistema de reservas y la información clave del asador. Directa, elegante y al grano, como el propio restaurante.',
		highlights: [
			{
				icon: '◆',
				title: 'Carta digital',
				description: 'Menú siempre al día con la selección de producto de temporada.',
			},
			{
				icon: '◆',
				title: 'Reservas online',
				description: 'Sistema de reservas integrado con confirmación al instante.',
			},
			{
				icon: '◆',
				title: 'Estilo a juego',
				description: 'Diseño coherente con la estética de un asador clásico.',
			},
		],
		results: [
			{ value: '+40%', label: 'Reservas online en 3 meses' },
			{ value: '4.9★', label: 'Google Reviews' },
			{ value: 'Online', label: 'Presencia del asador' },
		],
	},
	{
		slug: 'hotel-nogalera',
		link: 'https://hotelnogalera.com/',
		img: '/works/nogalera.jpg',
		title: 'Hotel Nogalera',
		category: 'Hostelería',
		description: 'Web del hotel con motor de reservas integrado y panel de gestión interno.',
		stack: ['astro', 'typescript', 'tailwind'],
		year: '2025',
		client: 'Hotel Nogalera',
		industry: 'Hotel boutique urbano',
		duration: '8 semanas',
		role: 'Web hotelera, motor de reservas, SEO local',
		services: ['Web hotelera', 'Motor de reservas', 'SEO local', 'Channel manager'],
		challenge:
			'Dependían casi al 100% de Booking y otras OTAs que se llevan hasta el 25% de comisión por reserva. Necesitaban un motor de reservas propio conectado a su channel manager para recuperar margen sin perder presencia en las plataformas. Además, su web estaba en un Wordpress vulnerable a ataques.',
		solution:
			'Web multilingüe (ES/EN/DE) con motor de reservas conectado a su channel manager (Cloudbeds). Diseño cuidado con galería inmersiva, integración de opiniones reales de Booking y TripAdvisor, sistema de paquetes especiales con desayuno, parking late check-out y página específica para cada tipo de viajero.',
		highlights: [
			{
				icon: '◆',
				title: 'Motor de reservas directo',
				description: 'Reserva sin comisiones con pago seguro y confirmación instantánea.',
			},
			{
				icon: '◆',
				title: 'Multi-idioma',
				description: 'Web en español, inglés y alemán con detección automática del idioma del usuario.',
			},
			{
				icon: '◆',
				title: 'Channel manager sync',
				description: 'Sincronización bidireccional con Cloudbeds para evitar overbookings.',
			},
		],
		results: [
			{ value: '+35%', label: 'Reservas directas vs OTAs' },
			{ value: '+60%', label: 'Revenue por reserva directa' },
			{ value: '0', label: 'Comisiones a intermediarios' },
			{ value: '4.8★', label: 'Google Reviews' },
		],
		testimonial: {
			quote:
				'La web que Daniel nos diseñó ha supuesto un antes y un después. Las reservas directas se han duplicado y los clientes nos felicitan constantemente por lo fácil que es navegar.',
			author: 'Cliente',
			role: 'Directora',
		},
	},
	{
		slug: 'redqr',
		link: 'https://redqr.app',
		img: '/works/redqr.jpg',
		title: 'RedQR',
		category: 'SaaS',
		description:
			'Plataforma de códigos QR dinámicos con analítica de scans, plan free con ad de 5s y plan premium con redirección 302 imperceptible.',
		stack: ['next', 'supabase', 'stripe', 'typescript', 'tailwind'],
		year: '2025',
		client: 'RedQR',
		industry: 'SaaS / QR dinámicos',
		duration: '12 semanas',
		role: 'Producto, frontend, backend, diseño, devops',
		services: ['SaaS', 'QR dinámicos', 'Edge runtime', 'Analítica', 'Stripe Checkout', 'i18n'],
		challenge:
			'El cliente tenía la idea de negocio clara — una plataforma de QR dinámicos para competir con las opciones del mercado, más simple y más barata — pero necesitaba un equipo técnico que la ejecutase de cero. Querían un redirect casi imperceptible, monetización con plan free y premium, y analítica útil desde el primer día, todo en un tiempo ajustado.',
		solution:
			'Construimos la plataforma completa con Next.js y Supabase: el usuario crea sus QRs, los descarga y cada escaneo pasa por un route handler en Edge Runtime que hace 302 al destino y registra el evento en Postgres. Plan free con 5 QRs y página de ad de 5s, plan premium con redirección directa, QRs ilimitados, analítica extendida y export CSV. Pagos con Stripe Checkout (mensual y anual) y web en español e inglés con next-intl.',
		highlights: [
			{
				icon: '◆',
				title: 'Hot path en Edge',
				description: 'El redirect corre en Vercel Edge Runtime con Supabase por HTTP para mantener latencias bajas.',
			},
			{
				icon: '◆',
				title: 'Freemium con ad',
				description: 'Free con 5 QRs y página de ad de 5s antes de la redirección, premium con 302 directo y QRs ilimitados.',
			},
			{
				icon: '◆',
				title: 'Analítica con plan caps',
				description: 'Dashboard con scans por día, top países, dispositivos, SO y navegador, con cap de rango según el plan.',
			},
			{
				icon: '◆',
				title: 'Stripe + i18n',
				description: 'Suscripción mensual y anual con Stripe Checkout, web completa en español e inglés con next-intl.',
			},
		],
		results: [
			{ value: '20ms', label: 'Latencia p95 del redirect' },
			{ value: 'edge', label: 'Cold start mínimo' },
			{ value: 'Freemium', label: 'Free + premium' },
			{ value: 'analiticas', label: 'Avanzadas en premium' },
		],
		testimonial: {
			quote:
				'Necesitábamos un partner técnico que entendiera el producto y lo ejecutase con cabeza. Daniel entregó la plataforma en plazo, con la calidad que esperábamos y proponiendo mejoras que ni habíamos contemplado.',
			author: 'Cliente',
			role: 'Fundador',
		},
	},
	{
		slug: 'lumeria',
		link: 'https://lumeriaworld.com',
		img: '/works/lumeria.jpg',
		title: 'Lumeria',
		category: 'Plataforma',
		description:
			'Wiki bilingüe de un mundo de fantasía medieval, con atlas interactivo, buscador y una web que se genera a partir de notas en Obsidian.',
		stack: ['astro', 'javascript', 'css', 'cloudflare'],
		year: '2026',
		client: 'Lumeria',
		industry: 'Worldbuilding / Narrativa',
		duration: 'Desarrollo continuo',
		role: 'Producto, diseño, frontend, devops',
		services: ['Diseño web', 'Desarrollo a medida', 'Mapa interactivo', 'Búsqueda', 'i18n'],
		challenge:
			'Un mundo de fantasía con cientos de lugares, personajes y eventos necesita algo más que un documento largo: enlaces entre artículos, un mapa que se pueda recorrer y lectura cómoda en dos idiomas. Además, el autor quería seguir escribiendo en Obsidian sin tocar código para publicar.',
		solution:
			'Una wiki estática donde cada nota Markdown se convierte en una página con ficha, enlaces cruzados y versión en español e inglés. Incluye un atlas con mapa navegable, búsqueda instantánea y tarjetas para compartir generadas automáticamente, todo servido desde Cloudflare.',
		highlights: [
			{
				icon: '◆',
				title: 'Atlas interactivo',
				description: 'Mapa del mundo con zoom y marcadores sobre los lugares, construido con Leaflet.',
			},
			{
				icon: '◆',
				title: 'Wiki bilingüe',
				description: 'Cada artículo existe en español e inglés, con enlaces entre páginas resueltos por idioma.',
			},
			{
				icon: '◆',
				title: 'Del vault a la web',
				description: 'El contenido se escribe en Obsidian y se publica sin pasos manuales, con búsqueda y tarjetas OG por página.',
			},
		],
		results: [
			{ value: 'ES + EN', label: 'Contenido bilingüe' },
			{ value: '100%', label: 'Sitio estático en Cloudflare' },
			{ value: '1', label: 'Mapa interactivo del mundo' },
		],
		schemaType: 'WebSite',
	},
	{
		slug: 'bsmash',
		link: 'https://bsmash.es',
		img: '/works/bsmash.jpg',
		title: 'BSmash',
		category: 'Restauración',
		description: 'Web del restaurante con menú digital y pedidos a domicilio integrados con Uber Eats.',
		stack: ['astro', 'tailwind', 'typescript'],
		year: '2026',
		client: 'BSmash',
		industry: 'Hamburguesería',
		duration: '5 semanas',
		role: 'Diseño web, desarrollo, menú digital, integración delivery',
		services: ['Web restaurante', 'Menú digital', 'Integración Uber Eats', 'Diseño'],
		challenge:
			'BSmash quería una web que no pareciese una web de hamburguesería más. Buscaban un diseño rompedor, con una experiencia de marca fuerte, y al mismo tiempo necesitaban que el menú digital y el pedido a domicilio funcionasen sin fricción.',
		solution:
			'Web con un diseño moderno y contundente, alineado con la energía de la marca. El menú digital se actualiza fácilmente y los pedidos a domicilio se canalizan a través de la integración con Uber Eats, con un flujo de conversión cuidado y tiempos de carga mínimos.',
		highlights: [
			{
				icon: '◆',
				title: 'Diseño rompedor',
				description: 'Estética moderna y diferenciada, alineada con la identidad de la marca.',
			},
			{
				icon: '◆',
				title: 'Menú digital',
				description: 'Carta siempre actualizada, fácil de leer en móvil y con las opciones bien jerarquizadas.',
			},
			{
				icon: '◆',
				title: 'Delivery con Uber Eats',
				description: 'Integración directa con Uber Eats para que el cliente pida en pocos clics sin salir de la web.',
			},
		],
		results: [
			{ value: 'Diseño', label: 'A la altura de la marca' },
			{ value: 'Mobile-first', label: 'Experiencia cuidada en el teléfono' },
			{ value: 'Uber Eats', label: 'Integrado en la propia web' },
		],
	},
	{
		slug: 'el-balance',
		link: 'https://el-balance.com',
		img: '/works/el-balance.jpg',
		title: 'El Balance',
		category: 'Web App',
		description:
			'Informe editorial de datos sobre vivienda, coste de vida, migración y seguridad, con gráficos interactivos y series oficiales del INE y el CGPJ.',
		stack: ['astro', 'typescript', 'css', 'cloudflare'],
		year: '2026',
		client: 'Domindez Studio',
		industry: 'Medios / Datos abiertos',
		duration: 'Proyecto propio',
		role: 'Producto, diseño, datos, desarrollo',
		services: ['Visualización de datos', 'Diseño editorial', 'Desarrollo a medida', 'Datos abiertos'],
		challenge:
			'Los datos oficiales existen, pero están dispersos en tablas difíciles de leer y suelen citarse sin contexto. Había que presentarlos de forma clara, comparable desde un mismo punto de partida y verificable por cualquiera.',
		solution:
			'Un sitio estático con once gráficos SVG propios, cada uno con su serie histórica completa, su fuente oficial enlazada y una nota metodológica. Cada gráfico se puede descargar en CSV y compartir como imagen, y toda la colección está disponible en JSON.',
		highlights: [
			{
				icon: '◆',
				title: 'Gráficos SVG a medida',
				description: 'Escalas con cero, tooltips por punto y navegación con teclado, sin librerías de gráficos.',
			},
			{
				icon: '◆',
				title: 'Datos auditables',
				description: 'Series oficiales del INE y el CGPJ con fuente enlazada, CSV por informe y endpoint /datos.json.',
			},
			{
				icon: '◆',
				title: 'Listo para compartir',
				description: 'Imágenes sociales generadas en compilación y un sitio sin cookies ni rastreo.',
			},
		],
		results: [
			{ value: '11', label: 'Gráficos interactivos' },
			{ value: '2010', label: 'Series históricas desde' },
			{ value: '0', label: 'Cookies o rastreadores' },
		],
	},
	{
		slug: 'roadhouse',
		link: 'https://roadhousegroup.es/es',
		img: '/works/roadhouse.jpg',
		title: 'Grupo RoadHouse',
		category: 'Restauración',
		description: 'Web del grupo con menús digitales, reservas y delivery multi-sede.',
		stack: ['astro', 'typescript', 'css'],
		year: '2023',
		client: 'Grupo RoadHouse',
		industry: 'Cadena de restaurantes (5 sedes)',
		duration: '10 semanas',
		role: 'Web grupo, multi-sede, reservas, delivery',
		services: ['Web corporativa', 'Multi-sede', 'Reservas centralizadas', 'SEO local'],
		challenge:
			'Grupo con 5 locales necesitaba unificar su presencia online. Cada sede tenía su propia página sin coherencia, los menús estaban desactualizados y el SEO local era prácticamente nulo. Perdía clientes frente a competidores más pequeños con mejor imagen online.',
		solution:
			'Plataforma web multi-sede con sistema de reservas centralizado, cartas digitales personalizables por local, sistema de delivery y landing pages locales optimizadas para SEO de cada ciudad donde operan.',
		highlights: [
			{
				icon: '◆',
				title: '5 locales, 1 plataforma',
				description: 'Arquitectura multi-tenant con gestión independiente de cada sede.',
			},
			{
				icon: '◆',
				title: 'SEO local por sede',
				description: 'Landing pages generadas para cada sede con datos estructurados LocalBusiness.',
			},
			{
				icon: '◆',
				title: 'Carta centralizada',
				description: 'Platos compartidos con precios personalizables según sede y temporada.',
			},
		],
		results: [
			{ value: '+150%', label: 'Tráfico orgánico en 6 meses' },
			{ value: '+22%', label: 'Reservas online' },
			{ value: '4.5★', label: 'Google Reviews promedio' },
			{ value: '5', label: 'Sedes unificadas' },
		],
	},
	{
		slug: 'dak-burger',
		link: 'https://dakburger.es/',
		img: '/works/dak.jpg',
		title: 'Dak Burger',
		category: 'Restauración',
		description:
			'Web de burger gourmet con estética minimalista, menú digital e integración de reservas con CoverManager.',
		stack: ['react', 'typescript', 'next', 'css'],
		year: '2023',
		client: 'Dak Burger',
		industry: 'Hamburguesería gourmet',
		duration: '4 semanas',
		role: 'Diseño web, desarrollo, menú digital, reservas',
		services: ['Web restaurante', 'Diseño minimalista', 'Menú digital', 'Reservas CoverManager'],
		challenge:
			'Dak Burger es una burger gourmet con un producto muy cuidado y un público exigente. Necesitaban una web a la altura: estética minimalista y moderna, un menú digital fácil de explorar y un sistema de reservas que funcionase sin fricción.',
		solution:
			'Web con un diseño limpio y contemporáneo, donde el protagonista es el producto. El menú digital está organizado para que el cliente encuentre lo que busca en pocos clics y las reservas se gestionan a través de la integración con CoverManager, que es la herramienta que ya usaban en sala.',
		highlights: [
			{
				icon: '◆',
				title: 'Estética minimalista',
				description: 'Diseño moderno y limpio, pensado para que el producto sea el protagonista.',
			},
			{
				icon: '◆',
				title: 'Menú digital',
				description: 'Carta clara y bien organizada, pensada para consulta rápida en el móvil.',
			},
			{
				icon: '◆',
				title: 'Reservas con CoverManager',
				description: 'Integración con la herramienta que el restaurante ya usa en sala, sin cambiar su operativa.',
			},
		],
		results: [
			{ value: 'Diseño', label: 'A la altura del producto' },
			{ value: 'CoverManager', label: 'Reservas en su herramienta' },
			{ value: 'Mobile-first', label: 'Pensada para pedir desde el teléfono' },
		],
	},
	{
		slug: 'critical-miss',
		link: 'https://criticalmiss.app',
		img: '/works/criticalmiss.jpg',
		title: 'Critical Miss',
		category: 'Web App',
		description:
			'Gestor de personajes de D&D 5.5 con wizard de creación, buscador de hechizos, items, razas y comunidad que comparte sus builds.',
		stack: ['astro', 'typescript', 'tailwind', 'react'],
		year: '2024',
		client: 'Critical Miss',
		industry: 'D&D 5.5 / Comunidad gamer',
		duration: '10 semanas',
		role: 'Web app, BBDD, comunidad',
		services: ['Web app', 'Wizard de creación', 'BBDD D&D 5.5', 'Buscador'],
		challenge:
			'La comunidad de D&D 5.5 tenía sus fichas en PDFs, hojas de cálculo o PDFs de Drive. No existía un sitio central donde crear un personaje paso a paso, guardar la build, consultar hechizos o items, y compartirlo con el resto de la comunidad. Las herramientas existentes estaban desactualizadas o pensadas para otra edición.',
		solution:
			'Web app con un wizard guiado que ayuda a crear un personaje de D&D 5.5 desde cero, eligiendo raza, clase, subclase, hechizos y equipo. Incluye una base de datos completa de la 5.5 y un buscador potente para encontrar al instante cualquier hechizo, item, raza o aptitud. La comunidad puede guardar sus personajes en su perfil y compartirlos con otros jugadores.',
		highlights: [
			{
				icon: '◆',
				title: 'Wizard de creación',
				description: 'Asistente paso a paso para montar un personaje válido de D&D 5.5 sin perderse entre reglas.',
			},
			{
				icon: '◆',
				title: 'Base de datos 5.5',
				description: 'Todo el contenido de la edición 5.5 organizado para encontrarlo en segundos.',
			},
			{
				icon: '◆',
				title: 'Buscador y comunidad',
				description: 'Busca hechizos, items o razas, y comparte tus personajes con el resto de la comunidad.',
			},
		],
		results: [
			{ value: '5.5', label: 'Edición cubierta al completo' },
			{ value: 'Comunidad', label: 'Personajes compartidos entre jugadores' },
			{ value: 'Búsqueda', label: 'Hechizos, items y razas en 1 click' },
		],
	},
	{
		slug: 'seixis',
		link: 'https://www.seixis.es/',
		img: '/works/seixis.jpg',
		title: 'Seixis',
		category: 'Gastronomía',
		description:
			'Web de las cheesecakes más virales de España, presente en The Champion Burger, con menú digital para el local y ficha detallada de cada tarta.',
		stack: ['astro', 'typescript', 'css'],
		year: '2023',
		client: 'Seixis Cheesecakes',
		industry: 'Gastronomía / Pastelería',
		duration: '4 semanas',
		role: 'Diseño web, desarrollo, menú digital',
		services: ['Web corporativa', 'Diseño elegante', 'Menú digital', 'Ficha de producto'],
		challenge:
			'Seixis es una de las cheesecakes más virales de España y tiene presencia en The Champion Burger. Necesitaban una web que estuviera a la altura de su producto: moderna, elegante, y que sirviese como carta en el local y como escaparate para nuevos clientes. No venden online, así que la web no necesitaba tienda.',
		solution:
			'Web moderna y cuidada con un menú digital de tartas pensado para usar directamente en el local, fichas detalladas de cada cheesecake con sus ingredientes y fotos, y toda la información útil para el cliente: locales donde encontrarlas, presencia en The Champion Burger y contacto.',
		highlights: [
			{
				icon: '◆',
				title: 'Diseño moderno y elegante',
				description: 'Estética cuidada, coherente con la marca y con el producto premium que venden.',
			},
			{
				icon: '◆',
				title: 'Menú digital para el local',
				description: 'Carta online que se usa en el propio restaurante, con fotos y descripciones de cada tarta.',
			},
			{
				icon: '◆',
				title: 'The Champion Burger',
				description: 'Presencia destacada como una de las cheesecakes virales del campeonato.',
			},
		],
		results: [
			{ value: 'Elegante', label: 'Web a la altura del producto' },
			{ value: 'The Champion Burger', label: 'Presencia destacada' },
			{ value: 'Local + online', label: 'Misma carta en sala y en la web' },
		],
		testimonial: {
			quote:
				'Trabajar con Dani es fácil. Entiende lo que necesitas, propone soluciones mejores de las que habías imaginado y cumple plazos. Ya trabajamos con él en todos los proyectos nuevos.',
			author: 'Cliente',
			role: 'Fundadora',
		},
	},
	{
		slug: 'moneyz',
		link: 'https://www.moneyz.app',
		img: '/works/moneyz.jpg',
		title: 'Moneyz',
		category: 'Fintech',
		description: 'Gestor de cartera consciente con snapshots manuales, histórico de evolución y benchmark frente al S&P 500.',
		stack: ['next', 'supabase', 'tailwind', 'react', 'typescript'],
		year: '2026',
		client: 'Moneyz',
		industry: 'Fintech personal / Inversión',
		duration: '8 semanas',
		role: 'Web app, dashboard, visualizaciones',
		services: ['Web app', 'Dashboard', 'Visualización de datos', 'Snapshots manuales'],
		challenge:
			'Los inversores retail tienen un problema cultural: revisan sus carteras a diario, reaccionan emocionalmente a cada movimiento del mercado y pierden de vista el largo plazo. Queríamos una herramienta que cambiase esa dinámica y ayudase a tomar perspectiva.',
		solution:
			'Una app que no se conecta a brokers ni automatiza nada. El usuario toma snapshots manuales de su cartera de forma periódica (semanal, mensual…) y la app le devuelve visualizaciones claras de cómo evoluciona su patrimonio, históricos detallados para detectar patrones y un benchmark directo frente al S&P 500 para poner en contexto su rendimiento.',
		highlights: [
			{
				icon: '◆',
				title: 'Snapshots manuales',
				description: 'El usuario registra su cartera cuando quiere. Sin integraciones automáticas, sin prisas.',
			},
			{
				icon: '◆',
				title: 'Histórico y gráficos',
				description: 'Evolución detallada en el tiempo para detectar patrones y tomar perspectiva.',
			},
			{
				icon: '◆',
				title: 'Benchmark S&P 500',
				description: 'Compara tu cartera con el índice para entender si tu estrategia está dando sus frutos.',
			},
		],
		results: [
			{ value: 'Consciente', label: 'Diseñada para reducir la reactividad' },
			{ value: 'Largo plazo', label: 'Enfoque en tendencia, no en ruido diario' },
			{ value: 'S&P 500', label: 'Comparativa real, no humo' },
		],
		testimonial: {
			quote:
				'Después de trabajar con tres agencias, dimos con Daniel. La diferencia se nota en los pequeños detalles y en los resultados.',
			author: 'Cliente',
			role: 'Fundador',
		},
	},
	{
		slug: 'trivify',
		link: 'https://trivify.es',
		img: '/works/trivify.jpg',
		title: 'Trivify',
		category: 'Web corporativa',
		description:
			'Web de Trivify, empresa que organiza trivials y pasapalabras en bares, y que ofrece menús digitales mantenidos por su equipo.',
		stack: ['react', 'javascript', 'css'],
		year: '2022',
		client: 'Trivify',
		industry: 'Ocio / Hostelería',
		duration: '3 semanas',
		role: 'Web corporativa, contenido, contacto',
		services: ['Web corporativa', 'Información de servicios', 'Contacto', 'Portfolio'],
		challenge:
			'Trivify es una empresa que pone diversión en los bares con trivials y pasapalabras en vivo, y que también ofrece a los locales un servicio de menús digitales mantenidos por ellos mismos. Necesitaban una web que contase todo esto de forma clara y sirviese como punto de contacto para nuevos bares y patrocinadores.',
		solution:
			'Web corporativa con la información de sus servicios, explicación de cómo funcionan los trivials en los bares y del servicio de menús digitales, portfolio de locales donde ya actúan y un formulario de contacto sencillo para que cualquier bar pueda pedir más información.',
		highlights: [
			{
				icon: '◆',
				title: 'Trivials en bares',
				description: 'Trivials y pasapalabras en vivo que dinamizan las noches en locales de hostelería.',
			},
			{
				icon: '◆',
				title: 'Menús digitales',
				description: 'Menús para bares mantenidos por el equipo de Trivify, sin que el bar tenga que tocarlos.',
			},
			{
				icon: '◆',
				title: 'Información clara',
				description: 'Web pensada para que cualquier bar o patrocinador entienda el servicio en 30 segundos.',
			},
		],
		results: [
			{ value: 'Web live', label: 'Presencia online de la marca' },
			{ value: 'Servicios', label: 'Trivials + menús digitales explicados' },
			{ value: 'Contacto', label: 'Canal directo con el equipo' },
		],
	},
	{
		slug: 'hotel-nch',
		link: 'https://www.hotelnch.com/',
		img: '/works/nch.jpg',
		title: 'Hotel NCH',
		category: 'Hostelería',
		description: 'Web con motor de reservas integrado.',
		stack: ['wordpress', 'javascript', 'css'],
		year: '2022',
		client: 'Hotel NCH',
		industry: 'Hotel urbano',
		duration: '6 semanas',
		role: 'Web WordPress, reservas, blog',
		services: ['Web WordPress', 'Motor de reservas', 'Blog SEO', 'Migración'],
		challenge:
			'Hotel familiar con web obsoleta en Wix que no podían actualizar ellos mismos. Necesitaban migrar a una plataforma que el equipo de marketing pudiese gestionar sin tocar código, mantener el SEO conseguido en años y conectar con su channel manager.',
		solution:
			'Migración completa a WordPress con tema custom diseñado, editor de bloques optimizado para el equipo, conexión con Booking y channel manager, blog SEO para captar turismo local y nacional, sistema de paquetes especiales y formulario de contacto multilingüe.',
		highlights: [
			{
				icon: '◆',
				title: 'Editor amigable',
				description: 'Bloques personalizados para que el equipo cree páginas sin tocar código.',
			},
			{
				icon: '◆',
				title: 'SEO mantenido',
				description: 'Migración con redirects 301 para no perder posicionamiento de la web anterior.',
			},
			{
				icon: '◆',
				title: 'Booking sync',
				description: 'Sincronización bidireccional con su channel manager sin overbookings.',
			},
		],
		results: [
			{ value: '+200%', label: 'Tráfico orgánico' },
			{ value: '100%', label: 'Autosuficiencia editorial' },
			{ value: '0', label: 'Pérdida de rankings' },
			{ value: '+45%', label: 'Reservas directas' },
		],
	},
	{
		slug: 'maria-contreras',
		link: 'https://mariacontreraspsicologa.com/',
		img: '/works/mariacontreras.jpg',
		title: 'María Contreras',
		category: 'Profesional',
		description: 'Web profesional para consulta de psicología.',
		stack: ['astro', 'typescript', 'css'],
		year: '2024',
		client: 'María Contreras',
		industry: 'Psicología clínica',
		duration: '3 semanas',
		role: 'Web profesional, SEO local',
		services: ['Web profesional', 'SEO local', 'Cumplimiento sanitario', 'Blog'],
		challenge:
			'Psicóloga clínica abriendo consulta necesitaba web que transmitiese profesionalidad, calidez y cumpliese la normativa sanitaria de publicidad sanitaria (no usar testimonios de pacientes, datos verificables del colegiado, etc.). Y que además la posicionase en Google para captar pacientes locales.',
		solution:
			'Web serena con paleta suave (verde salvia, crema, blanco roto), blog educativo con artículos firmados, formulario de contacto cifrado (RGPD), página específica para cada especialidad (ansiedad, pareja, adolescentes), testimonios verificados por la plataforma Doctoralia y Google Reviews.',
		highlights: [
			{
				icon: '◆',
				title: 'Web serena',
				description: 'Paleta suave y tipografía cuidada que transmiten calma y profesionalidad.',
			},
			{
				icon: '◆',
				title: 'Cumplimiento sanitario',
				description: 'Cumple normativa de publicidad sanitaria: colegiada visible, sin testimonios sensibles.',
			},
			{
				icon: '◆',
				title: 'SEO local top',
				description: 'Top 3 en Google para "psicóloga Málaga" y otras 12 keywords locales.',
			},
		],
		results: [
			{ value: '30', label: 'Pacientes nuevos al mes' },
			{ value: 'Top 3', label: '"Psicóloga Málaga"' },
			{ value: '100%', label: 'Cumplimiento RGPD' },
			{ value: '5.0★', label: 'Doctoralia' },
		],
	},
	{
		slug: 'pluviometria',
		link: 'https://domindez.github.io/pluviometria-castillodelocubin/',
		img: '/works/pluviometria.jpg',
		title: 'Pluviometría Castillo de Locubín',
		category: 'Datos',
		description: 'Web sin ánimo de lucro que recoge y visualiza los datos diarios de la estación meteorológica del pueblo.',
		stack: ['react', 'javascript', 'css', 'mongodb'],
		year: '2022',
		client: 'Castillo de Locubín (pro bono)',
		industry: 'Meteorología / Datos públicos',
		duration: 'Pro bono',
		role: 'Web app, BBDD, visualización',
		services: ['Web app', 'Automatización', 'Visualización de datos'],
		challenge:
			'La estación meteorológica del pueblo registraba los datos a mano. No había forma de consultarlos, ni de ver tendencias históricas de lluvia, ni de compartir la información con los vecinos y con la gente del campo que la necesita para tomar decisiones. El Ayuntamiento quería darle utilidad real a esos datos.',
		solution:
			'Web que recoge automáticamente cada día los datos de la estación meteorológica local, los almacena y los muestra en gráficos y estadísticas explorables. Cualquier persona puede ver la lluvia de un día concreto, compararla con años anteriores o explorar las tendencias del municipio. Un proyecto sin ánimo de lucro, hecho gratis para contribuir al pueblo.',
		highlights: [
			{
				icon: '◆',
				title: 'Captura automática diaria',
				description: 'Los datos se incorporan solos cada día desde la estación meteorológica del pueblo.',
			},
			{
				icon: '◆',
				title: 'Histórico de lluvias',
				description: 'Explora la precipitación por día, mes y año, y compárala con temporadas pasadas.',
			},
			{
				icon: '◆',
				title: 'Estadísticas abiertas',
				description: 'Gráficas claras pensadas para vecinos, agricultores y curiosos que quieran consultar el clima local.',
			},
		],
		results: [
			{ value: 'Pro bono', label: 'Proyecto sin ánimo de lucro' },
			{ value: '24/7', label: 'Datos disponibles para el pueblo' },
			{ value: '1/día', label: 'Frecuencia de actualización' },
		],
	},
	{
		slug: 'playabingo',
		link: 'https://playabingo.com',
		img: '/works/playabingo.jpg',
		title: 'Playabingo',
		category: 'Plataforma',
		description: 'Web con un panel de bingo con start y stop para jugar al bingo en cualquier parte.',
		stack: ['astro', 'typescript', 'react'],
		year: '2023',
		client: 'Playabingo',
		industry: 'Juego online / Bingo',
		duration: '3 semanas',
		role: 'Web app, panel de juego',
		services: ['Web app', 'Panel de bingo', 'Start/Stop'],
		challenge:
			'Un bingo tradicional requiere un bombo y cartones físicos. Queríamos una versión web tan simple como abrir una URL, marcar start cuando se empieza y stop cuando se canta un número, para jugar una partida rápida en casa, en una reunión o en cualquier sitio.',
		solution:
			'Web con un panel de bingo minimalista: un botón de start, un botón de stop y la lista de números que van saliendo. Ideal para una partida improvisada, sin descargas ni registros, en cualquier dispositivo.',
		highlights: [
			{
				icon: '◆',
				title: 'Start / Stop',
				description: 'Control total de la partida con un solo clic en cada botón.',
			},
			{
				icon: '◆',
				title: 'Sin descargas',
				description: 'Se abre en el navegador, sin instalar nada, sin registros.',
			},
			{
				icon: '◆',
				title: 'Para cualquier momento',
				description: 'Perfecto para una reunión familiar, una quedada o un rato en casa.',
			},
		],
		results: [
			{ value: '1 URL', label: 'Abrir y jugar' },
			{ value: '0 registro', label: 'Sin cuentas ni instalaciones' },
			{ value: 'Web', label: 'Funciona en cualquier dispositivo' },
		],
	},
];

export interface Service {
	title: string;
	description: string;
	items: string[];
	featured?: boolean;
}

export interface AutomationUseCase {
	icon: string;
	title: string;
	description: string;
	stack: string[];
}

export const automationUseCases: AutomationUseCase[] = [
	{
		icon: '◆',
		title: 'Atención al cliente 24/7',
		description:
			'Agentes conectados a tu base de conocimiento que responden dudas reales, filtran consultas y derivan a humanos solo cuando hace falta.',
		stack: ['OpenAI', 'Anthropic', 'RAG'],
	},
	{
		icon: '◆',
		title: 'Cualificación y seguimiento de leads',
		description:
			'Agentes que leen emails, los clasifican, redactan respuestas y avisan a tu equipo cuando toca actuar. Sin perder leads en el limbo.',
		stack: ['n8n', 'Make', 'Gmail'],
	},
	{
		icon: '◆',
		title: 'OCR y procesamiento de documentos',
		description:
			'Facturas, albaranes, contratos… los escaneas, los entiendes, los metes en tu sistema. Sin picar datos a mano.',
		stack: ['Claude', 'OpenAI Vision', 'OCR'],
	},
	{
		icon: '◆',
		title: 'Automatizaciones entre tus herramientas',
		description:
			'Conecto tu CRM, tu contabilidad, tu email, tu WhatsApp y tu hoja de cálculo. Lo que hoy haces a mano, automatizado.',
		stack: ['Zapier', 'n8n', 'APIs'],
	},
	{
		icon: '◆',
		title: 'Resúmenes y reporting automático',
		description:
			'Reuniones, llamadas, tickets, conversaciones: tu agente escucha, resume y te entrega el informe listo para leer.',
		stack: ['Whisper', 'Claude', 'Notion'],
	},
	{
		icon: '◆',
		title: 'Agentes a medida para procesos internos',
		description:
			'Diseñamos un agente para tu proceso concreto: presupuestos, pedidos, soporte técnico, control de calidad. Lo entrenamos con tu data.',
		stack: ['CrewAI', 'LangChain', 'Fine-tuning'],
	},
];

export const services: Service[] = [
	{
		title: 'Diseño Web',
		description:
			'Interfaces únicas y memorables, diseñadas para enamorar a primera vista y convertir visitantes en clientes.',
		items: ['UI/UX', 'Diseño a medida', 'Design Systems', 'Prototipado'],
		featured: true,
	},
	{
		title: 'Desarrollo Frontend',
		description:
			'Código limpio, rápido y mantenible con las últimas tecnologías del ecosistema web.',
		items: ['React', 'Astro', 'Next.js', 'TypeScript'],
	},
	{
		title: 'IA & Automatización',
		description:
			'Agentes de IA y automatizaciones a medida que eliminan trabajo repetitivo y aceleran tu operativa.',
		items: ['OpenAI', 'Anthropic', 'n8n', 'Make', 'Openclaw', 'CrewAI', 'LangChain'],
	},
	{
		title: 'Desarrollo Backend',
		description:
			'APIs robustas, bases de datos optimizadas y arquitecturas preparadas para escalar.',
		items: ['Node.js', 'Firebase', 'Supabase', 'MongoDB'],
	},
	{
		title: 'E-commerce',
		description:
			'Tiendas online listas para vender, con pasarela de pago, gestión de stock y envíos.',
		items: ['Stripe', 'Shopify', 'Carritos a medida'],
	},
	{
		title: 'SEO & Performance',
		description:
			'Webs que cargan en menos de un segundo y posicionan en Google desde el día uno.',
		items: ['Core Web Vitals', 'SEO técnico', 'Analítica'],
	},
];

export interface ProcessStep {
	number: string;
	title: string;
	description: string;
}

export const process: ProcessStep[] = [
	{
		number: '01',
		title: 'Descubrimiento',
		description:
			'Hablamos sobre tu negocio, tu público y tus objetivos. Sin compromiso, sin jargon. Entiendo qué necesitas antes de proponer nada.',
	},
	{
		number: '02',
		title: 'Estrategia',
		description:
			'Defino arquitectura, contenido y propuesta visual. Te presento un plan claro con plazos, presupuesto y entregables concretos.',
	},
	{
		number: '03',
		title: 'Diseño & Desarrollo',
		description:
			'Iteramos sobre el diseño y construyo con código a medida. Ves avances reales cada semana, no solo al final.',
	},
	{
		number: '04',
		title: 'Lanzamiento',
		description:
			'Pongo la web en producción, optimizo rendimiento, posiciono en Google y te entrego todo listo para funcionar.',
	},
	{
		number: '05',
		title: 'Crecimiento',
		description:
			'Te acompaño después del lanzamiento con mantenimiento, mejoras y nuevas funcionalidades según tu negocio crece.',
	},
];

export interface Testimonial {
	quote: string;
	author: string;
	role: string;
	company: string;
}

export const testimonials: Testimonial[] = [
	{
		quote:
			'Dani transformó nuestra presencia online. La web no solo se ve increíble, sino que hemos aumentado mucho las reservas online en tres meses.',
		author: 'Cliente',
		role: 'Propietario',
		company: 'Gottan Grill',
	},
	{
		quote:
			'Profesional, rápido y con un ojo increíble para el detalle. Entendió nuestra visión desde el primer día y la llevó más allá de lo esperado.',
		author: 'Cliente',
		role: 'CEO',
		company: 'Barmanager',
	},
	{
		quote:
			'Después de trabajar con tres agencias, dimos con Daniel. La diferencia se nota en los pequeños detalles y en los resultados.',
		author: 'Cliente',
		role: 'Fundador',
		company: 'Moneyz',
	},
	{
		quote:
			'La web que Daniel nos diseñó ha supuesto un antes y un después. Las reservas directas se han duplicado y los clientes nos felicitan constantemente por lo fácil que es navegar.',
		author: 'Cliente',
		role: 'Directora',
		company: 'Hotel Nogalera',
	},
	{
		quote:
			'Necesitábamos una plataforma que funcionara desde el día uno y escalara sin problemas. Daniel entregó ambas cosas con un código limpio y un soporte post-lanzamiento impecable.',
		author: 'Cliente',
		role: 'CTO',
		company: 'Barmanager',
	},
	{
		quote:
			'Trabajar con Dani es fácil. Entiende lo que necesitas, propone soluciones mejores de las que habías imaginado y cumple plazos. Ya trabajamos con él en todos los proyectos nuevos.',
		author: 'Cliente',
		role: 'Fundadora',
		company: 'Seixis Cheesecakes',
	},
];

export interface StackItem {
	name: string;
	category: string;
}

export const stack: StackItem[] = [
	{ name: 'TypeScript', category: 'Lenguajes' },
	{ name: 'JavaScript', category: 'Lenguajes' },
	{ name: 'Python', category: 'Lenguajes' },
	{ name: 'SQL', category: 'Lenguajes' },
	{ name: 'HTML5', category: 'Lenguajes' },

	{ name: 'React', category: 'Frameworks' },
	{ name: 'Next.js', category: 'Frameworks' },
	{ name: 'Astro', category: 'Frameworks' },
	{ name: 'Remix', category: 'Frameworks' },
	{ name: 'Express', category: 'Frameworks' },

	{ name: 'Tailwind CSS', category: 'Estilos' },
	{ name: 'CSS Modules', category: 'Estilos' },
	{ name: 'Sass', category: 'Estilos' },
	{ name: 'Styled Components', category: 'Estilos' },
	{ name: 'Framer Motion', category: 'Estilos' },
	{ name: 'GSAP', category: 'Estilos' },

	{ name: 'Node.js', category: 'Runtime & Server' },
	{ name: 'Vercel', category: 'Runtime & Server' },
	{ name: 'Cloudflare Workers', category: 'Runtime & Server' },
	{ name: 'Edge Functions', category: 'Runtime & Server' },

	{ name: 'MongoDB', category: 'Bases de datos' },
	{ name: 'PostgreSQL', category: 'Bases de datos' },
	{ name: 'Firebase', category: 'Bases de datos' },
	{ name: 'Supabase', category: 'Bases de datos' },
	{ name: 'PlanetScale', category: 'Bases de datos' },
	{ name: 'Redis', category: 'Bases de datos' },

	{ name: 'Azure', category: 'Cloud & DevOps' },
	{ name: 'Vercel', category: 'Cloud & DevOps' },
	{ name: 'Cloudflare', category: 'Cloud & DevOps' },
	{ name: 'Docker', category: 'Cloud & DevOps' },
	{ name: 'GitHub Actions', category: 'Cloud & DevOps' },
	{ name: 'AWS S3', category: 'Cloud & DevOps' },

	{ name: 'OpenAI', category: 'IA & APIs' },
	{ name: 'Anthropic Claude', category: 'IA & APIs' },
	{ name: 'OpenCode', category: 'IA & APIs' },
	{ name: 'Stripe', category: 'IA & APIs' },
	{ name: 'Resend', category: 'IA & APIs' },
	{ name: 'Twilio', category: 'IA & APIs' },
	{ name: 'SendGrid', category: 'IA & APIs' },

	{ name: 'CrewAI', category: 'Agentes & Automatización' },
	{ name: 'LangChain', category: 'Agentes & Automatización' },
	{ name: 'n8n', category: 'Agentes & Automatización' },
	{ name: 'Make', category: 'Agentes & Automatización' },
	{ name: 'Openclaw', category: 'Agentes & Automatización' },
	{ name: 'Automatización de proyectos', category: 'Agentes & Automatización' },

	{ name: 'Git', category: 'Herramientas' },
	{ name: 'VS Code', category: 'Herramientas' },
	{ name: 'Figma', category: 'Herramientas' },
	{ name: 'Notion', category: 'Herramientas' },
	{ name: 'Vite', category: 'Herramientas' },
	{ name: 'pnpm', category: 'Herramientas' },

	{ name: 'WordPress', category: 'CMS' },
	{ name: 'Strapi', category: 'CMS' },
	{ name: 'Sanity', category: 'CMS' },
	{ name: 'Payload CMS', category: 'CMS' },

	{ name: 'Electron', category: 'Desktop & Móvil' },
	{ name: 'React Native', category: 'Desktop & Móvil' },
	{ name: 'PWA', category: 'Desktop & Móvil' },
	{ name: 'Tauri', category: 'Desktop & Móvil' },
];
