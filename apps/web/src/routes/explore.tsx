import { createFileRoute } from '@tanstack/react-router';
import { Stack, Text, Title } from '@mantine/core';

// Placeholder page (REQUIREMENTS → non-goal: real page content).
export const Route = createFileRoute('/explore')({
  component: () => (
    <Stack>
      <Title order={2}>Explore</Title>
      <Text c="dimmed">Placeholder page.</Text>
    </Stack>
  ),
});
