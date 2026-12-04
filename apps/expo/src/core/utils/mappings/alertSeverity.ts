export type AlertSeverityLevel = 'fair' | 'moderate' | 'unhealthy';

const severityLevels: Record<string, AlertSeverityLevel> = {
	Moderate: 'moderate',
	Severe: 'unhealthy',
	Extreme: 'unhealthy',
};

export const getAlertSeverityLevel = (severity: string) => severityLevels[severity] ?? 'fair';
