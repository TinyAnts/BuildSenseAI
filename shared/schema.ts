import { pgTable, text, serial, integer, boolean, timestamp, jsonb, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  subscriptionTier: text("subscription_tier").notNull().default("free"), // free, pro, enterprise
  validationsUsed: integer("validations_used").default(0),
  validationsLimit: integer("validations_limit").default(0), // 0 for free (view only), 3 for pro, 15 for enterprise
  subscriptionStartDate: timestamp("subscription_start_date"),
  subscriptionEndDate: timestamp("subscription_end_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const ideas = pgTable("ideas", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  marketSize: integer("market_size"),
  competitionLevel: integer("competition_level"),
  implementationDifficulty: integer("implementation_difficulty"),
  potentialRevenue: integer("potential_revenue"),
  trendingScore: integer("trending_score"),
  tags: text("tags").array(),
  analysisData: jsonb("analysis_data"),
  hookType: text("hook_type"),
  hookValue: integer("hook_value"),
  isIdeaOfTheDay: boolean("is_idea_of_the_day").default(false),
  ideaOfTheDayDate: timestamp("idea_of_the_day_date"),
  aiGenerated: boolean("ai_generated").default(false),
  sourcesCitations: jsonb("sources_citations"),
  marketAnalysis: jsonb("market_analysis"),
  pricingStrategy: jsonb("pricing_strategy"),
  competitorAnalysis: jsonb("competitor_analysis"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const marketData = pgTable("market_data", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  timeframe: text("timeframe").notNull(),
  metrics: jsonb("metrics").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userValidations = pgTable("user_validations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  originalText: text("original_text").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  marketSize: integer("market_size"),
  competitionLevel: integer("competition_level"),
  implementationDifficulty: integer("implementation_difficulty"),
  potentialRevenue: integer("potential_revenue"),
  trendingScore: integer("trending_score"),
  overallScore: real("overall_score"),
  tags: text("tags").array(),
  analysisData: jsonb("analysis_data"),
  hookType: text("hook_type"),
  hookValue: integer("hook_value"),
  strengths: text("strengths").array(),
  concerns: text("concerns").array(),
  recommendations: text("recommendations").array(),
  sourcesCitations: jsonb("sources_citations"),
  marketAnalysis: jsonb("market_analysis"),
  pricingStrategy: jsonb("pricing_strategy"),
  competitorAnalysis: jsonb("competitor_analysis"),
  validationStatus: text("validation_status").default("completed"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  content: text("content").notNull(),
  excerpt: text("excerpt").notNull(),
  metaDescription: text("meta_description").notNull(),
  tags: text("tags").array(),
  category: text("category").notNull(),
  aiGenerated: boolean("ai_generated").default(true),
  published: boolean("published").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const emailSubscribers = pgTable("email_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  subscribed: boolean("subscribed").default(true),
  source: text("source").notNull().default("website"), // website, newsletter, etc.
  subscribedAt: timestamp("subscribed_at").defaultNow(),
  unsubscribedAt: timestamp("unsubscribed_at"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
  subscriptionTier: true,
  validationsUsed: true,
  validationsLimit: true,
  subscriptionStartDate: true,
  subscriptionEndDate: true,
});

export const insertIdeaSchema = createInsertSchema(ideas).pick({
  title: true,
  description: true,
  category: true,
  marketSize: true,
  competitionLevel: true,
  implementationDifficulty: true,
  potentialRevenue: true,
  trendingScore: true,
  tags: true,
  analysisData: true,
  hookType: true,
  hookValue: true,
  isIdeaOfTheDay: true,
  ideaOfTheDayDate: true,
  aiGenerated: true,
  sourcesCitations: true,
  marketAnalysis: true,
  pricingStrategy: true,
  competitorAnalysis: true,
});

export const insertMarketDataSchema = createInsertSchema(marketData).pick({
  category: true,
  timeframe: true,
  metrics: true,
});

export const insertUserValidationSchema = createInsertSchema(userValidations).pick({
  userId: true,
  originalText: true,
  title: true,
  description: true,
  category: true,
  marketSize: true,
  competitionLevel: true,
  implementationDifficulty: true,
  potentialRevenue: true,
  trendingScore: true,
  overallScore: true,
  tags: true,
  analysisData: true,
  hookType: true,
  hookValue: true,
  strengths: true,
  concerns: true,
  recommendations: true,
  sourcesCitations: true,
  marketAnalysis: true,
  pricingStrategy: true,
  competitorAnalysis: true,
  validationStatus: true,
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).pick({
  title: true,
  slug: true,
  content: true,
  excerpt: true,
  metaDescription: true,
  tags: true,
  category: true,
  aiGenerated: true,
  published: true,
});

export const insertEmailSubscriberSchema = createInsertSchema(emailSubscribers).pick({
  email: true,
  subscribed: true,
  source: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertIdea = z.infer<typeof insertIdeaSchema>;
export type Idea = typeof ideas.$inferSelect;
export type InsertMarketData = z.infer<typeof insertMarketDataSchema>;
export type MarketData = typeof marketData.$inferSelect;
export type InsertUserValidation = z.infer<typeof insertUserValidationSchema>;
export type UserValidation = typeof userValidations.$inferSelect;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertEmailSubscriber = z.infer<typeof insertEmailSubscriberSchema>;
export type EmailSubscriber = typeof emailSubscribers.$inferSelect;
