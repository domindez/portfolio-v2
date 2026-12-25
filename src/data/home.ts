/** Una línea por proyecto para las tarjetas de la portada. La ficha completa está en content.ts. */
export const workLines: Record<string, string> = {
	gottan: 'Mejor burger de España 2024, con reservas online',
	barmanager: 'Carta, reservas y delivery para bares, sin comisiones',
	zerobil: 'Facturación con Verifactu, CRM y contabilidad',
	politichance: 'Mercados de predicción en gráficas y en español',
	memento: 'Galería por artista, reservas y firma digital',
	tombolator: 'Tómbolas con papeletas QR y sorteo automático',
	rascator: 'Rascas digitales que se juegan en el móvil',
	'asador-ovidio': 'Carta digital y reservas de un asador',
	'hotel-nogalera': 'Web de hotel con motor de reservas propio',
	redqr: 'Códigos QR dinámicos con analítica',
	lumeria: 'Wiki de fantasía con atlas interactivo',
	bsmash: 'Carta digital y pedidos con Uber Eats',
	'el-balance': 'Datos oficiales en gráficos interactivos',
	roadhouse: 'Cinco locales en una sola plataforma',
	'dak-burger': 'Carta digital y reservas con CoverManager',
	'critical-miss': 'Creador de personajes de D&D 5.5',
	seixis: 'Tartas de queso con ficha y carta digital',
	moneyz: 'Tu cartera de inversión, sin ruido diario',
	trivify: 'Trivials y cartas digitales para bares',
	'hotel-nch': 'Web de hotel con reservas y blog',
	'maria-contreras': 'Web para una consulta de psicología',
	pluviometria: 'La lluvia del pueblo, medida cada día',
	playabingo: 'Un bingo completo en el navegador',
};

/** Imágenes (sin extensión) de las dos columnas de la portada. */
export const heroColumns = [
	['barmanager', 'rascator', 'gottan', 'redqr', 'nch'],
	['tombolator', 'politichance', 'memento', 'zerobil', 'lumeria'],
];

export interface ServiceCard {
	visual: 'web' | 'app' | 'shop';
	title: string;
	description: string;
	items: string[];
}

export const serviceCards: ServiceCard[] = [
	{
		visual: 'web',
		title: 'Webs a medida',
		description: 'Diseño propio para tu marca. Cargan rápido y salen bien en Google.',
		items: ['Diseño UI/UX', 'SEO técnico', 'Core Web Vitals', 'Analítica'],
	},
	{
		visual: 'app',
		title: 'Apps y plataformas',
		description: 'Reservas, paneles de gestión y todo el motor que hay detrás.',
		items: ['Frontend', 'Backend y APIs', 'Bases de datos', 'Integraciones'],
	},
	{
		visual: 'shop',
		title: 'Tiendas online',
		description: 'Listas para vender: pago, stock y envíos en el mismo sitio.',
		items: ['Stripe', 'Shopify', 'Carrito a medida'],
	},
];

/** Logos de public/logos (sin extensión). */
export const techs: { logo: string; name: string }[] = [
	{ logo: 'astro', name: 'Astro' },
	{ logo: 'react', name: 'React' },
	{ logo: 'next', name: 'Next.js' },
	{ logo: 'ts', name: 'TypeScript' },
	{ logo: 'tailwind', name: 'Tailwind' },
	{ logo: 'node', name: 'Node.js' },
	{ logo: 'mongo', name: 'MongoDB' },
	{ logo: 'supabase', name: 'Supabase' },
	{ logo: 'firebase', name: 'Firebase' },
	{ logo: 'azure', name: 'Azure' },
	{ logo: 'openai', name: 'OpenAI' },
	{ logo: 'wordpress', name: 'WordPress' },
];
