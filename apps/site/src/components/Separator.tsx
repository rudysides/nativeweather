import { clsx } from 'clsx';

interface SeparatorProps {
	className?: string;
}

export const Separator = ({ className }: SeparatorProps) => {
	const separatorClassName = clsx('border-b border-gray-200 dark:border-zinc-800', className);

	return <div role="separator" className={separatorClassName} />;
};
