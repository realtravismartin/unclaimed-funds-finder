import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";
import { notifyOwner } from "./_core/notification";
import stateUrls from "../shared/state_unclaimed_property_urls.json";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  states: router({
    getAll: publicProcedure.query(() => {
      return Object.entries(stateUrls).map(([code, url]) => ({
        code,
        url,
        name: getStateName(code)
      }));
    }),
    getByCode: publicProcedure
      .input(z.object({ code: z.string() }))
      .query(({ input }) => {
        const url = stateUrls[input.code as keyof typeof stateUrls];
        if (!url) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'State not found' });
        }
        return {
          code: input.code,
          url,
          name: getStateName(input.code)
        };
      }),
  }),

  blog: router({
    getPublished: publicProcedure.query(async () => {
      return db.getPublishedBlogPosts();
    }),
    getAll: adminProcedure.query(async () => {
      return db.getAllBlogPosts();
    }),
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const post = await db.getBlogPostBySlug(input.slug);
        if (!post) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Blog post not found' });
        }
        return post;
      }),
    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        slug: z.string().min(1),
        content: z.string().min(1),
        excerpt: z.string().optional(),
        coverImage: z.string().optional(),
        published: z.boolean().default(false),
      }))
      .mutation(async ({ input, ctx }) => {
        const publishedAt = input.published ? new Date() : null;
        await db.createBlogPost({
          ...input,
          authorId: ctx.user.id,
          publishedAt,
        });
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        slug: z.string().min(1).optional(),
        content: z.string().min(1).optional(),
        excerpt: z.string().optional(),
        coverImage: z.string().optional(),
        published: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        const updateData: any = { ...updates };
        
        if (updates.published !== undefined) {
          const currentPost = await db.getBlogPostById(id);
          if (updates.published && !currentPost?.published) {
            updateData.publishedAt = new Date();
          }
        }
        
        await db.updateBlogPost(id, updateData);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteBlogPost(input.id);
        return { success: true };
      }),
  }),

  notifications: router({
    getActive: publicProcedure.query(async () => {
      const allNotifications = await db.getActiveNotifications();
      const now = new Date();
      
      // Filter by date range
      return allNotifications.filter(notification => {
        if (notification.startDate && new Date(notification.startDate) > now) return false;
        if (notification.endDate && new Date(notification.endDate) < now) return false;
        return true;
      });
    }),
    getAll: adminProcedure.query(async () => {
      return db.getAllNotifications();
    }),
    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        message: z.string().min(1),
        type: z.enum(["info", "warning", "success", "error"]).default("info"),
        link: z.string().optional(),
        linkText: z.string().optional(),
        active: z.boolean().default(true),
        dismissible: z.boolean().default(true),
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.createNotification(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        message: z.string().min(1).optional(),
        type: z.enum(["info", "warning", "success", "error"]).optional(),
        link: z.string().optional(),
        linkText: z.string().optional(),
        active: z.boolean().optional(),
        dismissible: z.boolean().optional(),
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updateNotification(id, updates);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteNotification(input.id);
        return { success: true };
      }),
  }),

  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        subject: z.string().optional(),
        message: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        await db.createContactSubmission(input);
        
        // Notify owner about new contact submission
        await notifyOwner({
          title: "New Contact Form Submission",
          content: `From: ${input.name} (${input.email})\nSubject: ${input.subject || 'No subject'}\n\n${input.message}`
        });
        
        return { success: true };
      }),
    getAll: adminProcedure.query(async () => {
      return db.getAllContactSubmissions();
    }),
    updateStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["new", "read", "responded"]),
      }))
      .mutation(async ({ input }) => {
        await db.updateContactSubmissionStatus(input.id, input.status);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;

// Helper function to get state names
function getStateName(code: string): string {
  const stateNames: Record<string, string> = {
    "AK": "Alaska", "AL": "Alabama", "AR": "Arkansas", "AZ": "Arizona",
    "CA": "California", "CO": "Colorado", "CT": "Connecticut",
    "DC": "District of Columbia", "DE": "Delaware", "FL": "Florida",
    "GA": "Georgia", "HI": "Hawaii", "IA": "Iowa", "ID": "Idaho",
    "IL": "Illinois", "IN": "Indiana", "KS": "Kansas", "KY": "Kentucky",
    "LA": "Louisiana", "MA": "Massachusetts", "MD": "Maryland", "ME": "Maine",
    "MI": "Michigan", "MN": "Minnesota", "MO": "Missouri", "MS": "Mississippi",
    "MT": "Montana", "NC": "North Carolina", "ND": "North Dakota", "NE": "Nebraska",
    "NH": "New Hampshire", "NJ": "New Jersey", "NM": "New Mexico", "NV": "Nevada",
    "NY": "New York", "OH": "Ohio", "OK": "Oklahoma", "OR": "Oregon",
    "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina", "SD": "South Dakota",
    "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VA": "Virginia",
    "VT": "Vermont", "WA": "Washington", "WI": "Wisconsin", "WV": "West Virginia",
    "WY": "Wyoming"
  };
  return stateNames[code] || code;
}

