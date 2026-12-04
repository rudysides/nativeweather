import { isTauri } from '@tauri-apps/api/core';

export const desktopWidth = isTauri() ? 'w-full max-w-4xl self-center' : undefined;
