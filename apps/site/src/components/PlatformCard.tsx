import { clsx } from 'clsx';
import { Text } from './Text';

const buttonClassName = 'shrink-0 rounded-full bg-primary-blue px-4 py-2 text-sm font-semibold text-white';
const actionClassName = clsx(buttonClassName, 'cursor-pointer hover:bg-primary-blue/90');
const linkClassName = clsx(buttonClassName, 'hover:bg-primary-blue/90');
const disabledClassName = clsx(buttonClassName, 'cursor-not-allowed opacity-50');

interface PlatformActionProps {
	label: string;
	href?: string;
	onAction?: () => void;
}

const PlatformAction = ({ label, href, onAction }: PlatformActionProps) => {
	if (onAction) {
		return (
			<button type="button" onClick={onAction} className={actionClassName}>
				{label}
			</button>
		);
	}

	if (href) {
		return (
			<a href={href} className={linkClassName}>
				{label}
			</a>
		);
	}

	return (
		<span aria-disabled="true" className={disabledClassName}>
			{label}
		</span>
	);
};

interface PlatformCardProps {
	icon: string;
	alt: string;
	title: string;
	subtitle?: string;
	actionLabel: string;
	href?: string;
	onAction?: () => void;
	iconClassName?: string;
}

export const PlatformCard = ({
	icon,
	alt,
	title,
	subtitle,
	actionLabel,
	href,
	onAction,
	iconClassName,
}: PlatformCardProps) => {
	return (
		<div className="flex flex-row items-center justify-between gap-2">
			<div className="flex flex-row items-center gap-2">
				<img src={icon} width="60" height="60" alt={alt} className={iconClassName} />
				<div className="flex flex-col">
					<Text className="text-left font-semibold">{title}</Text>
					{subtitle && <Text className="text-left">{subtitle}</Text>}
				</div>
			</div>
			<PlatformAction label={actionLabel} href={href} onAction={onAction} />
		</div>
	);
};
