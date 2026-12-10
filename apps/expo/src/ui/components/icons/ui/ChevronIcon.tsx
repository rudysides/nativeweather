import { ChevronRight } from '@/ui/components/icons/lucide';
import type { LucideProps } from 'lucide-react-native';
import { withUniwind } from 'uniwind';

const TrimmedChevron = ({ size = 24, style, ...props }: LucideProps) => (
	<ChevronRight size={size} style={[{ marginRight: -Number(size) / 4 }, style]} {...props} />
);

export const ChevronIcon = withUniwind(TrimmedChevron);
