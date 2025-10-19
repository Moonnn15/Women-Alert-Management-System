import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  alerts: defineTable({
    name: v.string(),
    phone: v.string(),
    location: v.string(),
    message: v.optional(v.string()),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
    status: v.string(), // "pending", "acknowledged", "resolved"
  }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
