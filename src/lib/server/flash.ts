import type { Cookies } from '@sveltejs/kit';

const COOKIE = 'flash';

// The cookie only contains the key, so that no foreign text can be shown.
const MESSAGES = {
	'entry-created': 'Dein Eintrag wurde gespeichert.'
} as const;

export type FlashKey = keyof typeof MESSAGES;

/** Stores a success message for the page shown after the redirect. */
export function setFlash(cookies: Cookies, key: FlashKey): void {
	cookies.set(COOKIE, key, { path: '/', sameSite: 'lax', maxAge: 60 });
}

/** Returns the stored message and removes it, so that it is shown only once. */
export function takeFlash(cookies: Cookies): string | undefined {
	const key = cookies.get(COOKIE);
	if (key === undefined) return undefined;
	cookies.delete(COOKIE, { path: '/' });
	return Object.hasOwn(MESSAGES, key) ? MESSAGES[key as FlashKey] : undefined;
}
