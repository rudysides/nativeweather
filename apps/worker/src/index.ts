import { buildSlug, fetchWeatherResult, getCityTitle, isReservedSlug } from '@nativeweather/api';
import type { WeatherResult } from '@nativeweather/api';
import type { NormalizedData } from '@nativeweather/types';

interface Env {
	ASSETS: Fetcher;
}

interface Meta {
	title: string;
	description: string;
	tags: string;
}

const siteUrl = 'https://nativeweather.app';
const previewImage = new URL('/preview-image.png', siteUrl).href;

const escape = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const analytics =
	'<script defer src="https://cloud.umami.is/script.js" data-website-id="456c4be6-edf0-4594-9050-f577163b5be7" data-domains="nativeweather.app"></script>';
const decodePath = (pathname: string) => {
	try {
		return decodeURIComponent(pathname.slice(1));
	} catch {
		return null;
	}
};

const getCitySlug = (pathname: string) => {
	const slug = decodePath(pathname);

	if (slug === null) return null;

	return slug && !slug.includes('/') && !slug.includes('.') && !isReservedSlug(slug) ? slug : undefined;
};

const getCityMeta = ({ location }: NormalizedData) => {
	const { name, region, country } = location;
	const title = getCityTitle(location);
	const place = [name, region, country]
		.map((part) => part.trim())
		.filter(
			(part, index, parts) => part && parts.findIndex((other) => other.toLowerCase() === part.toLowerCase()) === index
		)
		.join(', ');
	const description = `Check current weather and forecasts for ${place} with NativeWeather.`;
	const url = new URL(buildSlug(location), siteUrl).href;
	const tags = [
		`<link rel="canonical" href="${escape(url)}">`,
		...Object.entries({
			'og:type': 'website',
			'og:site_name': 'NativeWeather',
			'og:locale': 'en_US',
			'og:url': url,
			'og:title': title,
			'og:description': description,
			'og:image': previewImage,
			'og:image:width': '1200',
			'og:image:height': '630',
		}).map(([property, content]) => `<meta property="${property}" content="${escape(content)}">`),
		...Object.entries({
			'twitter:card': 'summary_large_image',
			'twitter:title': title,
			'twitter:description': description,
			'twitter:image': previewImage,
		}).map(([name, content]) => `<meta name="${name}" content="${escape(content)}">`),
	];

	return { title, description, tags: tags.join('') };
};

const notFoundResult: WeatherResult = { weather: null, error: 'notfound' };

const notFoundMeta: Meta = {
	title: 'Page not found | NativeWeather',
	description: "We couldn't find that location or page. Search for another city with NativeWeather.",
	tags: '<meta name="robots" content="noindex, follow">',
};

const withHead = (response: Response, head: string) =>
	new HTMLRewriter()
		.on('head', { element: (element) => void element.append(head, { html: true }) })
		.transform(response);
export default {
	fetch: async (request, env) => {
		const url = new URL(request.url);
		const city = ['GET', 'HEAD'].includes(request.method) ? getCitySlug(url.pathname) : undefined;

		if (city === undefined) {
			const response = await env.ASSETS.fetch(request);
			return response.headers.get('Content-Type')?.startsWith('text/html') ? withHead(response, analytics) : response;
		}

		const query = [city, url.searchParams.get('r'), url.searchParams.get('cr')].filter(Boolean).join(', ');
		const [page, { weather, error }] = await Promise.all([
			env.ASSETS.fetch(new URL('/', url)),
			city === null ? notFoundResult : fetchWeatherResult(query),
		]);
		const found = Boolean(weather);
		const missing = error === 'notfound';
		const meta = weather ? getCityMeta(weather) : missing ? notFoundMeta : null;

		const html = meta
			? new HTMLRewriter()
					.on('title', { element: (element) => void element.setInnerContent(meta.title) })
					.on('meta[name="description"]', {
						element: (element) => void element.setAttribute('content', meta.description),
					})
					.transform(withHead(page, meta.tags + analytics))
			: withHead(page, analytics);

		const headers = new Headers(html.headers);
		if (found) headers.set('Cache-Control', 'public, s-maxage=300');
		else if (!missing) headers.set('Cache-Control', 'no-store');

		const status = found ? 200 : missing ? 404 : 503;

		return new Response(html.body, { status, headers });
	},
} satisfies ExportedHandler<Env>;
