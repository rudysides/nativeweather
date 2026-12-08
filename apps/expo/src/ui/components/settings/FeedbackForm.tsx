import { sendFeedback } from '@nativeweather/api';
import type { FeedbackType } from '@nativeweather/api';
import { useTranslate } from '@tolgee/react';
import { Bug, Check, ChevronDown, CircleQuestionMark, Cog, MessageCircle } from '@/ui/components/icons/lucide';
import { useState } from 'react';
import { Keyboard, TextInput, View } from 'react-native';
import { withUniwind } from 'uniwind';
import { Button } from '../common/Button';
import { Pressable } from '../common/Pressable';
import { RoundView } from '../common/RoundView';
import { Text } from '../common/Text';
import { toast } from '../common/Toaster';

const CheckIcon = withUniwind(Check);
const ChevronDownIcon = withUniwind(ChevronDown);

const feedbackTypes = {
	bug: withUniwind(Bug),
	feature: withUniwind(Cog),
	message: withUniwind(MessageCircle),
	question: withUniwind(CircleQuestionMark),
};

const feedbackTypeList: FeedbackType[] = ['bug', 'feature', 'message', 'question'];

interface TypeIconProps {
	type: FeedbackType;
}

const TypeIcon = ({ type }: TypeIconProps) => {
	const Icon = feedbackTypes[type];

	return <Icon colorClassName="accent-primary-blue" />;
};

interface TypeOptionProps {
	variant: FeedbackType;
	selected: boolean;
	onSelect: (type: FeedbackType) => void;
}

const TypeOption = ({ variant, selected, onSelect }: TypeOptionProps) => {
	const { t } = useTranslate('settings');

	return (
		<Pressable
			accessibilityRole="button"
			onPress={() => onSelect(variant)}
			className="flex-row items-center gap-4 px-4 py-3"
		>
			<View className="h-6 w-6 items-center justify-center">
				<TypeIcon type={variant} />
			</View>
			<View className="flex-1">
				<Text type="body">{t(`feedback.${variant}`)}</Text>
			</View>
			<View className="h-6 w-6 items-center justify-center">
				{selected && <CheckIcon colorClassName="accent-label" size={20} />}
			</View>
		</Pressable>
	);
};

export const FeedbackForm = () => {
	const { t } = useTranslate('settings');
	const [open, setOpen] = useState(false);
	const [type, setType] = useState<FeedbackType | null>(null);
	const [message, setMessage] = useState('');
	const [sending, setSending] = useState(false);
	const typeLabel = type ? t(`feedback.${type}`) : t('feedback.select');

	const submit = async () => {
		if (sending) return;
		Keyboard.dismiss();

		if (!type || message.trim().length === 0) {
			toast.error(t('feedback.toast.error'));

			return;
		}

		setSending(true);

		const sent = await sendFeedback(type, message);

		setSending(false);

		if (!sent) {
			toast.error(t('feedback.toast.error'));

			return;
		}

		setType(null);
		setMessage('');
		toast.success(t('feedback.toast.sent'));
	};

	const selectType = (variant: FeedbackType) => {
		setType(variant);
		setOpen(false);
	};

	return (
		<View className="gap-4">
			<RoundView>
				<Pressable
					onPress={() => setOpen((isOpen) => !isOpen)}
					accessibilityRole="button"
					className="flex-row items-center justify-between gap-2 px-4 py-3"
				>
					<View className="flex-row items-center gap-3">
						{type && <TypeIcon type={type} />}
						<Text type="body" className="font-semibold">
							{typeLabel}
						</Text>
					</View>
					<ChevronDownIcon colorClassName="accent-label" />
				</Pressable>
				{open &&
					feedbackTypeList.map((variant) => (
						<TypeOption key={variant} variant={variant} selected={type === variant} onSelect={selectType} />
					))}
			</RoundView>
			<View className="gap-3">
				<Text type="sectiontitle">{t('feedback.message')}</Text>
				<TextInput
					value={message}
					onChangeText={setMessage}
					placeholder={t('feedback.placeholder')}
					placeholderTextColorClassName="accent-secondary-label"
					multiline
					textAlignVertical="top"
					className="h-[200px] resize-none rounded-3xl border border-hairline bg-card-background px-4 py-3 text-base text-label outline-none"
				/>
			</View>
			<Button onPress={() => void submit()} loading={sending}>
				{t('feedback.button.send')}
			</Button>
		</View>
	);
};
