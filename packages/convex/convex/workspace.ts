// Golden example: backend module (CONTRACTS K5.6 — one file per module).
// Public surface: `get` and `rename`. Everything else stays private (K1.3).
// Auth: there is no auth yet (Deferred → backend). When it lands, every public
// function here checks the caller first (K4.4).
import { ConvexError, v } from 'convex/values';
import { mutation, query } from './_generated/server';

const DEFAULT_NAME = 'My workspace';
const MAX_NAME_LENGTH = 60;

/** Pure function: trims and collapses spaces. Throws a clear error for invalid input (K5.1). */
function normalizeName(raw: string): string {
  const name = raw.trim().replace(/\s+/g, ' ');
  if (name.length === 0) {
    throw new ConvexError('Workspace name cannot be empty.');
  }
  if (name.length > MAX_NAME_LENGTH) {
    throw new ConvexError(`Workspace name can have at most ${MAX_NAME_LENGTH} characters.`);
  }
  return name;
}

export const get = query({
  args: {},
  returns: v.string(),
  handler: async (ctx) => {
    const row = await ctx.db.query('workspace').first();
    return row?.name ?? DEFAULT_NAME;
  },
});

export const rename = mutation({
  args: { name: v.string() },
  returns: v.string(),
  handler: async (ctx, args) => {
    const name = normalizeName(args.name);
    const row = await ctx.db.query('workspace').first();
    if (row) {
      await ctx.db.patch(row._id, { name });
    } else {
      await ctx.db.insert('workspace', { name });
    }
    return name;
  },
});
