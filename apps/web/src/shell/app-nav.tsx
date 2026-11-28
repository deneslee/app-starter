import { createLink, type LinkProps } from '@tanstack/react-router';
import { NavLink, type NavLinkProps } from '@mantine/core';

// Sidebar links. Build-time registration: a plain typed list (plugin stage 1, ADR 0002).
// Contribution shape for plugins → Deferred → extensions.

type NavAnchorProps = Omit<NavLinkProps, 'href'> &
  Omit<React.ComponentPropsWithRef<'a'>, keyof NavLinkProps>;

// Mantine NavLink rendered as an anchor, so the router can drive it.
// The router sets aria-current="page" on the active link; Mantine styles that as active.
function NavAnchor(props: NavAnchorProps) {
  return <NavLink component="a" {...props} />;
}

const RouterNavLink = createLink(NavAnchor);

interface NavItem {
  label: string;
  to: LinkProps['to'];
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/explore' },
  { label: 'Settings', to: '/settings' },
];

export function AppNav() {
  return (
    <nav>
      {navItems.map((item) => (
        <RouterNavLink
          key={item.label}
          to={item.to}
          label={item.label}
          activeOptions={{ exact: item.to === '/' }}
        />
      ))}
    </nav>
  );
}
