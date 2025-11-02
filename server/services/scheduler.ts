import cron from 'node-cron';
import { jobScraper } from './jobScraper';
import { autoApplyService } from './autoApply';
import { storage } from '../storage';

export class JobScheduler {
  private scrapingTask: cron.ScheduledTask | null = null;

  startScheduler() {
    console.log('\n🤖 JobAgent AI Scheduler Started');
    console.log('📅 Scraping every 6 hours');
    console.log('🎯 Auto-applying with AI customization\n');

    this.scrapingTask = cron.schedule('0 */6 * * *', async () => {
      console.log(`\n[${new Date().toISOString()}] Starting scheduled job scraping...`);
      await this.runScrapingAndApply();
    });

    console.log('⏰ Next run scheduled in 6 hours');
    console.log('🚀 Running initial scraping now...\n');
    
    setTimeout(() => {
      this.runScrapingAndApply();
    }, 5000);
  }

  stopScheduler() {
    if (this.scrapingTask) {
      this.scrapingTask.stop();
      this.scrapingTask = null;
      console.log('Scheduler stopped');
    }
  }

  private async runScrapingAndApply() {
    const logId = await this.createScrapingLog();

    try {
      const campaigns = await storage.getActiveCampaigns();
      
      if (campaigns.length === 0) {
        console.log('⚠️  No active campaigns found - skipping scraping');
        await this.updateScrapingLog(logId, 'completed', 0, 0, 'No active campaigns');
        return;
      }

      const allKeywords = Array.from(new Set(
        campaigns.flatMap(c => c.keywords || [])
      ));

      if (allKeywords.length === 0) {
        allKeywords.push(
          'DevOps Engineer',
          'Cloud Engineer',
          'AWS DevOps Engineer',
          'Platform Engineer',
          'Site Reliability Engineer'
        );
      }

      console.log(`🔍 Scraping for keywords: ${allKeywords.join(', ')}\n`);

      const results = await jobScraper.scrapeAllPlatforms({
        keywords: allKeywords,
        location: 'Remote',
        maxPages: 2,
      });

      let totalFound = 0;
      let totalAdded = 0;

      for (const result of results) {
        console.log(`\n📊 ${result.platform}: Found ${result.jobs.length} jobs`);
        const { added, skipped } = await jobScraper.saveJobs(result.jobs);
        console.log(`   ✓ Added ${added} new jobs, skipped ${skipped} duplicates`);
        
        totalFound += result.jobs.length;
        totalAdded += added;
      }

      await this.updateScrapingLog(logId, 'completed', totalFound, totalAdded);

      console.log(`\n📈 Scraping Summary:`);
      console.log(`   Total jobs found: ${totalFound}`);
      console.log(`   New jobs added: ${totalAdded}`);

      console.log(`\n🤖 Starting auto-application process...\n`);
      const applyResults = await autoApplyService.processApplicationQueue();
      
      console.log(`\n✅ Cycle complete:`);
      console.log(`   Jobs scraped: ${totalAdded}`);
      console.log(`   Applications sent: ${applyResults.applied}`);
      console.log(`   Failed attempts: ${applyResults.failed}`);

    } catch (error: any) {
      console.error('\n❌ Error during scraping/apply cycle:', error.message);
      await this.updateScrapingLog(logId, 'failed', 0, 0, error.message);
    }

    console.log(`\n⏰ Next run in 6 hours at ${this.getNextRunTime()}\n`);
  }

  private async createScrapingLog(): Promise<string> {
    const log = await storage.createScrapingLog({
      platform: 'All',
      keywords: [
        'DevOps Engineer',
        'Cloud Engineer',
        'AWS DevOps Engineer',
        'Platform Engineer',
        'Site Reliability Engineer'
      ],
      jobsFound: 0,
      jobsAdded: 0,
      status: 'running',
      errorMessage: undefined,
      startedAt: new Date(),
      completedAt: null,
    });
    return log.id;
  }

  private async updateScrapingLog(
    id: string,
    status: string,
    found: number,
    added: number,
    errorMessage?: string
  ) {
    await storage.updateScrapingLog(id, {
      status,
      jobsFound: found,
      jobsAdded: added,
      errorMessage,
      completedAt: new Date(),
    });
  }

  private getNextRunTime(): string {
    const next = new Date();
    next.setHours(next.getHours() + 6, 0, 0, 0);
    return next.toLocaleString();
  }

  async runManualScraping() {
    console.log('🔄 Running manual scraping...\n');
    await this.runScrapingAndApply();
  }
}

export const jobScheduler = new JobScheduler();
