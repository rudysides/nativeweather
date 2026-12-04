export const getDirection = (
	angle: number | null | undefined,
	type: 'short' | 'long',
	translate: (key: string) => string
) => {
	if (angle == null) return null;

	const directions = [
		translate(`wind.label.${type}.N`),
		translate(`wind.label.${type}.NNE`),
		translate(`wind.label.${type}.NE`),
		translate(`wind.label.${type}.ENE`),
		translate(`wind.label.${type}.E`),
		translate(`wind.label.${type}.ESE`),
		translate(`wind.label.${type}.SE`),
		translate(`wind.label.${type}.SSE`),
		translate(`wind.label.${type}.S`),
		translate(`wind.label.${type}.SSW`),
		translate(`wind.label.${type}.SW`),
		translate(`wind.label.${type}.WSW`),
		translate(`wind.label.${type}.W`),
		translate(`wind.label.${type}.WNW`),
		translate(`wind.label.${type}.NW`),
		translate(`wind.label.${type}.NNW`),
	];

	const index = Math.round(angle / 22.5) % 16;

	return directions[index];
};
