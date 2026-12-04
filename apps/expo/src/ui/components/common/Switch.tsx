import { Switch as NativeSwitch } from 'react-native';
import { useCssColors } from '../../utils/useCssColors';

interface SwitchProps {
	value: boolean;
	onValueChange: (value: boolean) => void;
}

export const Switch = ({ value, onValueChange }: SwitchProps) => {
	const [on, off, thumb] = useCssColors(['--color-primary-blue', '--color-switch-off', '--color-ui-foreground']);

	return (
		<NativeSwitch
			value={value}
			onValueChange={onValueChange}
			thumbColor={thumb}
			trackColor={{ false: off, true: on }}
			{...{ activeThumbColor: thumb }}
		/>
	);
};
