import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { GoogleGenAI, Type } from '@google/genai';

export interface GeneratedPitchResult {
  subject: string;
  body: string;
  auditSummary: {
    keyFindings: string[];
    primaryAngle: string;
  };
}

export interface GeneratedFollowUpResult {
  subject: string;
  body: string;
}

export interface ListingAuditContext {
  id: string;
  businessName: string;
  websiteUrl: string | null;
  normalizedDomain: string | null;
  sourceName: string | null;
  rating: number | null;
  reviewCount: number | null;
  rawPayload: unknown;
}

@Injectable()
export class OutreachAiService {
  private readonly logger = new Logger(OutreachAiService.name);
  private readonly ai: GoogleGenAI;
  private readonly model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  private readonly maxRetries = 3;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      this.logger.warn(
        'GEMINI_API_KEY is not set; outreach pitch generation will fail until configured.',
      );
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  private extractAuditSignals(rawPayload: unknown): Record<string, unknown> {
    if (!rawPayload || typeof rawPayload !== 'object') {
      return {};
    }

    const payload = rawPayload as Record<string, unknown>;
    return {
      lighthouse: payload.lighthouse ?? payload.lighthouseAudit ?? null,
      playwright: payload.playwright ?? payload.playwrightAudit ?? null,
      scores: payload.scores ?? null,
      issues: payload.issues ?? payload.findings ?? null,
    };
  }

  private isRetryableError(error: unknown): boolean {
    const message =
      error instanceof Error
        ? error.message.toLowerCase()
        : String(error).toLowerCase();
    return (
      message.includes('429') ||
      message.includes('503') ||
      message.includes('rate limit') ||
      message.includes('overloaded') ||
      message.includes('unavailable') ||
      message.includes('resource exhausted')
    );
  }

  private async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private async callGeminiWithRetry(params: {
    prompt: string;
    responseSchema: Record<string, unknown>;
    maxOutputTokens?: number;
    contextLabel: string;
  }): Promise<string> {
    const {
      prompt,
      responseSchema,
      maxOutputTokens = 350,
      contextLabel,
    } = params;

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      try {
        const response = await this.ai.models.generateContent({
          model: this.model,
          contents: prompt,
          config: {
            maxOutputTokens,
            responseMimeType: 'application/json',
            responseSchema,
          },
        });

        const text = response.text?.trim();
        if (!text) {
          throw new Error('Empty response returned from Gemini');
        }
        return text;
      } catch (error) {
        const canRetry =
          attempt < this.maxRetries && this.isRetryableError(error);
        if (!canRetry) {
          throw error;
        }

        const delayMs = 1000 * Math.pow(2, attempt); // 1s, 2s, 4s
        this.logger.warn(
          `Transient Gemini error for ${contextLabel} (attempt ${attempt + 1}/${this.maxRetries + 1}). Retrying in ${delayMs}ms...`,
        );
        await this.sleep(delayMs);
      }
    }

