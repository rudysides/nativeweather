import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';
import { withUniwind } from 'uniwind';

export const OpenMeteoLogo = withUniwind(({ color }: Pick<SvgProps, 'color'>) => {
	return (
		<Svg width={33.6} height={33.6} viewBox="0 0 48 48" fill="none" color={color}>
			<G clipPath="url(#clip0_264_3)" fill="currentColor">
				<Path d="M20.999 24.003a10.498 10.498 0 0110.5 10.665 1.501 1.501 0 001.872 1.476 4.508 4.508 0 015.628 4.36 4.5 4.5 0 01-4.5 4.5h-25.5a6 6 0 11.3-11.995 1.5 1.5 0 001.53-1.125 10.506 10.506 0 0110.17-7.88zm13.419 9a13.5 13.5 0 00-26.16-2.97 9 9 0 00.741 17.97h25.5a7.5 7.5 0 000-15h-.081z" />
				<Path d="M31.502 4.5a1.5 1.5 0 10-3 0v3a1.5 1.5 0 003 0v-3zm11.229 5.892a1.5 1.5 0 10-2.121-2.121l-2.124 2.121a1.502 1.502 0 002.124 2.124l2.12-2.124zM19.394 8.271a1.5 1.5 0 00-2.121 2.121l2.12 2.124a1.503 1.503 0 002.125-2.124l-2.124-2.121zm5.202 10.122a6 6 0 119.888 6.594 16.507 16.507 0 011.548 2.694 9 9 0 10-14.52-9.675 16.55 16.55 0 013.084.387zm13.452 12.222c1.8.645 3.375 1.77 4.566 3.216a1.5 1.5 0 00.117-2.226l-2.121-2.121a1.5 1.5 0 00-2.562 1.131zM43.502 19.5a1.5 1.5 0 100 3h3a1.5 1.5 0 100-3h-3z" />
			</G>
			<Defs>
				<ClipPath id="clip0_264_3">
					<Path fill="#fff" d="M0 0H48V48H0z" />
				</ClipPath>
			</Defs>
		</Svg>
	);
});
