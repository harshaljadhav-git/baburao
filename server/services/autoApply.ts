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
        case 'workday':
          await this.applyToWorkday(job, profile, coverLetter);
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
    await this.initialize();
    if (!this.browser) throw new Error('Browser not initialized');

    const page = await this.browser.newPage();
    
    try {
      console.log(`  [Indeed] Navigating to ${job.url}`);
      await page.goto(job.url, { waitUntil: 'networkidle2', timeout: 30000 });

      await this.detectCaptcha(page, 'Indeed');

      let easyApplyButton = await page.$('button[aria-label*="Apply"]');
      if (!easyApplyButton) {
        easyApplyButton = await page.$('.indeedApplyButton, button.ia-apply-button');
      }
      if (!easyApplyButton) {
        const buttons = await page.$$('button');
        for (const btn of buttons) {
          const text = await page.evaluate(el => el.textContent, btn);
          if (text && (text.includes('Apply now') || text.includes('Apply'))) {
            easyApplyButton = btn;
            break;
          }
        }
      }
      
      if (!easyApplyButton) {
        throw new Error('No Easy Apply button found - may require external application');
      }

      console.log('  [Indeed] Clicking Apply button...');
      await easyApplyButton.click();
      await page.waitForTimeout(2000);

      await this.fillIndeedApplication(page, profile, coverLetter);

      let submitButton = await page.$('button[type="submit"]');
      if (!submitButton) {
        submitButton = await page.$('button.ia-submit-button');
      }
      if (!submitButton) {
        const buttons = await page.$$('button');
        for (const btn of buttons) {
          const text = await page.evaluate(el => el.textContent, btn);
          if (text && (text.includes('Submit') || text.includes('Continue'))) {
            submitButton = btn;
            break;
          }
        }
      }
      
      if (submitButton) {
        console.log('  [Indeed] Submitting application...');
        await submitButton.click();
        await page.waitForTimeout(3000);
        
        const confirmationText = await page.content();
        if (confirmationText.includes('Application sent') || confirmationText.includes('successfully')) {
          console.log('  [Indeed] Application submitted successfully');
        } else {
          console.log('  [Indeed] Submit clicked - verifying...');
        }
      } else {
        throw new Error('Submit button not found');
      }
      
    } catch (error: any) {
      console.error(`  [Indeed] Error: ${error.message}`);
      throw error;
    } finally {
      await page.close();
    }
  }

  private async fillIndeedApplication(page: Page, profile: UserProfile, coverLetter: string): Promise<void> {
    const nameInput = await page.$('input[name*="name"], input[id*="name"]');
    if (nameInput) await nameInput.type(`${profile.firstName} ${profile.lastName}`);

    const emailInput = await page.$('input[name*="email"], input[id*="email"], input[type="email"]');
    if (emailInput) await emailInput.type(profile.email);

    const phoneInput = await page.$('input[name*="phone"], input[id*="phone"], input[type="tel"]');
    if (phoneInput && profile.phone) await phoneInput.type(profile.phone);

    const coverLetterTextarea = await page.$('textarea[name*="cover"], textarea[id*="cover"]');
    if (coverLetterTextarea) await coverLetterTextarea.type(coverLetter);

    await page.waitForTimeout(1000);
  }

  private async applyToLinkedIn(job: Job, profile: UserProfile, coverLetter: string): Promise<void> {
    await this.initialize();
    if (!this.browser) throw new Error('Browser not initialized');

    const page = await this.browser.newPage();
    
    try {
      console.log(`  [LinkedIn] Navigating to ${job.url}`);
      await page.goto(job.url, { waitUntil: 'networkidle2', timeout: 30000 });

      await this.detectCaptcha(page, 'LinkedIn');

      let easyApplyButton = await page.$('button.jobs-apply-button');
      if (!easyApplyButton) {
        easyApplyButton = await page.$('button[aria-label*="Easy Apply"]');
      }
      if (!easyApplyButton) {
        const buttons = await page.$$('button');
        for (const btn of buttons) {
          const text = await page.evaluate(el => el.textContent, btn);
          if (text && text.includes('Easy Apply')) {
            easyApplyButton = btn;
            break;
          }
        }
      }
      
      if (!easyApplyButton) {
        throw new Error('No Easy Apply button found - may require full application');
      }

      console.log('  [LinkedIn] Clicking Easy Apply...');
      await easyApplyButton.click();
      await page.waitForTimeout(2000);

      let currentStep = 0;
      const maxSteps = 5;

      while (currentStep < maxSteps) {
        await this.fillLinkedInFormStep(page, profile, coverLetter);

        let nextButton = await page.$('button[aria-label="Continue to next step"]');
        if (!nextButton) {
          nextButton = await page.$('button[aria-label="Review your application"]');
        }
        if (!nextButton) {
          const buttons = await page.$$('button');
          for (const btn of buttons) {
            const text = await page.evaluate(el => el.textContent, btn);
            if (text && (text.includes('Next') || text.includes('Continue'))) {
              nextButton = btn;
              break;
            }
          }
        }

        let submitButton = await page.$('button[aria-label="Submit application"]');
        if (!submitButton) {
          const buttons = await page.$$('button');
          for (const btn of buttons) {
            const text = await page.evaluate(el => el.textContent, btn);
            if (text && text.includes('Submit application')) {
              submitButton = btn;
              break;
            }
          }
        }

        if (submitButton) {
          console.log('  [LinkedIn] Submitting application...');
          await submitButton.click();
          await page.waitForTimeout(3000);
          
          const confirmationText = await page.content();
          if (confirmationText.includes('Application sent') || confirmationText.includes('successfully submitted')) {
            console.log('  [LinkedIn] Application submitted successfully');
          }
          break;
        } else if (nextButton) {
          await nextButton.click();
          await page.waitForTimeout(1500);
          currentStep++;
        } else {
          throw new Error('Could not find Next or Submit button');
        }
      }

    } catch (error: any) {
      console.error(`  [LinkedIn] Error: ${error.message}`);
      throw error;
    } finally {
      await page.close();
    }
  }

  private async fillLinkedInFormStep(page: Page, profile: UserProfile, coverLetter: string): Promise<void> {
    const firstNameInput = await page.$('input[id*="firstName"], input[name*="firstName"]');
    if (firstNameInput) {
      const currentValue = await page.evaluate(el => (el as HTMLInputElement).value, firstNameInput);
      if (!currentValue) await firstNameInput.type(profile.firstName);
    }

    const lastNameInput = await page.$('input[id*="lastName"], input[name*="lastName"]');
    if (lastNameInput) {
      const currentValue = await page.evaluate(el => (el as HTMLInputElement).value, lastNameInput);
      if (!currentValue) await lastNameInput.type(profile.lastName);
    }

    const emailInput = await page.$('input[id*="email"], input[name*="email"], input[type="email"]');
    if (emailInput) {
      const currentValue = await page.evaluate(el => (el as HTMLInputElement).value, emailInput);
      if (!currentValue) await emailInput.type(profile.email);
    }

    const phoneInput = await page.$('input[id*="phoneNumber"], input[id*="phone"], input[name*="phone"]');
    if (phoneInput && profile.phone) {
      const currentValue = await page.evaluate(el => (el as HTMLInputElement).value, phoneInput);
      if (!currentValue) await phoneInput.type(profile.phone);
    }

    const textareas = await page.$$('textarea');
    for (const textarea of textareas) {
      const currentValue = await page.evaluate(el => (el as HTMLTextAreaElement).value, textarea);
      if (!currentValue) {
        await textarea.type(coverLetter.substring(0, 500));
        break;
      }
    }

    const radioButtons = await page.$$('input[type="radio"]');
    for (const radio of radioButtons.slice(0, 3)) {
      try {
        await radio.click();
        await page.waitForTimeout(300);
      } catch (e) {}
    }

    await page.waitForTimeout(800);
  }

  private async applyToGreenhouse(job: Job, profile: UserProfile, coverLetter: string): Promise<void> {
    await this.initialize();
    if (!this.browser) throw new Error('Browser not initialized');

    const page = await this.browser.newPage();
    
    try {
      console.log(`  [Greenhouse] Navigating to ${job.url}`);
      await page.goto(job.url, { waitUntil: 'networkidle2', timeout: 30000 });

      await this.detectCaptcha(page, 'Greenhouse');

      let applyButton = await page.$('#apply_button');
      if (!applyButton) {
        const buttons = await page.$$('button, a');
        for (const btn of buttons) {
          const text = await page.evaluate(el => el.textContent, btn);
          if (text && (text.includes('Submit Application') || text.includes('Apply for this job'))) {
            applyButton = btn;
            break;
          }
        }
      }
      
      if (applyButton) {
        await applyButton.click();
        await page.waitForTimeout(2000);
      }

      console.log('  [Greenhouse] Filling application form...');
      
      const firstNameInput = await page.$('input[name*="first_name"], input[id*="first_name"]');
      if (firstNameInput) await firstNameInput.type(profile.firstName);

      const lastNameInput = await page.$('input[name*="last_name"], input[id*="last_name"]');
      if (lastNameInput) await lastNameInput.type(profile.lastName);

      const emailInput = await page.$('input[name*="email"], input[id*="email"], input[type="email"]');
      if (emailInput) await emailInput.type(profile.email);

      const phoneInput = await page.$('input[name*="phone"], input[id*="phone"]');
      if (phoneInput && profile.phone) await phoneInput.type(profile.phone);

      const coverLetterTextarea = await page.$('textarea[name*="cover"], textarea[id*="letter"]');
      if (coverLetterTextarea) await coverLetterTextarea.type(coverLetter);

      await page.waitForTimeout(1000);

      let submitButton = await page.$('input[type="submit"]');
      if (!submitButton) {
        submitButton = await page.$('button[type="submit"]');
      }
      if (!submitButton) {
        const buttons = await page.$$('button');
        for (const btn of buttons) {
          const text = await page.evaluate(el => el.textContent, btn);
          if (text && text.includes('Submit Application')) {
            submitButton = btn;
            break;
          }
        }
      }
      
      if (submitButton) {
        console.log('  [Greenhouse] Submitting application...');
        await submitButton.click();
        await page.waitForTimeout(3000);
        
        const confirmationText = await page.content();
        if (confirmationText.includes('Thank you') || confirmationText.includes('submitted')) {
          console.log('  [Greenhouse] Application submitted successfully');
        }
      }

    } catch (error: any) {
      console.error(`  [Greenhouse] Error: ${error.message}`);
      throw error;
    } finally {
      await page.close();
    }
  }

  private async applyToWorkday(job: Job, profile: UserProfile, coverLetter: string): Promise<void> {
    await this.initialize();
    if (!this.browser) throw new Error('Browser not initialized');

    const page = await this.browser.newPage();
    
    try {
      console.log(`  [Workday] Navigating to ${job.url}`);
      await page.goto(job.url, { waitUntil: 'networkidle2', timeout: 30000 });

      await this.detectCaptcha(page, 'Workday');

      let applyButton = await page.$('a[data-automation-id="applyButton"]');
      if (!applyButton) {
        const buttons = await page.$$('a, button');
        for (const btn of buttons) {
          const text = await page.evaluate(el => el.textContent, btn);
          if (text && text.includes('Apply')) {
            applyButton = btn;
            break;
          }
        }
      }
      
      if (applyButton) {
        await applyButton.click();
        await page.waitForTimeout(3000);
      }

      console.log('  [Workday] Filling application form...');

      const firstNameInput = await page.$('input[data-automation-id*="legalNameSection_firstName"]');
      if (firstNameInput) await firstNameInput.type(profile.firstName);

      const lastNameInput = await page.$('input[data-automation-id*="legalNameSection_lastName"]');
      if (lastNameInput) await lastNameInput.type(profile.lastName);

      const emailInput = await page.$('input[data-automation-id*="email"]');
      if (emailInput) await emailInput.type(profile.email);

      const phoneInput = await page.$('input[data-automation-id*="phone"]');
      if (phoneInput && profile.phone) await phoneInput.type(profile.phone);

      await page.waitForTimeout(1500);

      const nextButton = await page.$('button[data-automation-id="bottom-navigation-next-button"]');
      if (nextButton) {
        await nextButton.click();
        await page.waitForTimeout(2000);
      }

      const submitButton = await page.$('button[data-automation-id="submitApplicationButton"]');
      if (submitButton) {
        console.log('  [Workday] Submitting application...');
        await submitButton.click();
        await page.waitForTimeout(3000);
        console.log('  [Workday] Application submitted');
      }

    } catch (error: any) {
      console.error(`  [Workday] Error: ${error.message}`);
      throw error;
    } finally {
      await page.close();
    }
  }

  private async detectCaptcha(page: Page, platform: string): Promise<void> {
    const hasCaptcha = await page.$('iframe[src*="recaptcha"], iframe[src*="hcaptcha"], #captcha, .g-recaptcha');
    if (hasCaptcha) {
      throw new Error(`${platform} requires CAPTCHA verification - cannot auto-apply`);
    }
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