    throw new Error(`Exhausted retries for ${contextLabel}`);
  }

  async generatePitchForListing(params: {
    listing: ListingAuditContext;
    senderName?: string | null;
    tone?: string;
    customNote?: string;
  }): Promise<GeneratedPitchResult> {
    const { listing, senderName, tone, customNote } = params;
    const auditSignals = this.extractAuditSignals(listing.rawPayload);

    const prompt = [
      'You are an expert B2B web performance & technical SEO consultant writing a personalized cold outreach email.',
      'Analyze the business details and website audit signals below, identify 2-3 specific, concrete issues found in the audit, and write a concise, high-converting cold email.',
      '',
      'Rules:',
      '- Keep the email under 160 words, plain text with short paragraphs.',
      '- Reference specific findings from the audit signals rather than generic fluff.',
      '- End with a low-friction call to action (e.g., offering to share a quick breakdown or walkthrough).',
      '- Do not invent metrics that are not present in the data.',
      senderName
        ? `- Sign off as: ${senderName}`
        : '- Leave sign-off generic (e.g., "Best,").',
      tone
        ? `- Desired tone: ${tone}`
        : '- Tone: direct, helpful, peer-to-peer.',
      customNote
        ? `- Additional instruction to incorporate: ${customNote}`
        : '',
      '',
      'Target Business & Audit Data:',
      JSON.stringify(
        {
          businessName: listing.businessName,
          websiteUrl: listing.websiteUrl,
          domain: listing.normalizedDomain,
          rating: listing.rating,
          reviewCount: listing.reviewCount,
          auditSignals,
        },
        null,
        2,
      ),
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const text = await this.callGeminiWithRetry({
        prompt,
        contextLabel: `listing ${listing.id}`,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            body: { type: Type.STRING },
            auditSummary: {
              type: Type.OBJECT,
              properties: {
                keyFindings: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                primaryAngle: { type: Type.STRING },
              },
              required: ['keyFindings', 'primaryAngle'],
            },
          },
          required: ['subject', 'body', 'auditSummary'],
        },
      });

      const parsed = JSON.parse(text) as GeneratedPitchResult;
      if (!parsed.subject?.trim() || !parsed.body?.trim()) {
        throw new Error('Incomplete structured pitch returned from Gemini');
      }

      return {
        subject: parsed.subject.trim(),
        body: parsed.body.trim(),
        auditSummary: {
          keyFindings: Array.isArray(parsed.auditSummary?.keyFindings)
            ? parsed.auditSummary.keyFindings
            : [],
          primaryAngle: parsed.auditSummary?.primaryAngle ?? '',
        },
      };
    } catch (error) {
      this.logger.error(
        `Gemini pitch generation failed for listing ${listing.id}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      throw new InternalServerErrorException(
        `Failed to generate outreach pitch for ${listing.businessName}`,
      );
    }
  }

  async generateFollowUpForDraft(params: {
    businessName: string;
    originalSubject: string;
    originalBody: string;
    auditSummary?: unknown;
    stepNumber: number;
    senderName?: string | null;
    tone?: string;
    customNote?: string;
  }): Promise<GeneratedFollowUpResult> {
    const {
      businessName,
      originalSubject,
      originalBody,
      auditSummary,
      stepNumber,
      senderName,
      tone,
      customNote,
    } = params;

    const prompt = [
      `You are writing follow-up email #${stepNumber} to a B2B prospect who has not yet replied to an initial website audit outreach email.`,
      '',
      'Rules:',
      '- Keep it very brief (under 80 words), plain text, polite, and non-pushy.',
      '- Do NOT repeat the entire initial email; lightly bump the core angle/finding.',
      '- Keep the subject line aligned with the thread (e.g., "Re: <originalSubject>").',
      '- End with an easy yes/no or low-friction call to action.',
      senderName
        ? `- Sign off as: ${senderName}`
        : '- Leave sign-off generic (e.g., "Best,").',
      tone ? `- Desired tone: ${tone}` : '- Tone: warm, concise, peer-to-peer.',
      customNote
        ? `- Additional instruction to incorporate: ${customNote}`
        : '',
      '',
      'Original Outreach Context:',
      JSON.stringify(
        {
          businessName,
          originalSubject,
          originalBody,
          auditSummary: auditSummary ?? null,
          followUpStep: stepNumber,
        },
        null,
        2,
      ),
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const text = await this.callGeminiWithRetry({
        prompt,
        maxOutputTokens: 200,
        contextLabel: `follow-up step ${stepNumber} for ${businessName}`,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            body: { type: Type.STRING },
          },
          required: ['subject', 'body'],
        },
      });

      const parsed = JSON.parse(text) as GeneratedFollowUpResult;
      if (!parsed.subject?.trim() || !parsed.body?.trim()) {
        throw new Error('Incomplete structured follow-up returned from Gemini');
      }

      return {
        subject: parsed.subject.trim(),
        body: parsed.body.trim(),
      };
    } catch (error) {
      this.logger.error(
        `Gemini follow-up generation failed for ${businessName}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      throw new InternalServerErrorException(
        `Failed to generate follow-up email for ${businessName}`,
      );
    }
  }
}
