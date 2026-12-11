import {
	getBaseMapUrl,
	getWeatherTileUrl,
	useMapWeatherPoint,
	useWeather,
	weatherLayerId,
	weatherSourceId,
	weatherRasterPaint,
} from '@/core';
import type { BaseMapStyle, MapLoadStatus, WeatherMapLayer } from '@/core';
import { useTranslate } from '@tolgee/react';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import Map, { Layer, Source } from 'react-map-gl/maplibre';
import type { MapLayerMouseEvent, MapRef, ViewStateChangeEvent } from 'react-map-gl/maplibre';
import { Text } from '../common/Text';
import { CompactCredits, MapControls, MapNavigation, WeatherLayerButtons } from './MapControls';
import { MapWeatherPopup } from './MapWeatherPopup';

interface Point {
	x: number;
	y: number;
}

const layerTitleKeys: Record<WeatherMapLayer, number> = { tmp2m: 0, precip: 1, wind: 2 };
const homeZoom = 7;
const loadingPillDelayMs = 2000;

interface MapLibreViewProps {
	interactive?: boolean;
	inModal?: boolean;
}

export const MapLibreView = ({ interactive = false, inModal = false }: MapLibreViewProps) => {
	const { t } = useTranslate('weather');
	const location = useWeather((state) => state.weatherData?.location);
	const { weatherPoint, requestWeatherPoint, clearWeatherPoint } = useMapWeatherPoint(t('wind.current.gust'));
	const [layer, setLayer] = useState<WeatherMapLayer>('tmp2m');
	const [baseMap, setBaseMap] = useState<BaseMapStyle>('positron');
	const [status, setStatus] = useState<MapLoadStatus>('loading');
	const [showLoading, setShowLoading] = useState(false);
	const [size, setSize] = useState({ width: 0, height: 0 });
	const [markerAnchor, setMarkerAnchor] = useState<Point | null>(null);
	const [bearing, setBearing] = useState(0);
	const [weatherLayerVisible, setWeatherLayerVisible] = useState(true);
	const [showLegend, setShowLegend] = useState(false);
	const mapRef = useRef<MapRef>(null);
	const lat = location?.lat;
	const lon = location?.lon;
	const hasLocation = lat != null && lon != null;

	useEffect(() => {
		if (status !== 'loading') return;

		const timer = setTimeout(() => setShowLoading(true), loadingPillDelayMs);

		return () => {
			clearTimeout(timer);
			setShowLoading(false);
		};
	}, [status]);

	useEffect(() => {
		if (hasLocation) mapRef.current?.jumpTo({ center: [lon, lat], zoom: homeZoom });
	}, [hasLocation, lat, lon]);

	const handleMove = ({ target }: ViewStateChangeEvent) => {
		if (interactive) setBearing(target.getBearing());

		if (weatherPoint) {
			const point = target.project(weatherPoint.lngLat);
			setMarkerAnchor({ x: point.x, y: point.y });
		}
	};

	const handleClick = ({ point, lngLat }: MapLayerMouseEvent) => {
		if (!interactive || !weatherLayerVisible) return;

		setShowLegend(false);
		setMarkerAnchor({ x: point.x, y: point.y });
		requestWeatherPoint([lngLat.lng, lngLat.lat], layer);
	};

	const closePopup = () => {
		clearWeatherPoint();
		setMarkerAnchor(null);
	};

	const handleLayerChange = (next: WeatherMapLayer) => {
		setStatus('loading');
		setWeatherLayerVisible(true);
		setLayer(next);
		closePopup();
	};

	const handleClearLayer = () => {
		setStatus('loading');
		setWeatherLayerVisible(false);
		setShowLegend(false);
		closePopup();
	};

	const handleBaseMapChange = (style: BaseMapStyle) => {
		setStatus('loading');
		setBaseMap(style);
	};

	const handleLegendChange = (show: boolean) => {
		setShowLegend(show);
		if (show) closePopup();
	};

	const handleLayout = ({ nativeEvent }: LayoutChangeEvent) =>
		setSize({ width: nativeEvent.layout.width, height: nativeEvent.layout.height });

	const locate = () => {
		if (hasLocation) mapRef.current?.easeTo({ center: [lon, lat], zoom: homeZoom, duration: 500 });
	};

	const zoomIn = () => mapRef.current?.zoomIn({ duration: 300 });
	const zoomOut = () => mapRef.current?.zoomOut({ duration: 300 });
	const resetNorth = () => mapRef.current?.resetNorth({ duration: 300 });

	const initialViewState = {
		longitude: hasLocation ? lon : 0,
		latitude: hasLocation ? lat : 0,
		zoom: hasLocation ? homeZoom : 2,
	};
	const weatherTiles = [getWeatherTileUrl(layer)];
	const showPopup = interactive && weatherPoint && markerAnchor && size.width > 0;
	const popupTitle = weatherPoint ? t(`maps.layer.${layerTitleKeys[weatherPoint.layer]}`) : '';

	return (
		<View className="relative w-full flex-1 overflow-hidden" onLayout={handleLayout}>
			<View style={StyleSheet.absoluteFill}>
				<Map
					ref={mapRef}
					initialViewState={initialViewState}
					mapStyle={getBaseMapUrl(baseMap)}
					style={{ width: '100%', height: '100%', borderRadius: inModal ? 24 : 16 }}
					attributionControl={false}
					dragRotate={interactive}
					pitchWithRotate={false}
					onMove={handleMove}
					onClick={handleClick}
					onIdle={() => setStatus('ready')}
					onError={() => setStatus('error')}
				>
					{weatherLayerVisible && (
						<Source
							key={layer}
							id={weatherSourceId}
							type="raster"
							tiles={weatherTiles}
							tileSize={256}
							minzoom={0}
							maxzoom={6}
						>
							<Layer id={weatherLayerId} type="raster" paint={weatherRasterPaint} />
						</Source>
					)}
				</Map>
			</View>
			{interactive && (
				<MapNavigation
					bearing={bearing}
					onZoomIn={zoomIn}
					onZoomOut={zoomOut}
					onLocate={locate}
					onResetNorth={resetNorth}
				/>
			)}
			{showLoading && (
				<View className="pointer-events-none absolute inset-0 z-20 items-center justify-center">
					<View className="flex-row items-center gap-3 rounded-full bg-system-background px-5 py-3">
						<ActivityIndicator size="small" />
						<Text type="body" className="font-semibold">
							{t('maps.loading')}
						</Text>
					</View>
				</View>
			)}
			{status === 'error' && (
				<View className="absolute inset-0 items-center justify-center bg-system-background/90 p-6">
					<Text type="body" className="text-center font-semibold">
						{t('maps.loadError')}
					</Text>
				</View>
			)}
			{showPopup && (
				<MapWeatherPopup
					weatherPoint={weatherPoint}
					anchor={markerAnchor}
					mapSize={size}
					title={popupTitle}
					errorLabel={t('maps.weatherUnavailable')}
					onClose={closePopup}
				/>
			)}
			{interactive ? (
				<MapControls
					layer={layer}
					weatherLayerVisible={weatherLayerVisible}
					onLayerChange={handleLayerChange}
					onClearLayer={handleClearLayer}
					onBaseMapChange={handleBaseMapChange}
					showLegend={showLegend}
					onLegendChange={handleLegendChange}
				/>
			) : (
				<>
					<CompactCredits />
					<View className="absolute right-4 bottom-4 gap-2">
						<WeatherLayerButtons compact onLayerChange={handleLayerChange} />
					</View>
				</>
			)}
		</View>
	);
};
