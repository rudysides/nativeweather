import type { MapWeatherPoint } from '@/core';
import { X } from '@/ui/components/icons/lucide';
import { useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { ActivityIndicator, Pressable as NativePressable, View } from 'react-native';
import { clsx } from 'clsx';
import { withUniwind } from 'uniwind';
import { Pressable } from '../common/Pressable';
import { Text } from '../common/Text';

const CloseIcon = withUniwind(X);

interface Size {
	width: number;
	height: number;
}

interface Point {
	x: number;
	y: number;
}

const popupOffset = 12;

const clampPopup = (anchor: Point, mapSize: Size, popupSize: Size) => {
	const maxX = Math.max(popupOffset, mapSize.width - popupSize.width - popupOffset);
	const maxY = Math.max(popupOffset, mapSize.height - popupSize.height - popupOffset);
	const fitsAbove = anchor.y >= popupSize.height + popupOffset * 2;
	const x = Math.min(Math.max(anchor.x + popupOffset, popupOffset), maxX);
	const y = fitsAbove ? anchor.y - popupSize.height - popupOffset : Math.min(anchor.y + popupOffset, maxY);

	return { x, y };
};

interface ReadyContentProps {
	title: string;
	weatherPoint: MapWeatherPoint;
}

const ReadyContent = ({ title, weatherPoint }: ReadyContentProps) => {
	const { value, detail, location } = weatherPoint;

	return (
		<>
			<Text type="caption" className="opacity-70">
				{title}
			</Text>
			<Text type="title" className="font-bold">
				{value}
			</Text>
			{!!detail && (
				<Text type="caption" className="opacity-70">
					{detail}
				</Text>
			)}
			{!!location && (
				<Text type="caption" className="opacity-70">
					{location}
				</Text>
			)}
		</>
	);
};

interface MapWeatherPopupProps {
	weatherPoint: MapWeatherPoint;
	anchor: Point;
	mapSize: Size;
	title: string;
	errorLabel: string;
	onClose: () => void;
}

export const MapWeatherPopup = ({
	weatherPoint,
	anchor,
	mapSize,
	title,
	errorLabel,
	onClose,
}: MapWeatherPopupProps) => {
	const [popupSize, setPopupSize] = useState<Size>({ width: 220, height: 96 });
	const point = clampPopup(anchor, mapSize, popupSize);
	const { status } = weatherPoint;
	const isLoading = status === 'loading';
	const popupClassName = clsx('absolute z-10 rounded-3xl bg-system-background p-3', isLoading && 'w-12');
	const popupStyle = { left: point.x, top: point.y, maxWidth: Math.min(288, mapSize.width - popupOffset * 2) };

	return (
		<NativePressable
			onLayout={(event: LayoutChangeEvent) => setPopupSize(event.nativeEvent.layout)}
			className={popupClassName}
			style={popupStyle}
		>
			<View className="flex-row items-start justify-between gap-3">
				<View className="min-w-0 shrink">
					{isLoading && <ActivityIndicator className="self-center" size="small" />}
					{status === 'error' && (
						<Text type="caption" className="mt-1 font-semibold">
							{errorLabel}
						</Text>
					)}
					{status === 'ready' && <ReadyContent title={title} weatherPoint={weatherPoint} />}
				</View>
				{!isLoading && (
					<Pressable onPress={onClose} accessibilityLabel="Close" className="h-fit rounded-full p-1">
						<CloseIcon colorClassName="accent-label" size={20} />
					</Pressable>
				)}
			</View>
		</NativePressable>
	);
};
