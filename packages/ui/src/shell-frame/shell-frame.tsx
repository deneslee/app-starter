// Minimal app shell: top bar, sidebar, content (REQUIREMENTS → Core capability 3).
// The host gives the content. This component owns layout, chrome colors and the
// phone menu behaviour.
import { AppShell, Burger } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classes from './shell-frame.module.css';

export interface ShellFrameProps {
  /** Left side of the top bar, for example the app name. */
  brand: React.ReactNode;
  /** Right side of the top bar. */
  headerEnd?: React.ReactNode;
  /** Sidebar content, usually a list of links. */
  navbar: React.ReactNode;
  children: React.ReactNode;
}

export function ShellFrame({ brand, headerEnd, navbar, children }: ShellFrameProps) {
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <AppShell
      header={{ height: 52 }}
      navbar={{ width: 220, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header className={classes.chrome}>
        <div className={classes.header}>
          <Burger
            opened={opened}
            onClick={toggle}
            hiddenFrom="sm"
            size="sm"
            className={classes.burger}
            aria-label={opened ? 'Close navigation' : 'Open navigation'}
          />
          {brand}
          {headerEnd ? <div className={classes.headerEnd}>{headerEnd}</div> : null}
        </div>
      </AppShell.Header>

      <AppShell.Navbar
        className={`${classes.chrome} ${classes.navbar}`}
        aria-label="Main navigation"
        // On a phone, close the menu after the user picks a link.
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) {
            close();
          }
        }}
      >
        {navbar}
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
