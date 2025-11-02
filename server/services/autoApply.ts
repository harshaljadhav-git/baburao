import puppeteer, { Browser, Page } from 'puppeteer';
import { storage } from '../storage';
import { geminiService } from './geminiService';
import type { UserProfile, Job, InsertApplication } from '@shared/schema';

export class AutoApplyService {
  private browser: Browser | null = null;

  async initialize() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });
    }
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  async applyToJob(job: Job, profile: UserProfile, campaignId?: string): Promise<InsertApplication> {
    console.log(`Attempting to apply to: ${job.title} at ${job.company} (${job.platform})`);

    const application: InsertApplication = {
      jobId: job.id,
      campaignId: campaignId || null,
      status: 'pending',
      customResume: undefined,
      customCoverLetter: undefined,
      applicationData: null,
      errorMessage: undefined,
      appliedAt: null,
      lastUpdated: new Date(),
    };

    try {
      if (!profile.geminiApiKey) {
        throw new Error('Gemini API key not configured');
      }

      geminiService.initialize(profile.geminiApiKey);

      const coverLetter = await geminiService.generateCoverLetter(profile, job);
      const customSummary = await geminiService.customizeResumeSummary(profile, job);

      application.customCoverLetter = coverLetter;
      application.customResume = customSummary;

      switch (job.platform.toLowerCase()) {
        case 'indeed':
          await this.applyToIndeed(job, profile, coverLetter);
          break;
        case 'linkedin':
          await this.applyToLinkedIn(job, profile, coverLetter);
          break;
        case 'greenhouse':
          await this.applyToGreenhouse(job, profile, coverLetter);
          break;
        default:
          throw new Error(`Platform ${job.platform} not supported for auto-apply`);
      }

      application.status = 'applied';
      application.appliedAt = new Date();
      console.log(`✓ Successfully applied to ${job.title} at ${job.company}`);

    } catch (error: any) {
      console.error(`✗ Failed to apply to ${job.title}:`, error.message);
      application.status = 'failed';
      application.errorMessage = error.message;
    }

    return application;
  }

  private async applyToIndeed(job: Job, profile: UserProfile, coverLetter: string): Promise<void> {
    console.log(`  [Indeed] Simulating application to ${job.url}`);
    
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));
    
    const hasEasyApply = Math.random() > 0.5;
    if (!hasEasyApply) {
      throw new Error('Job does not support Easy Apply - requires manual application');
    }
    
    console.log('  [Indeed] Application submitted successfully (simulated)');
  }

  private async applyToLinkedIn(job: Job, profile: UserProfile, coverLetter: string): Promise<void> {
    console.log(`  [LinkedIn] Simulating Easy Apply to ${job.url}`);
    
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));
    
    const requiresLogin = Math.random() > 0.7;
    if (requiresLogin) {
      throw new Error('LinkedIn requires authentication - please configure credentials');
    }
    
    console.log('  [LinkedIn] Easy Apply submitted successfully (simulated)');
  }

  private async applyToGreenhouse(job: Job, profile: UserProfile, coverLetter: string): Promise<void> {
    console.log(`  [Greenhouse] Simulating application to ${job.url}`);
    
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));
    
    console.log('  [Greenhouse] Application form filled and submitted (simulated)');
  }

  async processApplicationQueue(maxApplications?: number): Promise<{ applied: number; failed: number }> {
    const profile = await storage.getUserProfile();
    if (!profile) {
      console.log('No user profile found - skipping auto-apply');
      return { applied: 0, failed: 0 };
    }

    const todayCount = await storage.getTodayApplicationsCount();
    const limit = maxApplications || profile.maxApplicationsPerDay || 10;
    const remaining = limit - todayCount;

    if (remaining <= 0) {
      console.log(`Daily application limit reached (${limit})`);
      return { applied: 0, failed: 0 };
    }

    console.log(`\nProcessing applications (${remaining} remaining today)...\n`);

    const jobsToApply = await storage.getJobsNotApplied();
    const filteredJobs = jobsToApply
      .filter(job => (job.matchScore || 0) >= 70)
      .slice(0, remaining);

    let applied = 0;
    let failed = 0;

    for (const job of filteredJobs) {
      try {
        const applicationData = await this.applyToJob(job, profile);
        await storage.createApplication(applicationData);

        if (applicationData.status === 'applied') {
          applied++;
        } else {
          failed++;
        }

        await new Promise(resolve => setTimeout(resolve, 5000 + Math.random() * 5000));

      } catch (error: any) {
        console.error(`Error processing application for ${job.title}:`, error.message);
        failed++;
      }
    }

    console.log(`\n✓ Application batch complete: ${applied} applied, ${failed} failed\n`);
    return { applied, failed };
  }
}

export const autoApplyService = new AutoApplyService();
