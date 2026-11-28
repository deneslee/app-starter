import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  // Demo table for the starter: one row holds the workspace name.
  workspace: defineTable({
    name: v.string(),
  }),
});
