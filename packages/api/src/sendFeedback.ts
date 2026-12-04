import { baseUrl } from './fetchLocation';

export type FeedbackType = 'bug' | 'feature' | 'message' | 'question';

const feedbackUrl = `${baseUrl}/feedback`;

export const sendFeedback = async (type: FeedbackType, message: string) => {
	try {
		const response = await fetch(feedbackUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ type, message }),
		});

		return response.ok;
	} catch (error) {
		console.error('Failed to send feedback:', error);

		return false;
	}
};
