import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { jobScheduler } from "./services/scheduler";
import { jobScraper } from "./services/jobScraper";
import { autoApplyService } from "./services/autoApply";
import { 
  insertUserProfileSchema, 
  insertCampaignSchema, 
  insertApplicationSchema,
  type Job,
  type Application,
  type Campaign
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/profile", async (req, res) => {
    try {
      const profile = await storage.getUserProfile();
      if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
      }
      res.json(profile);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/profile", async (req, res) => {
    try {
      const data = insertUserProfileSchema.parse(req.body);
      const profile = await storage.createOrUpdateUserProfile(data);
      res.json(profile);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/jobs", async (req, res) => {
    try {
      const { status, platform, minScore } = req.query;
      let jobs = await storage.getJobs();

      if (platform) {
        jobs = jobs.filter((j: Job) => j.platform.toLowerCase() === String(platform).toLowerCase());
      }

      if (minScore) {
        const score = parseInt(String(minScore));
        jobs = jobs.filter((j: Job) => (j.matchScore || 0) >= score);
      }

      res.json(jobs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getJob(req.params.id);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(job);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/applications", async (req, res) => {
    try {
      const { status, campaignId } = req.query;
      let applications = await storage.getApplications();

      if (status) {
        applications = applications.filter((a: Application) => a.status === status);
      }

      if (campaignId) {
        applications = applications.filter((a: Application) => a.campaignId === campaignId);
      }

      res.json(applications);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/applications/:id", async (req, res) => {
    try {
      const application = await storage.getApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      res.json(application);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/applications", async (req, res) => {
    try {
      const data = insertApplicationSchema.parse(req.body);
      const application = await storage.createApplication(data);
      res.status(201).json(application);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/campaigns", async (req, res) => {
    try {
      const campaigns = await storage.getCampaigns();
      res.json(campaigns);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/campaigns/:id", async (req, res) => {
    try {
      const campaign = await storage.getCampaign(req.params.id);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }
      res.json(campaign);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/campaigns", async (req, res) => {
    try {
      const data = insertCampaignSchema.parse(req.body);
      const campaign = await storage.createCampaign(data);
      res.status(201).json(campaign);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/campaigns/:id", async (req, res) => {
    try {
      const data = insertCampaignSchema.partial().parse(req.body);
      const campaign = await storage.updateCampaign(req.params.id, data);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }
      res.json(campaign);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/campaigns/:id", async (req, res) => {
    try {
      await storage.deleteCampaign(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/scraping-logs", async (req, res) => {
    try {
      const logs = await storage.getRecentScrapingLogs(50);
      res.json(logs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/scraping/trigger", async (req, res) => {
    try {
      console.log("Manual scraping triggered via API");
      jobScheduler.runManualScraping().catch(err => {
        console.error("Manual scraping error:", err);
      });
      res.json({ message: "Scraping started", status: "running" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/applications/trigger", async (req, res) => {
    try {
      console.log("Manual auto-apply triggered via API");
      const result = await autoApplyService.processApplicationQueue();
      res.json({ 
        message: "Auto-apply completed", 
        applied: result.applied,
        failed: result.failed
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const jobs = await storage.getJobs();
      const applications = await storage.getApplications();
      const campaigns = await storage.getCampaigns();

      const stats = {
        totalJobs: jobs.length,
        totalApplications: applications.length,
        appliedToday: await storage.getTodayApplicationsCount(),
        activeCampaigns: campaigns.filter((c: Campaign) => c.isActive).length,
        successRate: applications.length > 0 
          ? Math.round((applications.filter((a: Application) => a.status === 'applied').length / applications.length) * 100)
          : 0,
        platformBreakdown: {
          indeed: jobs.filter((j: Job) => j.platform === 'Indeed').length,
          linkedin: jobs.filter((j: Job) => j.platform === 'LinkedIn').length,
          greenhouse: jobs.filter((j: Job) => j.platform === 'Greenhouse').length,
        },
      };

      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
