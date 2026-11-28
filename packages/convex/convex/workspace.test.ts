// Tests go through the public functions only (QUALITY → Tests).
import { convexTest } from 'convex-test';
import { describe, expect, it } from 'vite-plus/test';
import { api } from './_generated/api';
import schema from './schema';

const modules = import.meta.glob(['./**/*.ts', './_generated/*.js', '!./**/*.test.ts']);

describe('workspace', () => {
  it('returns the default name before the first rename', async () => {
    const t = convexTest(schema, modules);
    expect(await t.query(api.workspace.get, {})).toBe('My workspace');
  });

  it('stores a normalized name and returns it', async () => {
    const t = convexTest(schema, modules);
    const saved = await t.mutation(api.workspace.rename, { name: '  Acme   Labs ' });
    expect(saved).toBe('Acme Labs');
    expect(await t.query(api.workspace.get, {})).toBe('Acme Labs');
  });

  it('keeps one row when renamed twice', async () => {
    const t = convexTest(schema, modules);
    await t.mutation(api.workspace.rename, { name: 'First' });
    await t.mutation(api.workspace.rename, { name: 'Second' });
    const rows = await t.run((ctx) => ctx.db.query('workspace').collect());
    expect(rows.map((row) => row.name)).toEqual(['Second']);
  });

  it('rejects an empty name with a clear error', async () => {
    const t = convexTest(schema, modules);
    await expect(t.mutation(api.workspace.rename, { name: '   ' })).rejects.toThrow(
      'Workspace name cannot be empty.'
    );
  });

  it('rejects a name that is too long', async () => {
    const t = convexTest(schema, modules);
    await expect(t.mutation(api.workspace.rename, { name: 'x'.repeat(61) })).rejects.toThrow(
      'at most 60 characters'
    );
  });
});
