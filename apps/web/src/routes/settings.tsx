import { createFileRoute } from '@tanstack/react-router';
import {
  type MantineColorScheme,
  SegmentedControl,
  Stack,
  Text,
  Title,
  useMantineColorScheme,
} from '@mantine/core';

export const Route = createFileRoute('/settings')({
  component: SettingsPage,
});

const schemes: { label: string; value: MantineColorScheme }[] = [
  { label: 'System', value: 'auto' },
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
];

function SettingsPage() {
  // Mantine stores the choice in localStorage. Default follows the system (QUALITY → UI).
  const { colorScheme, setColorScheme } = useMantineColorScheme();

  return (
    <Stack maw={520}>
      <Title order={2}>Settings</Title>
      <Text fw={500} id="color-scheme-label">
        Color scheme
      </Text>
      <SegmentedControl
        aria-labelledby="color-scheme-label"
        data={schemes}
        value={colorScheme}
        onChange={(value) => setColorScheme(value as MantineColorScheme)}
      />
    </Stack>
  );
}
