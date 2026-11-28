// Golden example: route.
// Each route loads the data it renders. The loader fills the Query cache on the
// server (SSR); the component reads the same query and stays live after hydration.
import { EditableText } from '@app/ui';
import { createFileRoute } from '@tanstack/react-router';
import { Stack, Text, Title } from '@mantine/core';
import { useWorkspace, workspaceQuery } from '@/modules/workspace/use-workspace';

export const Route = createFileRoute('/')({
  loader: ({ context }) => context.queryClient.query({ ...workspaceQuery, staleTime: 'static' }),
  component: HomePage,
});

function HomePage() {
  const { name, rename } = useWorkspace();

  return (
    <Stack maw={520}>
      <Title order={2}>Home</Title>
      <Text c="dimmed">
        Rename the workspace. Open this page in a second tab: the name updates there and in the top
        bar without a refresh.
      </Text>
      <EditableText label="Workspace name" value={name} onSave={rename} maxLength={60} />
    </Stack>
  );
}
