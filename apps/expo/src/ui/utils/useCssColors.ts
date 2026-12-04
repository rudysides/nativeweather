import { useCSSVariable } from 'uniwind';

const toColor = (value: string | number | undefined) => (typeof value === 'string' ? value : undefined);

export const useCssColor = (name: string) => toColor(useCSSVariable(name));

export const useCssColors = (names: string[]) => useCSSVariable(names).map(toColor);
