// Genera en public/generated/ las versiones ligeras de las imágenes de la portada.
// Se ejecuta solo antes de `npm run dev` y `npm run build`; la carpeta no se sube a git.
//
// - works/<nombre>-<ancho>.webp: portadas de public/works, todas en 3:2.
// - logos/<nombre>.webp: logos de tecnologías de public/logos.

import { mkdir, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'node:path';
import sharp from 'sharp';

const dir = (path) => fileURLToPath(new URL(`../public/${path}`, import.meta.url));

const WIDTHS = [480, 960, 1440];

// Portadas que no son 3:2 y pierden contenido si se recortan: se completan con su color de fondo.
const PAD = { memento: '#0a0a0a' };

await rm(dir('generated'), { recursive: true, force: true });
await mkdir(dir('generated/works'), { recursive: true });
await mkdir(dir('generated/logos'), { recursive: true });

const images = async (path) =>
	(await readdir(dir(path))).filter((file) => /\.(jpe?g|png|webp)$/i.test(file));

await Promise.all([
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
