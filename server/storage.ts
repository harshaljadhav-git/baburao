import { db } from "./db";
import { 
  type UserProfile, 
  type InsertUserProfile,
  type Campaign,
  type InsertCampaign,
  type Job,
  type InsertJob,
  type Application,
  type InsertApplication,
  type ScrapingLog,
  type InsertScrapingLog,
  userProfile,
  campaigns,
  jobs,
  applications,
  scrapingLogs
} from "@shared/schema";
import { eq, desc, and, inArray, gte, sql } from "drizzle-orm";

export interface IStorage {
  getUserProfile(): Promise<UserProfile | undefined>;
  createOrUpdateUserProfile(profile: Partial<InsertUserProfile>): Promise<UserProfile>;
  
  getCampaigns(): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined>;
  deleteCampaign(id: string): Promise<void>;
  getActiveCampaigns(): Promise<Campaign[]>;
  
  getJobs(limit?: number, offset?: number): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  getJobByExternalId(externalId: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  getJobsNotApplied(): Promise<Job[]>;
  getRecentJobs(hours: number): Promise<Job[]>;
  
  getApplications(limit?: number, offset?: number): Promise<Application[]>;
  getApplication(id: string): Promise<Application | undefined>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplication(id: string, application: Partial<InsertApplication>): Promise<Application | undefined>;
  getApplicationsByStatus(status: string): Promise<Application[]>;
  getTodayApplicationsCount(): Promise<number>;
  
  createScrapingLog(log: InsertScrapingLog): Promise<ScrapingLog>;
  updateScrapingLog(id: string, log: Partial<InsertScrapingLog>): Promise<ScrapingLog | undefined>;
  getRecentScrapingLogs(limit: number): Promise<ScrapingLog[]>;
}

export class DatabaseStorage implements IStorage {
  async getUserProfile(): Promise<UserProfile | undefined> {
    const profiles = await db.select().from(userProfile).limit(1);
    return profiles[0];
  }

  async createOrUpdateUserProfile(profile: Partial<InsertUserProfile>): Promise<UserProfile> {
    const existing = await this.getUserProfile();
    if (existing) {
      const updated = await db.update(userProfile)
        .set({ ...profile, updatedAt: new Date() })
        .where(eq(userProfile.id, existing.id))
        .returning();
      return updated[0];
    } else {
      const created = await db.insert(userProfile)
        .values(profile as InsertUserProfile)
        .returning();
      return created[0];
    }
  }

  async getCampaigns(): Promise<Campaign[]> {
    return await db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    const result = await db.select().from(campaigns).where(eq(campaigns.id, id)).limit(1);
    return result[0];
  }

  async createCampaign(campaign: InsertCampaign): Promise<Campaign> {
    const result = await db.insert(campaigns).values(campaign).returning();
    return result[0];
  }

  async updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined> {
    const result = await db.update(campaigns)
      .set({ ...campaign, updatedAt: new Date() })
      .where(eq(campaigns.id, id))
      .returning();
    return result[0];
  }

  async deleteCampaign(id: string): Promise<void> {
    await db.delete(campaigns).where(eq(campaigns.id, id));
  }

  async getActiveCampaigns(): Promise<Campaign[]> {
    return await db.select().from(campaigns).where(eq(campaigns.isActive, true));
  }

  async getJobs(limit: number = 50, offset: number = 0): Promise<Job[]> {
    return await db.select().from(jobs)
      .orderBy(desc(jobs.scrapedAt))
      .limit(limit)
      .offset(offset);
  }

  async getJob(id: string): Promise<Job | undefined> {
    const result = await db.select().from(jobs).where(eq(jobs.id, id)).limit(1);
    return result[0];
  }

  async getJobByExternalId(externalId: string): Promise<Job | undefined> {
    const result = await db.select().from(jobs).where(eq(jobs.externalId, externalId)).limit(1);
    return result[0];
  }

  async createJob(job: InsertJob): Promise<Job> {
    const result = await db.insert(jobs).values(job).returning();
    return result[0];
  }

  async getJobsNotApplied(): Promise<Job[]> {
    const appliedJobIds = db.select({ jobId: applications.jobId }).from(applications);
    return await db.select().from(jobs)
      .where(sql`${jobs.id} NOT IN ${appliedJobIds}`)
      .orderBy(desc(jobs.matchScore));
  }

  async getRecentJobs(hours: number): Promise<Job[]> {
    const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000);
    return await db.select().from(jobs)
      .where(gte(jobs.scrapedAt, cutoff))
      .orderBy(desc(jobs.scrapedAt));
  }

  async getApplications(limit: number = 50, offset: number = 0): Promise<Application[]> {
    return await db.select().from(applications)
      .orderBy(desc(applications.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getApplication(id: string): Promise<Application | undefined> {
    const result = await db.select().from(applications).where(eq(applications.id, id)).limit(1);
    return result[0];
  }

  async createApplication(application: InsertApplication): Promise<Application> {
    const result = await db.insert(applications).values(application).returning();
    return result[0];
  }

  async updateApplication(id: string, application: Partial<InsertApplication>): Promise<Application | undefined> {
    const result = await db.update(applications)
      .set({ ...application, lastUpdated: new Date() })
      .where(eq(applications.id, id))
      .returning();
    return result[0];
  }

  async getApplicationsByStatus(status: string): Promise<Application[]> {
    return await db.select().from(applications)
      .where(eq(applications.status, status))
      .orderBy(desc(applications.createdAt));
  }

  async getTodayApplicationsCount(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const result = await db.select({ count: sql<number>`count(*)` })
      .from(applications)
      .where(gte(applications.appliedAt, today));
    
    return Number(result[0].count);
  }

  async createScrapingLog(log: InsertScrapingLog): Promise<ScrapingLog> {
    const result = await db.insert(scrapingLogs).values(log).returning();
    return result[0];
  }

  async updateScrapingLog(id: string, log: Partial<InsertScrapingLog>): Promise<ScrapingLog | undefined> {
    const result = await db.update(scrapingLogs)
      .set(log)
      .where(eq(scrapingLogs.id, id))
      .returning();
    return result[0];
  }

  async getRecentScrapingLogs(limit: number): Promise<ScrapingLog[]> {
    return await db.select().from(scrapingLogs)
      .orderBy(desc(scrapingLogs.startedAt))
      .limit(limit);
  }
}

export const storage = new DatabaseStorage();
