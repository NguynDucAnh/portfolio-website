const platform = navigator.userAgentData?.platform || navigator.platform || '';

export const SHORTCUT_LABEL = /mac|iphone|ipad|ipod/i.test(platform) ? '⌘K' : 'Ctrl K';
