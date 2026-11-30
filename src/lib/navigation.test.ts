import { describe, expect, it } from 'vitest';
import { ariaCurrent, navItems } from '#lib/navigation.ts';

const activeItems = (pathname: string) =>
	navItems.filter((item) => ariaCurrent(item.href, pathname)).map((item) => item.label);

describe('ariaCurrent', () => {
	it.each([
		['/', 'Heute'],
		['/lernpfad', 'Lernpfad'],
		['/akkorde', 'Akkorde'],
		['/tagebuch', 'Tagebuch']
	])('marks exactly one item on %s', (pathname, label) => {
		expect(activeItems(pathname)).toEqual([label]);
		expect(ariaCurrent(pathname, pathname)).toBe('page');
	});

	it.each([
		['/lernpfad/gitarre-halten', '/lernpfad', 'Lernpfad'],
		['/akkorde/am', '/akkorde', 'Akkorde'],
		['/tagebuch/neu', '/tagebuch', 'Tagebuch'],
		['/tagebuch/123/bearbeiten', '/tagebuch', 'Tagebuch']
	])('marks the main item on subpage %s', (pathname, href, label) => {
		expect(activeItems(pathname)).toEqual([label]);
		expect(ariaCurrent(href, pathname)).toBe('true');
	});

	it('marks nothing on unknown paths or paths that only share a prefix', () => {
		expect(activeItems('/unbekannt')).toEqual([]);
		expect(activeItems('/tagebuchx')).toEqual([]);
	});
});
