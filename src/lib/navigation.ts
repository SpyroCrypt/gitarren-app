export interface NavItem {
	href: '/' | '/lernpfad' | '/akkorde' | '/tagebuch';
	label: string;
}

export const navItems: readonly NavItem[] = [
	{ href: '/', label: 'Heute' },
	{ href: '/lernpfad', label: 'Lernpfad' },
	{ href: '/akkorde', label: 'Akkorde' },
	{ href: '/tagebuch', label: 'Tagebuch' }
];

/**
 * Value for `aria-current` of a navigation link: 'page' on the page itself,
 * 'true' on its subpages, undefined otherwise.
 */
export function ariaCurrent(href: string, pathname: string): 'page' | 'true' | undefined {
	if (pathname === href) return 'page';
	if (href !== '/' && pathname.startsWith(`${href}/`)) return 'true';
	return undefined;
}
