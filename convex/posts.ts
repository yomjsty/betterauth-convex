import { v } from "convex/values";
import { query } from "./_generated/server";
import { authComponent } from "./auth";

export const get = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            return [];
        }

        return await ctx.db
            .query("posts")
            .withIndex("userId", (q) => q.eq("userId", identity.subject))
            .order("desc")
            .collect();
    },
});

export const getPostBySlug = query({
    args: { slug: v.string() },
    handler: async (ctx, { slug }) => {
        try {
            const post = await ctx.db
                .query("posts")
                .withIndex("slug", (q) => q.eq("slug", slug))
                .unique();

            if (!post) {
                return null;
            }

            return {
                ...post,
                userInformation: await authComponent.getAnyUserById(
                    ctx,
                    post.userId
                ),
            };
        } catch (error) {
            console.error("Error in getPostBySlug:", error);
            return null;
        }
    },
});
