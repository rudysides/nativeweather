import { router, useNavigation } from 'expo-router';
import { useSyncExternalStore } from 'react';

export const useStackedModal = () => {
	const navigation = useNavigation();
	const index = useSyncExternalStore(
		(onChange) => navigation.addListener('state', onChange),
		() => navigation.getState()?.index ?? 0
	);
	const stacked = index > 0;
	const onBack = stacked ? () => router.back() : undefined;

	const onClose = () => {
		if (stacked) navigation.getParent()?.goBack();
		else if (router.canGoBack()) router.back();
		else router.replace('/');
	};

	return { stacked, onBack, onClose };
};
