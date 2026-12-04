import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';
import { clsx } from 'clsx';
import { Text } from './Text';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
	children: ReactNode;
	loading?: boolean;
}

export const Button = ({ children, loading = false, disabled, className, ...rest }: ButtonProps) => {
	const isDisabled = disabled || loading;
	const stateClassName = isDisabled ? 'opacity-55' : 'active:opacity-80 web:cursor-pointer web:hover:opacity-90';
	const buttonClassName = clsx(
		'w-full flex-row items-center justify-center gap-2 rounded-3xl bg-primary-blue p-4 select-none lg:px-6',
		stateClassName,
		className
	);
	const labelClassName = clsx('text-center font-semibold text-ui-foreground', loading && 'opacity-0');
	const accessibilityState = { disabled: isDisabled, busy: loading };

	return (
		<Pressable
			accessibilityRole="button"
			accessibilityState={accessibilityState}
			disabled={isDisabled}
			className={buttonClassName}
			{...rest}
		>
			<Text type="body" className={labelClassName}>
				{children}
			</Text>
			{loading && <ActivityIndicator colorClassName="accent-ui-foreground" className="absolute" />}
		</Pressable>
	);
};
