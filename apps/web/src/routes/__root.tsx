import mantineCoreStyles from '@mantine/core/styles.css?url';

import { ShellFrame, theme } from '@app/ui';
import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider, Text } from '@mantine/core';
import { useWorkspace, workspaceQuery } from '@/modules/workspace/use-workspace';
import { AppNav } from '@/shell/app-nav';

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'App starter' },
    ],
    links: [
      { rel: 'stylesheet', href: mantineCoreStyles },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    ],
  }),
  // The top bar shows the workspace name, so load it for the first (SSR) render.
  loader: ({ context }) => context.queryClient.query({ ...workspaceQuery, staleTime: 'static' }),
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: () => <Text>Page not found.</Text>,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
        <HeadContent />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="auto">
          {children}
        </MantineProvider>
        <Scripts />
      </body>
    </html>
  );
}

function RootLayout() {
  return (
    <ShellFrame brand={<WorkspaceBrand />} navbar={<AppNav />}>
      <Outlet />
    </ShellFrame>
  );
}

function WorkspaceBrand() {
  const { name } = useWorkspace();
  return (
    <Text fw={600} truncate="end">
      {name}
    </Text>
  );
}
