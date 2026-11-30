import type { Cookies } from '@sveltejs/kit';
import { describe, expect, it } from 'vitest';
import { setFlash, takeFlash } from '#lib/server/flash.ts';

function fakeCookies(initial: Record<string, string> = {}) {
	const jar = new Map(Object.entries(initial));
	const cookies = {
		get: (name: string) => jar.get(name),
		set: (name: string, value: string) => void jar.set(name, value),
		delete: (name: string) => void jar.delete(name)
	} as unknown as Cookies;
	return { jar, cookies };
}

describe('flash message', () => {
	it('is returned once', () => {
		const { cookies } = fakeCookies();
		setFlash(cookies, 'entry-created');
		expect(takeFlash(cookies)).toBe('Dein Eintrag wurde gespeichert.');
		expect(takeFlash(cookies)).toBeUndefined();
	});

	it('is undefined without a cookie', () => {
		expect(takeFlash(fakeCookies().cookies)).toBeUndefined();
	});

	it.each(['', 'unknown', '<b>text</b>', 'toString', '__proto__'])(
		'ignores and removes the unknown key %j',
		(key) => {
			const { cookies, jar } = fakeCookies({ flash: key });
			expect(takeFlash(cookies)).toBeUndefined();
			expect(jar.size).toBe(0);
		}
	);

	it('stores the key instead of the text', () => {
		const { cookies, jar } = fakeCookies();
		setFlash(cookies, 'entry-created');
		expect([...jar]).toEqual([['flash', 'entry-created']]);
	});
});
