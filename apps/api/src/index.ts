const weatherApiBaseUrl = 'https://api.weatherapi.com/v1';
const airQualityApiUrl = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const feedbackTypes = new Set(['bug', 'feature', 'message', 'question']);
const feedbackMaxMessageLength = 5000;
const emailJsUrl = 'https://api.emailjs.com/api/v1.0/email/send';
const corsHeaders = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
	'Access-Control-Allow-Headers': 'Content-Type',
};

const route = async (request: Request, env: Env) => {
	const url = new URL(request.url);

	if (url.pathname === '/favicon.ico') return new Response(null, { status: 204 });
	if (url.pathname === '/forecast.json') return fetchForecast(url.searchParams, env);
	if (url.pathname === '/search.json') return fetchLocation(url.searchParams, env);
	if (url.pathname === '/air-quality') return fetchAirQuality(url.searchParams);
	if (url.pathname === '/weather') return fetchWeather(url.searchParams, env);
	if (url.pathname === '/feedback' && request.method === 'POST') return sendFeedback(request, env);

	return Response.json({ error: 'Not found' }, { status: 404 });
};

export default {
	fetch: async (request: Request, env: Env) => {
		if (request.method === 'OPTIONS') {
			return new Response(null, { status: 204, headers: corsHeaders });
		}

		const response = await route(request, env);

		return withCorsHeaders(response);
	},
} satisfies ExportedHandler<Env>;

const withCorsHeaders = (response: Response) => {
	const headers = new Headers(response.headers);

	for (const [key, value] of Object.entries(corsHeaders)) {
		headers.set(key, value);
	}

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
};

const fetchForecast = async (params: URLSearchParams, env: Env) => {
	const query = params.get('q');

	if (!query) {
		return Response.json({ error: 'Missing query parameter' }, { status: 400 });
	}

	try {
		const weatherUrl = `${weatherApiBaseUrl}/forecast.json?key=${env.WEATHER_API_KEY}&q=${encodeURIComponent(query)}&days=7&aqi=no&alerts=yes`;

		const response = await fetch(weatherUrl);

		if (!response.ok) {
			return await weatherApiError(response);
		}

		const weatherData = await response.json();

		if (!weatherData) {
			throw new Error('City not found');
		}

		return Response.json(weatherData);
	} catch (error) {
		console.error('Failed to fetch weather data:', error);
		return Response.json({ error: getErrorMessage(error) }, { status: 502 });
	}
};

const fetchLocation = async (params: URLSearchParams, env: Env) => {
	const searchedLocation = params.get('q');
	const locationUrl = `${weatherApiBaseUrl}/search.json?key=${env.WEATHER_API_KEY}&q=${encodeURIComponent(searchedLocation ?? '')}`;

	try {
		if (!searchedLocation) {
			throw new Error('Missing query parameter');
		}

		const response = await fetch(locationUrl);

		if (!response.ok) {
			throw new Error(`Error: ${response.status}`);
		}

		const locationData = await response.json();

		if (!locationData) {
			throw new Error("Can't fetch suggestions");
		}

		return Response.json(locationData);
	} catch (error) {
		console.error('Failed to fetch suggestions data:', error);
		return Response.json({ error: getErrorMessage(error) }, { status: 500 });
	}
};

const fetchAirQuality = async (params: URLSearchParams) => {
	const lat = params.get('lat');
	const lon = params.get('lon');
	const airQualityUrl = `${airQualityApiUrl}?latitude=${lat}&longitude=${lon}&current=european_aqi,us_aqi,pm10,pm2_5,ozone,nitrogen_dioxide,carbon_monoxide`;

	try {
		if (!lat || !lon) {
			throw new Error('Missing lat/lon query parameters');
		}

		const response = await fetch(airQualityUrl);

		if (!response.ok) {
			throw new Error('Response is not okay');
		}

		const airQualityData = await response.json();

		return Response.json(airQualityData);
	} catch (error) {
		console.error('Failed to fetch air quality data:', error);
		return Response.json({ error: getErrorMessage(error) }, { status: 500 });
	}
};

const fetchWeather = async (params: URLSearchParams, env: Env) => {
	const query = params.get('q');

	if (!query) {
		return Response.json({ error: 'Missing query parameter' }, { status: 400 });
	}

	try {
		const weatherUrl = `${weatherApiBaseUrl}/forecast.json?key=${env.WEATHER_API_KEY}&q=${encodeURIComponent(query)}&days=7&aqi=no&alerts=yes`;

		const weatherResponse = await fetch(weatherUrl);

		if (!weatherResponse.ok) {
			return await weatherApiError(weatherResponse);
		}

		const weatherData: { location: { lat: number; lon: number } } = await weatherResponse.json();

		if (!weatherData) {
			throw new Error('City not found');
		}

		const airQualityResponse = await fetchAirQuality(
			new URLSearchParams({
				lat: String(weatherData.location.lat),
				lon: String(weatherData.location.lon),
			})
		);
		const airQualityData: { error?: string } = await airQualityResponse.json();

		return Response.json({
			weatherData,
			airQualityData: airQualityData.error ? null : airQualityData,
		});
	} catch (error) {
		console.error('Failed to fetch weather data:', error);
		return Response.json({ error: getErrorMessage(error) }, { status: 500 });
	}
};

const locationNotFoundCode = 1006;

const weatherApiError = async (response: Response) => {
	const body = await response.json<{ error?: { code?: number } }>().catch(() => null);

	if (body?.error?.code === locationNotFoundCode) {
		return Response.json({ error: 'City not found' }, { status: 404 });
	}

	console.error('Weather API failed:', response.status, body?.error?.code);
	return Response.json({ error: `Error: ${response.status}` }, { status: 502 });
};

const sendFeedback = async (request: Request, env: Env) => {
	const { success } = await env.FEEDBACK_RATE_LIMITER.limit({
		key: request.headers.get('CF-Connecting-IP') ?? 'unknown',
	});

	if (!success) {
		return Response.json({ error: 'Too many requests' }, { status: 429 });
	}

	const body = await request.json<{ type?: unknown; message?: unknown }>().catch(() => null);

	if (!body) {
		return Response.json({ error: 'Invalid JSON' }, { status: 400 });
	}

	const type = typeof body.type === 'string' ? body.type.trim() : '';
	const message = typeof body.message === 'string' ? body.message.trim() : '';

	if (!feedbackTypes.has(type) || !message || message.length > feedbackMaxMessageLength) {
		return Response.json({ error: 'Invalid feedback' }, { status: 400 });
	}

	try {
		const emailResponse = await fetch(emailJsUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				service_id: env.EMAILJS_SERVICE_ID,
				template_id: env.EMAILJS_TEMPLATE_ID,
				user_id: env.EMAILJS_PUBLIC_KEY,
				accessToken: env.EMAILJS_PRIVATE_KEY,
				template_params: {
					type,
					message,
					subject: `${type}: NativeWeather Contact Form`,
					email: env.FEEDBACK_EMAIL,
				},
			}),
		});

		if (!emailResponse.ok) {
			console.error('EmailJS request failed:', emailResponse.status, await emailResponse.text());
			return Response.json({ error: 'Email delivery failed' }, { status: 502 });
		}

		return Response.json({ ok: true });
	} catch (error) {
		console.error('Failed to send feedback:', error);
		return Response.json({ error: getErrorMessage(error) }, { status: 502 });
	}
};

const getErrorMessage = (error: unknown) => {
	return error instanceof Error ? error.message : 'An unknown error occurred';
};
