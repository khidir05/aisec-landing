type NavLinkItem = {
  type: 'link';
  href: string;
  label: string;
};

type NavDropdownItem = {
  type: 'dropdown';
  label: string;
  items: { href: string; label: string }[];
};

export type NavItem = NavLinkItem | NavDropdownItem;

export const navItems: NavItem[] = [
  {
    type: 'link',
    href: '/',
    label: 'Home',
  },
  {
    type: 'link',
    href: '/#features',
    label: 'Features',
  },
  {
    type: 'link',
    href: '/#tools',
    label: 'Security Tools',
  },
  {
    type: 'link',
    href: '/#benefits',
    label: 'Architecture',
  },
  {
    type: 'link',
    href: '/#faq',
    label: 'FAQ',
  },
  {
    type: 'link',
    href: '/contact',
    label: 'Contact',
  },
];
