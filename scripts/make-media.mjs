// Genera en public/generated/ las versiones ligeras de las imágenes de la portada.
// Se ejecuta solo antes de `npm run dev` y `npm run build`; la carpeta no se sube a git.
//
// - works/<nombre>-<ancho>.webp: portadas de public/works, todas en 3:2.
// - logos/<nombre>.webp: logos de tecnologías de public/logos.
// - clients/<nombre>.webp: logos de public/customers-logos en claro y sin fondo, para verse sobre negro.

import { mkdir, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'node:path';
import sharp from 'sharp';

const dir = (path) => fileURLToPath(new URL(`../public/${path}`, import.meta.url));

const WIDTHS = [480, 960, 1440];

// Portadas que no son 3:2 y pierden contenido si se recortan: se completan con su color de fondo.
const PAD = { memento: '#0a0a0a' };

// Cómo se pasa cada logo de cliente a claro. Por defecto se usa su silueta.
// - ink: lo oscuro se vuelve claro (logos con fondo propio o con detalles blancos dentro).
// - light: se conservan sus luces y sombras en gris (sellos y emblemas).
const CLIENT_MODE = {
	'cafe-plaza': 'ink',
	'can-boleta': 'ink',
	'casita-abuela': 'ink',
	'la-emperatriz': 'ink',
	masai: 'ink',
	mediterraneo: 'ink',
	bsmash: 'light',
	iturrialde: 'light',
	'la-mexicana': 'light',
	lucky: 'light',
	'meson-santiso': 'light',
};

await rm(dir('generated'), { recursive: true, force: true });
await mkdir(dir('generated/works'), { recursive: true });
await mkdir(dir('generated/logos'), { recursive: true });
await mkdir(dir('generated/clients'), { recursive: true });

const images = async (path) =>
	(await readdir(dir(path))).filter((file) => /\.(jpe?g|png|webp)$/i.test(file));

/** Quita el fondo blanco que toca el borde de la imagen (RGBA en crudo). */
function clearWhiteBackground(data, width, height) {
	const stack = [];
	for (let x = 0; x < width; x++) stack.push(x, x + (height - 1) * width);
	for (let y = 0; y < height; y++) stack.push(y * width, y * width + width - 1);
	while (stack.length) {
		const p = stack.pop();
		const i = p * 4;
		if (data[i + 3] === 0 || Math.min(data[i], data[i + 1], data[i + 2]) < 225) continue;
		data[i + 3] = 0;
		const x = p % width;
		if (x > 0) stack.push(p - 1);
		if (x < width - 1) stack.push(p + 1);
		if (p >= width) stack.push(p - width);
		if (p < width * (height - 1)) stack.push(p + width);
	}
}

/** Logo de cliente en claro, recortado y con un peso visual parecido al de los demás. */
async function clientLogo(file) {
	const { name } = parse(file);
	const mode = CLIENT_MODE[name] ?? 'silhouette';
	const { data, info } = await sharp(dir(`customers-logos/${file}`))
		.resize({ width: 800, height: 800, fit: 'inside' })
		.ensureAlpha()
		.raw()
		.toBuffer({ resolveWithObject: true });
	const { width, height } = info;

	if (mode === 'light') clearWhiteBackground(data, width, height);

	const values = new Float32Array(width * height);
	const lum = (i) => (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
	// El tono del propio fondo del logo cuenta como blanco.
	const paper = data[3] > 250 ? lum(0) : 1;
	for (let p = 0; p < values.length; p++) {
		const i = p * 4;
		const alpha = data[i + 3] / 255;
		if (mode === 'silhouette') values[p] = alpha;
		else if (mode === 'light') values[p] = alpha * Math.min(1, lum(i) * 1.1);
		else values[p] = alpha * Math.min(1, Math.max(0, (paper - lum(i) - 0.06) / 0.6));
	}

	let [left, top, right, bottom] = [width, height, 0, 0];
	for (let p = 0; p < values.length; p++) {
		if (values[p] < 0.15) continue;
		const x = p % width;
		const y = (p - x) / width;
		left = Math.min(left, x);
		right = Math.max(right, x);
		top = Math.min(top, y);
		bottom = Math.max(bottom, y);
	}

	const out = Buffer.alloc(width * height * 4);
	for (let p = 0; p < values.length; p++) {
		out.set([245, 245, 240, Math.round(values[p] * 255)], p * 4);
	}

	const w = right - left + 1;
	const h = bottom - top + 1;
	// Misma superficie para todos, con un tope de alto y de ancho.
	const scale = Math.min(Math.sqrt(26000 / (w * h)), 176 / h, 300 / w);
	await sharp(out, { raw: { width, height, channels: 4 } })
		.extract({ left, top, width: w, height: h })
		.resize({ width: Math.round(w * scale) })
		.webp({ quality: 90 })
		.toFile(dir(`generated/clients/${name}.webp`));
}

await Promise.all([
	...(await images('customers-logos')).map(clientLogo),
	...(await images('works')).flatMap((file) => {
		const { name } = parse(file);
		return WIDTHS.map((width) =>
			sharp(dir(`works/${file}`))
				.resize({
					width,
					height: Math.round((width * 2) / 3),
					fit: PAD[name] ? 'contain' : 'cover',
					background: PAD[name] ?? '#0a0a0a',
				})
				.webp({ quality: 80 })
				.toFile(dir(`generated/works/${name}-${width}.webp`)),
		);
	}),
	...(await images('logos')).map((file) =>
		sharp(dir(`logos/${file}`))
			.resize({ width: 112, height: 112, fit: 'inside' })
			.webp({ quality: 90 })
			.toFile(dir(`generated/logos/${parse(file).name}.webp`)),
	),
]);
