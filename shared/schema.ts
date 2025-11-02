import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userProfile = pgTable("user_profile", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  location: text("location"),
  resumeSummary: text("resume_summary"),
  skills: text("skills").array().default(sql`ARRAY[]::text[]`),
  coverLetterTemplate: text("cover_letter_template"),
  targetRoles: text("target_roles").array().default(sql`ARRAY[]::text[]`),
  preferredLocations: text("preferred_locations").array().default(sql`ARRAY[]::text[]`),
  minSalary: integer("min_salary"),
  maxApplicationsPerDay: integer("max_applications_per_day").default(10),
  geminiApiKey: text("gemini_api_key"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  targetRole: text("target_role").notNull(),
  keywords: text("keywords").array().default(sql`ARRAY[]::text[]`),
  locations: text("locations").array().default(sql`ARRAY[]::text[]`),
  isActive: boolean("is_active").default(true),
  platforms: text("platforms").array().default(sql`ARRAY[]::text[]`),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  externalId: text("external_id").notNull().unique(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  location: text("location").notNull(),
  salary: text("salary"),
  jobType: text("job_type"),
  description: text("description"),
  requirements: text("requirements"),
  tags: text("tags").array().default(sql`ARRAY[]::text[]`),
  platform: text("platform").notNull(),
  url: text("url").notNull(),
  matchScore: integer("match_score"),
  postedDate: timestamp("posted_date"),
  scrapedAt: timestamp("scraped_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobId: varchar("job_id").notNull().references(() => jobs.id),
  campaignId: varchar("campaign_id").references(() => campaigns.id),
  status: text("status").notNull().default("pending"),
  customResume: text("custom_resume"),
  customCoverLetter: text("custom_cover_letter"),
  applicationData: jsonb("application_data"),
  errorMessage: text("error_message"),
  appliedAt: timestamp("applied_at"),
  lastUpdated: timestamp("last_updated").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const scrapingLogs = pgTable("scraping_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  platform: text("platform").notNull(),
  keywords: text("keywords").array(),
  jobsFound: integer("jobs_found").default(0),
  jobsAdded: integer("jobs_added").default(0),
  status: text("status").notNull(),
  errorMessage: text("error_message"),
  startedAt: timestamp("started_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const insertUserProfileSchema = createInsertSchema(userProfile).omit({ id: true, createdAt: true, updatedAt: true });
export const insertCampaignSchema = createInsertSchema(campaigns).omit({ id: true, createdAt: true, updatedAt: true });
export const insertJobSchema = createInsertSchema(jobs).omit({ id: true, createdAt: true });
export const insertApplicationSchema = createInsertSchema(applications).omit({ id: true, createdAt: true });
export const insertScrapingLogSchema = createInsertSchema(scrapingLogs).omit({ id: true });

export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;
export type UserProfile = typeof userProfile.$inferSelect;
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaigns.$inferSelect;
export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;
export type InsertScrapingLog = z.infer<typeof insertScrapingLogSchema>;
export type ScrapingLog = typeof scrapingLogs.$inferSelect;
