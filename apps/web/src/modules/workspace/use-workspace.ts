// Golden example: host app module hook.
// Reusable stateful logic: live read + write of one backend module.
// Used by the top bar and the home page.
import { api } from '@app/convex/api';
import { convexQuery } from '@convex-dev/react-query';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useMutation } from 'convex/react';
import { ConvexError } from 'convex/values';

/** Query options for route loaders (SSR) and the hook. One definition, one cache key. */
export const workspaceQuery = convexQuery(api.workspace.get, {});

/** Pure function: turn a backend error into a message that is safe to show (K5.1). */
function toUserMessage(error: unknown): string {
  if (error instanceof ConvexError && typeof error.data === 'string') {
    return error.data;
  }
  return 'Could not rename the workspace. Try again.';
}

/**
 * Live workspace name. Convex pushes changes, so every tab updates without refresh
 * and without manual invalidation. No optimistic update (K4.2).
 */
export function useWorkspace() {
  const { data: name } = useSuspenseQuery(workspaceQuery);
  const renameMutation = useMutation(api.workspace.rename);

  const rename = async (next: string) => {
    try {
      return await renameMutation({ name: next });
    } catch (error) {
      throw new Error(toUserMessage(error), { cause: error });
    }
  };

  return { name, rename };
}
