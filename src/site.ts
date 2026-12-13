// The site's navigation, kept the same as the old Squarespace site for now
// (decided 2026-12-12). An item with no `href` has no page yet: it is shown
// dimmed and not linked, so the structure is visible before the work is in.

export interface NavItem {
	label: string;
	href?: string;
	children?: NavItem[];
	/** List this many of the newest journal entries under the item, then a
	 * link to `href` for all of them, so the list stays short however many
	 * there are. The entry being read is always shown. */
	latest?: number;
}

export const NAV: NavItem[] = [
	{
		label: 'Photography',
		children: [{ label: 'Landscapes', href: '/landscapes/' }, { label: 'Portraits' }, { label: 'Adventure', href: '/adventure/' }],
	},
	{ label: 'Illustration' },
	{ label: 'Video' },
	{
		label: 'Projects',
		children: [{ label: 'ConvenienceTO' }, { label: 'Sparrow' }, { label: 'Subtle' }],
	},
	{ label: 'Journal', href: '/journal/', latest: 5 },
];

export const SECONDARY: NavItem[] = [
	{ label: 'About', href: '/about/' },
	{ label: '9 to 5', href: '/about/#work' },
	{ label: 'Contact' },
];

// The profiles linked from the old site. Icons are Tabler outline names.
export const SOCIAL = [
	{ label: 'Instagram', icon: 'brand-instagram', href: 'https://www.instagram.com/derekattewell/' },
	{ label: 'LinkedIn', icon: 'brand-linkedin', href: 'https://www.linkedin.com/in/derekattewell/' },
	{ label: 'Behance', icon: 'brand-behance', href: 'https://www.behance.net/derekattewell' },
	{ label: 'VSCO', icon: 'brand-vsco', href: 'https://vsco.co/derekattewell' },
	{ label: 'YouTube', icon: 'brand-youtube', href: 'https://www.youtube.com/channel/UCFSPb63Xfds-F4KoW4v3xug' },
	{ label: 'SoundCloud', icon: 'brand-soundcloud', href: 'https://soundcloud.com/derek-attewell' },
	{ label: 'Facebook', icon: 'brand-facebook', href: 'https://www.facebook.com/10204224802054108' },
] as const;

// The series the home page opens on. Only its landscape-orientation photos
// are used there, since the home gallery fills the screen.
export const HOME_SERIES = 'landscapes';
