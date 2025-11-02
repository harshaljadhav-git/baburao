import { GoogleGenerativeAI } from '@google/genai';
import type { UserProfile, Job } from '@shared/schema';

export class GeminiService {
  private genai: GoogleGenerativeAI | null = null;
  private model: any = null;

  initialize(apiKey: string) {
    if (!apiKey) {
      throw new Error('Gemini API key is required');
    }
    this.genai = new GoogleGenerativeAI(apiKey);
    this.model = this.genai.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  }

  async generateCoverLetter(profile: UserProfile, job: Job): Promise<string> {
    if (!this.model) {
      throw new Error('Gemini service not initialized');
    }

    const prompt = `You are a professional career coach helping to write a personalized cover letter.

User Profile:
- Name: ${profile.firstName} ${profile.lastName}
- Email: ${profile.email}
- Location: ${profile.location}
- Professional Summary: ${profile.resumeSummary}
- Skills: ${profile.skills?.join(', ')}

Job Details:
- Title: ${job.title}
- Company: ${job.company}
- Location: ${job.location}
- Description: ${job.description || 'Not provided'}
- Requirements: ${job.requirements || 'Not provided'}

Template (if provided): ${profile.coverLetterTemplate || 'None'}

Write a compelling, professional cover letter that:
1. Highlights relevant skills and experience from the user's profile
2. Shows enthusiasm for the specific role and company
3. Addresses key requirements from the job posting
4. Is concise (3-4 paragraphs maximum)
5. Uses professional business letter format
6. Personalizes for this specific role, not generic

Return only the cover letter text, no additional commentary.`;

    const result = await this.model.generateContent(prompt);
    const response = result.response;
    return response.text();
  }

  async customizeResumeSummary(profile: UserProfile, job: Job): Promise<string> {
    if (!this.model) {
      throw new Error('Gemini service not initialized');
    }

    const prompt = `You are a professional resume writer. Customize this professional summary for a specific job application.

Current Summary: ${profile.resumeSummary}
Skills: ${profile.skills?.join(', ')}

Target Job:
- Title: ${job.title}
- Company: ${job.company}
- Description: ${job.description || 'Not provided'}
- Requirements: ${job.requirements || 'Not provided'}

Create a customized 2-3 sentence professional summary that:
1. Highlights relevant experience for THIS specific role
2. Mentions skills that match the job requirements
3. Shows value proposition for this company
4. Maintains professional tone
5. Is concise and impactful

Return only the customized summary, no additional commentary.`;

    const result = await this.model.generateContent(prompt);
    const response = result.response;
    return response.text();
  }

  async analyzeJobMatch(profile: UserProfile, job: Job): Promise<{ score: number; strengths: string[]; gaps: string[] }> {
    if (!this.model) {
      throw new Error('Gemini service not initialized');
    }

    const prompt = `Analyze how well this candidate matches this job posting.

Candidate Profile:
- Skills: ${profile.skills?.join(', ')}
- Summary: ${profile.resumeSummary}
- Target Roles: ${profile.targetRoles?.join(', ')}

Job Details:
- Title: ${job.title}
- Company: ${job.company}
- Description: ${job.description || 'Not provided'}
- Requirements: ${job.requirements || 'Not provided'}

Provide a JSON response with:
{
  "score": <number 0-100>,
  "strengths": [<array of matching skills/experience>],
  "gaps": [<array of missing requirements>]
}

Return only valid JSON, no markdown formatting or additional text.`;

    const result = await this.model.generateContent(prompt);
    const response = result.response;
    const text = response.text().replace(/```json\n?|\n?```/g, '').trim();
    
    try {
      return JSON.parse(text);
    } catch (error) {
      console.error('Error parsing Gemini response:', error);
      return { score: 0, strengths: [], gaps: ['Error analyzing match'] };
    }
  }

  async generateApplicationAnswers(questions: string[], profile: UserProfile, job: Job): Promise<Record<string, string>> {
    if (!this.model) {
      throw new Error('Gemini service not initialized');
    }

    const prompt = `You are helping fill out a job application form. Answer these questions professionally based on the candidate's profile.

Candidate Profile:
- Name: ${profile.firstName} ${profile.lastName}
- Skills: ${profile.skills?.join(', ')}
- Summary: ${profile.resumeSummary}
- Location: ${profile.location}
- Email: ${profile.email}
- Phone: ${profile.phone}

Job:
- Title: ${job.title}
- Company: ${job.company}

Questions:
${questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}

Provide answers in JSON format:
{
  "0": "answer to first question",
  "1": "answer to second question",
  ...
}

Keep answers concise, professional, and truthful based on the profile. Return only valid JSON.`;

    const result = await this.model.generateContent(prompt);
    const response = result.response;
    const text = response.text().replace(/```json\n?|\n?```/g, '').trim();
    
    try {
      return JSON.parse(text);
    } catch (error) {
      console.error('Error parsing Gemini response:', error);
      return {};
    }
  }
}

export const geminiService = new GeminiService();
