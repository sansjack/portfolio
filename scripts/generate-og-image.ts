// Renders static/og-image.png. Run with `bun run og-image` after changing the name, font or favicon.
import { readFile, writeFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';

const WIDTH = 1200;
const HEIGHT = 630;
const PADDING = 56;
const FONT_SIZE = 130;
const FAVICON_ASPECT_RATIO = 1435.49 / 1092.19;

const [firstName, lastName] = ['Jack', 'Sansom'];

const readFont = (file: string) => readFile(`node_modules/@fontsource/${file}`);
const [bodyFont, nameFont] = await Promise.all([
	readFont('rajdhani/files/rajdhani-latin-400-normal.woff'),
	readFont('ubuntu-mono/files/ubuntu-mono-latin-700-normal.woff')
]);

const toDataUri = (svg: string | Buffer) =>
	`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

const faviconSource = toDataUri(await readFile('src/lib/assets/favicon.svg'));

const domeSource = (from: string, to: string) =>
	toDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 164 104">
	<defs>
		<linearGradient id="fill" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="${from}" />
			<stop offset="1" stop-color="${to}" />
		</linearGradient>
	</defs>
	<path d="M0 104C0 42 36 0 82 0s82 42 82 104c-34-22-64-32-82-32S34 82 0 104Z" fill="url(#fill)" />
</svg>`);

const dome = (source: string, style: Record<string, string | number>) => ({
	type: 'img',
	props: { src: source, width: 170, height: 108, style: { position: 'absolute', ...style } }
});

const label = (children: string) => ({
	type: 'div',
	props: { children, style: { fontFamily: 'Rajdhani', fontSize: 26, color: '#6b7280' } }
});

const glyphWidth = FONT_SIZE * 0.75;

const card = {
	type: 'div',
	props: {
		style: {
			width: WIDTH,
			height: HEIGHT,
			display: 'flex',
			position: 'relative',
			alignItems: 'center',
			justifyContent: 'center',
			backgroundColor: '#f8f9fa',
			backgroundImage: 'radial-gradient(circle at 50% 50%, #e6e5fc 0%, #f8f9fa 65%)',
			color: '#1b1b1f',
			fontFamily: 'Ubuntu Mono',
			fontWeight: 700,
			fontSize: FONT_SIZE,
			lineHeight: 1
		},
		children: [
			dome(domeSource('#c9c7f7', '#e6e5fc'), { left: PADDING + 28, top: 104 }),
			dome(domeSource('#6965db', '#a29fef'), { left: PADDING, top: 84 }),
			{
				type: 'div',
				props: {
					children: 'Portfolio',
					style: {
						position: 'absolute',
						left: PADDING,
						top: PADDING - 20,
						fontFamily: 'Rajdhani',
						fontSize: 26,
						color: '#6b7280'
					}
				}
			},
			{ type: 'div', props: { children: firstName } },
			{
				type: 'img',
				props: {
					src: faviconSource,
					width: glyphWidth,
					height: glyphWidth / FAVICON_ASPECT_RATIO,
					style: { margin: `0 ${FONT_SIZE * 0.15}px` }
				}
			},
			{ type: 'div', props: { children: lastName } },
			{
				type: 'div',
				props: {
					style: {
						position: 'absolute',
						left: PADDING,
						right: PADDING,
						bottom: PADDING - 20,
						display: 'flex',
						justifyContent: 'space-between'
					},
					children: [
						label('Full stack software engineer'),
						label('jacksansom.com'),
						label(String(new Date().getFullYear()))
					]
				}
			}
		]
	}
};

const svg = await satori(card, {
	width: WIDTH,
	height: HEIGHT,
	fonts: [
		{ name: 'Rajdhani', data: bodyFont, weight: 400 },
		{ name: 'Ubuntu Mono', data: nameFont, weight: 700 }
	]
});

await writeFile('static/og-image.png', new Resvg(svg).render().asPng());
