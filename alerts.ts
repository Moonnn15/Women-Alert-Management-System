import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const sendAlert = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    location: v.string(),
    message: v.optional(v.string()),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to send alerts");
    }

    const alertId = await ctx.db.insert("alerts", {
      name: args.name,
      phone: args.phone,
      location: args.location,
      message: args.message || "",
      latitude: args.latitude,
      longitude: args.longitude,
      status: "pending",
    });

    return alertId;
  },
});

export const getAllAlerts = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to view alerts");
    }

    const alerts = await ctx.db
      .query("alerts")
      .order("desc")
      .collect();

    return alerts;
  },
});

export const updateAlertStatus = mutation({
  args: {
    alertId: v.id("alerts"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to update alerts");
    }

    await ctx.db.patch(args.alertId, {
      status: args.status,
    });

    return { success: true };
  },
});
