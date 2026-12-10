import { isTauri } from '@tauri-apps/api/core';

export const desktopWidth = isTauri() ? 'w-full max-w-208 self-center' : undefined;
