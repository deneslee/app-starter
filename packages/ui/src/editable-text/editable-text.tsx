import { useState } from 'react';
import { Button, Group, TextInput } from '@mantine/core';

// Golden example: shared UI component.
// Rendering and local UI state only. It knows nothing about Convex or the host (K1.4).

export interface EditableTextProps {
  /** Current saved value. Shown while the user is not editing. */
  value: string;
  /** Saves a new value. Reject with an Error to show its message. */
  onSave: (next: string) => Promise<unknown>;
  /** Visible label; also names the input for screen readers. */
  label: string;
  maxLength?: number;
}

/**
 * Text field with an explicit save. While the user is not editing, it follows
 * `value`, so outside updates (for example from another tab) appear at once.
 * Enter saves. Escape drops the draft.
 */
export function EditableText({ value, onSave, label, maxLength }: EditableTextProps) {
  // null = not editing: the field shows `value`.
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const dirty = draft !== null && draft !== value;

  const cancel = () => {
    setDraft(null);
    setError(null);
  };

  const save = async () => {
    if (!dirty || saving) {
      return;
    }
    setSaving(true);
    try {
      await onSave(draft);
      cancel();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <Group align="flex-start" gap="xs">
        <TextInput
          label={label}
          value={draft ?? value}
          maxLength={maxLength}
          error={error}
          onChange={(event) => setDraft(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              cancel();
            }
          }}
          style={{ flex: 1 }}
        />
        <Button type="submit" mt={25} disabled={!dirty} loading={saving}>
          Save
        </Button>
      </Group>
    </form>
  );
}
