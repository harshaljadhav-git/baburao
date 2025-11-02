import * as cheerio from 'cheerio';
import axios from 'axios';
import puppeteer, { Browser, Page } from 'puppeteer';
import { storage } from '../storage';
import type { InsertJob } from '@shared/schema';

export interface ScraperConfig {
  keywords: string[];
  location?: string;
  maxPages?: number;
}

export class JobScraper {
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

  private calculateMatchScore(job: { title: string; description?: string; requirements?: string }, targetKeywords: string[]): number {
    const text = `${job.title} ${job.description || ''} ${job.requirements || ''}`.toLowerCase();
    const matches = targetKeywords.filter(keyword => text.includes(keyword.toLowerCase()));
    return Math.min(100, Math.round((matches.length / targetKeywords.length) * 100));
  }

  async scrapeIndeed(config: ScraperConfig): Promise<InsertJob[]> {
    const jobs: InsertJob[] = [];
    const query = config.keywords.join(' OR ');
    const location = config.location || 'Remote';
    
    try {
      const url = `https://www.indeed.com/jobs?q=${encodeURIComponent(query)}&l=${encodeURIComponent(location)}`;
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });

      const $ = cheerio.load(response.data);
      
      $('.job_seen_beacon').each((i, element) => {
        if (i >= 20) return false;

        const title = $(element).find('.jobTitle').text().trim();
        const company = $(element).find('[data-testid="company-name"]').text().trim();
        const location = $(element).find('[data-testid="text-location"]').text().trim();
        const salary = $(element).find('.salary-snippet').text().trim();
        const jobLink = $(element).find('.jcs-JobTitle').attr('href');
        const description = $(element).find('.job-snippet').text().trim();

        if (title && company) {
          const externalId = `indeed-${jobLink?.split('?')[0].split('/').pop() || Date.now()}`;
          const matchScore = this.calculateMatchScore({ title, description }, config.keywords);

          jobs.push({
            externalId,
            title,
            company,
            location: location || 'Not specified',
            salary: salary || undefined,
            jobType: 'Full-time',
            description,
            requirements: undefined,
            tags: config.keywords.filter(k => title.toLowerCase().includes(k.toLowerCase())),
            platform: 'Indeed',
            url: jobLink ? `https://www.indeed.com${jobLink}` : '',
            matchScore,
            postedDate: new Date(),
            scrapedAt: new Date(),
          });
        }
      });
    } catch (error) {
      console.error('Error scraping Indeed:', error);
    }

    return jobs;
  }

  async scrapeLinkedIn(config: ScraperConfig): Promise<InsertJob[]> {
    const jobs: InsertJob[] = [];
    
    try {
      await this.initialize();
      if (!this.browser) return jobs;

      const page = await this.browser.newPage();
      const query = config.keywords.join(' ');
      const url = `https://www.linkedin.com/jobs/search?keywords=${encodeURIComponent(query)}&location=${encodeURIComponent(config.location || 'Remote')}&f_TPR=r86400`;
      
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      await page.waitForSelector('.jobs-search__results-list', { timeout: 10000 }).catch(() => {});

      const jobElements = await page.$$('.base-card');

      for (let i = 0; i < Math.min(jobElements.length, 15); i++) {
        try {
          const element = jobElements[i];
          
          const title = await element.$eval('.base-search-card__title', el => el.textContent?.trim() || '').catch(() => '');
          const company = await element.$eval('.base-search-card__subtitle', el => el.textContent?.trim() || '').catch(() => '');
          const location = await element.$eval('.job-search-card__location', el => el.textContent?.trim() || '').catch(() => '');
          const jobLink = await element.$eval('a', el => el.getAttribute('href') || '').catch(() => '');

          if (title && company) {
            const externalId = `linkedin-${jobLink.split('?')[0].split('/').pop() || Date.now()}-${i}`;
            const matchScore = this.calculateMatchScore({ title }, config.keywords);

            jobs.push({
              externalId,
              title,
              company,
              location: location || 'Not specified',
              salary: undefined,
              jobType: 'Full-time',
              description: undefined,
              requirements: undefined,
              tags: config.keywords.filter(k => title.toLowerCase().includes(k.toLowerCase())),
              platform: 'LinkedIn',
              url: jobLink,
              matchScore,
              postedDate: new Date(),
              scrapedAt: new Date(),
            });
          }
        } catch (error) {
          console.error('Error parsing LinkedIn job:', error);
        }
      }

      await page.close();
    } catch (error) {
      console.error('Error scraping LinkedIn:', error);
    }

    return jobs;
  }

  async scrapeGreenhouseJobs(config: ScraperConfig): Promise<InsertJob[]> {
    const jobs: InsertJob[] = [];
    
    try {
      const query = config.keywords.join(' ');
      const url = `https://boards-api.greenhouse.io/v1/boards/search?query=${encodeURIComponent(query)}`;
      
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });

      const listings = response.data.jobs || [];

      for (const job of listings.slice(0, 15)) {
        const externalId = `greenhouse-${job.id}`;
        const matchScore = this.calculateMatchScore({ title: job.title, description: job.content }, config.keywords);

        jobs.push({
          externalId,
          title: job.title,
          company: job.company_name || 'Unknown',
          location: job.location?.name || 'Not specified',
          salary: undefined,
          jobType: 'Full-time',
          description: job.content,
          requirements: undefined,
          tags: config.keywords.filter(k => job.title.toLowerCase().includes(k.toLowerCase())),
          platform: 'Greenhouse',
          url: job.absolute_url,
          matchScore,
          postedDate: new Date(job.updated_at),
          scrapedAt: new Date(),
        });
      }
    } catch (error) {
      console.error('Error scraping Greenhouse:', error);
    }

    return jobs;
  }

  async scrapeWorkday(config: ScraperConfig): Promise<InsertJob[]> {
    const jobs: InsertJob[] = [];
    
    try {
      await this.initialize();
      if (!this.browser) return jobs;

      const page = await this.browser.newPage();
      
      const companies = ['amazon', 'google', 'microsoft', 'apple', 'meta'];
      const query = config.keywords[0] || 'DevOps Engineer';
      
      for (const company of companies.slice(0, 2)) {
        try {
          const url = `https://${company}.wd5.myworkdayjobs.com/en-US/${company}/jobs`;
          
          await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
          await page.waitForTimeout(3000);

          const searchBox = await page.$('input[data-automation-id="searchBox"]');
          if (searchBox) {
            await searchBox.type(query);
            await page.keyboard.press('Enter');
            await page.waitForTimeout(3000);
          }

          const jobCards = await page.$$('li[data-automation-id="compositeListItem"]');
          
          for (let i = 0; i < Math.min(jobCards.length, 5); i++) {
            try {
              const card = jobCards[i];
              
              const title = await card.$eval('a', el => el.textContent?.trim() || '').catch(() => '');
              const location = await card.$eval('[data-automation-id*="location"]', el => el.textContent?.trim() || '').catch(() => '');
              const jobLink = await card.$eval('a', el => el.getAttribute('href') || '').catch(() => '');

              if (title) {
                const externalId = `workday-${company}-${Date.now()}-${i}`;
                const matchScore = this.calculateMatchScore({ title }, config.keywords);

                jobs.push({
                  externalId,
                  title,
                  company: company.charAt(0).toUpperCase() + company.slice(1),
                  location: location || 'Not specified',
                  salary: undefined,
                  jobType: 'Full-time',
                  description: undefined,
                  requirements: undefined,
                  tags: config.keywords.filter(k => title.toLowerCase().includes(k.toLowerCase())),
                  platform: 'Workday',
                  url: jobLink ? `https://${company}.wd5.myworkdayjobs.com${jobLink}` : '',
                  matchScore,
                  postedDate: new Date(),
                  scrapedAt: new Date(),
                });
              }
            } catch (error) {
              console.error(`Error parsing Workday job from ${company}:`, error);
            }
          }
        } catch (error) {
          console.error(`Error scraping Workday for ${company}:`, error);
        }
      }

      await page.close();
    } catch (error) {
      console.error('Error scraping Workday:', error);
    }

    return jobs;
  }

  async scrapeAllPlatforms(config: ScraperConfig): Promise<{ platform: string; jobs: InsertJob[] }[]> {
    const results = await Promise.allSettled([
      this.scrapeIndeed(config),
      this.scrapeLinkedIn(config),
      this.scrapeGreenhouseJobs(config),
      this.scrapeWorkday(config),
    ]);

    const scraped = [
      { platform: 'Indeed', jobs: results[0].status === 'fulfilled' ? results[0].value : [] },
      { platform: 'LinkedIn', jobs: results[1].status === 'fulfilled' ? results[1].value : [] },
      { platform: 'Greenhouse', jobs: results[2].status === 'fulfilled' ? results[2].value : [] },
      { platform: 'Workday', jobs: results[3].status === 'fulfilled' ? results[3].value : [] },
    ];

    await this.close();
    return scraped;
  }

  async saveJobs(jobs: InsertJob[]): Promise<{ added: number; skipped: number }> {
    let added = 0;
    let skipped = 0;

    for (const job of jobs) {
      try {
        const existing = await storage.getJobByExternalId(job.externalId);
        if (!existing) {
          await storage.createJob(job);
          added++;
        } else {
          skipped++;
        }
      } catch (error) {
        console.error(`Error saving job ${job.externalId}:`, error);
        skipped++;
      }
    }

    return { added, skipped };
  }
}

export const jobScraper = new JobScraper();
