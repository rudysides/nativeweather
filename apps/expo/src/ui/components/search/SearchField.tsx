import { useTranslate } from '@tolgee/react';
import { Search, X } from '@/ui/components/icons/lucide';
import { type Ref, useState } from 'react';
import { Pressable, TextInput, type TextInputInstance } from 'react-native';
import { clsx } from 'clsx';
import { withUniwind } from 'uniwind';
import { RoundView } from '../common/RoundView';

const SearchIcon = withUniwind(Search);
const ClearIcon = withUniwind(X);

interface SearchFieldProps {
	value: string;
	onChangeText: (text: string) => void;
	onSubmit: () => void;
	onFocusChange?: (focused: boolean) => void;
	autoFocus?: boolean;
	ref?: Ref<TextInputInstance>;
}

export const SearchField = ({ value, onChangeText, onSubmit, onFocusChange, autoFocus, ref }: SearchFieldProps) => {
	const { t } = useTranslate('common');
	const [focused, setFocused] = useState(false);

	const changeFocus = (isFocused: boolean) => {
		setFocused(isFocused);
		onFocusChange?.(isFocused);
	};

	return (
		<RoundView
			className={clsx(
				'w-full flex-row items-center rounded-full bg-tertiary-system-background px-4 dark:bg-secondary-system-background',
				focused && 'border-primary-blue'
			)}
		>
			<Pressable onPress={onSubmit} accessibilityLabel={t('search.title')}>
				<SearchIcon size={22} colorClassName={focused ? 'accent-primary-blue' : 'accent-secondary-label'} />
			</Pressable>
			<TextInput
				ref={ref}
				value={value}
				autoFocus={autoFocus}
				onChangeText={onChangeText}
				onSubmitEditing={onSubmit}
				onFocus={() => changeFocus(true)}
				onBlur={() => changeFocus(false)}
				returnKeyType="search"
				autoComplete="off"
				placeholder={t('search.searchbar')}
				placeholderTextColorClassName="accent-secondary-label"
				className="mx-2 h-11 flex-1 text-[16px] text-label outline-none ios:leading-[20px]"
			/>
			{value.length > 0 && (
				<Pressable
					onPress={() => onChangeText('')}
					accessibilityLabel="Clear"
					className="active:opacity-50 web:cursor-pointer web:hover:opacity-50"
				>
					<ClearIcon size={22} colorClassName="accent-secondary-label" />
				</Pressable>
			)}
		</RoundView>
	);
};
