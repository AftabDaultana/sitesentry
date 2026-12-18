import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  OrganizationMembershipStatus,
  Prisma,
} from '../generated/prisma/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ListingsService } from './listings.service.js';

export type ShortlistCategory =
  'seo' | 'performance' | 'accessibility' | 'best_practices';

export interface ShortlistThresholds {
  seoMax: number;
  performanceMax: number;
  accessibilityMax: number;
  bestPracticesMax: number;
}

export interface AuditShortlistResult {
  isShortlisted: boolean;
  categories: ShortlistCategory[];
  thresholds: ShortlistThresholds;
  evaluatedAt: string;
}

export interface LighthouseAuditSummary {
  auditedAt: string;
  finalUrl: string | null;
  source?: 'api' | 'manual';
  performanceScore: number | null;
  accessibilityScore: number | null;
  bestPracticesScore: number | null;
  seoScore: number | null;
  firstContentfulPaintMs: number | null;
  largestContentfulPaintMs: number | null;
  cumulativeLayoutShift: number | null;
  totalBlockingTimeMs: number | null;
  error?: string;
}

export interface ManualPsiInjectionInput {
  finalUrl?: string | null;
  performanceScore?: number | null;
  accessibilityScore?: number | null;
  bestPracticesScore?: number | null;
  seoScore?: number | null;
  firstContentfulPaintMs?: number | null;
  largestContentfulPaintMs?: number | null;
  cumulativeLayoutShift?: number | null;
  totalBlockingTimeMs?: number | null;
}

export interface BatchAuditResult {
  campaignId: string;
  totalListings: number;
  audited: number;
  skipped: number;
  failed: number;
  shortlisted: number;
  avgPerformanceScore: number | null;
}

export interface SingleAuditResult {
  listing: Awaited<ReturnType<ListingsService['findOne']>>;
  lighthouse: LighthouseAuditSummary;
  shortlist: AuditShortlistResult;
}

export interface ListingLighthouseItem {
  listingId: string;
  businessName: string;
  websiteUrl: string | null;
  email: string | null;
  phone: string | null;
  shortlistCandidate: boolean;
  shortlistCategories: ShortlistCategory[];
  audited: boolean;
  lighthouse: LighthouseAuditSummary | null;
}

export interface CampaignLighthouseResponse {
  campaignId: string;
  totalListings: number;
  auditedCount: number;
  unauditedCount: number;
  failedCount: number;
  shortlistedCount: number;
  avgPerformanceScore: number | null;
  avgAccessibilityScore: number | null;
  avgBestPracticesScore: number | null;
  avgSeoScore: number | null;
  items: ListingLighthouseItem[];
}

export interface BatchPageAuditItemResult {
  listingId: string;
  businessName: string;
  status: 'completed' | 'skipped' | 'failed';
  reason?: string;
}

export interface BatchPageAuditResponse {
  totalRequested: number;
  eligibleCount: number;
  completedCount: number;
  skippedCount: number;
  failedCount: number;
  results: BatchPageAuditItemResult[];
}

interface PsiCategory {
  score?: number | null;
}

interface PsiAuditMetric {
  numericValue?: number | null;
}

interface PsiApiResponse {
  lighthouseResult?: {
    finalUrl?: string;
    runtimeError?: {
      code?: string;
      message?: string;
    };
    categories?: {
      performance?: PsiCategory;
      accessibility?: PsiCategory;
      'best-practices'?: PsiCategory;
      seo?: PsiCategory;
    };
    audits?: {
      'first-contentful-paint'?: PsiAuditMetric;
      'largest-contentful-paint'?: PsiAuditMetric;
      'cumulative-layout-shift'?: PsiAuditMetric;
      'total-blocking-time'?: PsiAuditMetric;
    };
  };
  error?: {
    code?: number;
    message?: string;
  };
}

const PSI_RUN_PAGESPEED_URL =
  'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';

const DEFAULT_SHORTLIST_THRESHOLDS: ShortlistThresholds = {
  seoMax: 85,
  performanceMax: 75,
  accessibilityMax: 85,
  bestPracticesMax: 85,
};

@Injectable()
export class LighthouseAuditService {
  private readonly logger = new Logger(LighthouseAuditService.name);
  private readonly psiApiKey: string;

  constructor(
    private readonly prisma: PrismaService,
    private readonly listingService: ListingsService,
    private readonly configService: ConfigService,
  ) {
    this.psiApiKey =
      this.configService.get<string>('PSI_API_KEY')?.trim() ?? '';
  }

  private clampScore(value?: number | null): number | null {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      return null;
    }
    return Math.max(0, Math.min(100, Math.round(value)));
  }

  private normalizeMetricMs(value?: number | null): number | null {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      return null;
    }
    return Math.max(0, Math.round(value));
  }

  private normalizeCls(value?: number | null): number | null {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      return null;
    }
    return Number(Math.max(0, value).toFixed(3));
  }

  private evaluateShortlist(
    summary: LighthouseAuditSummary,
    thresholds: ShortlistThresholds = DEFAULT_SHORTLIST_THRESHOLDS,
  ): AuditShortlistResult {
    const evaluatedAt = new Date().toISOString();

    if (summary.error) {
      return {
        isShortlisted: false,
        categories: [],
        thresholds,
        evaluatedAt,
      };
    }

    const categories: ShortlistCategory[] = [];

    if (
      typeof summary.seoScore === 'number' &&
      summary.seoScore < thresholds.seoMax
    ) {
      categories.push('seo');
    }

    if (
      typeof summary.performanceScore === 'number' &&
      summary.performanceScore < thresholds.performanceMax
    ) {
      categories.push('performance');
    }

    if (
      typeof summary.accessibilityScore === 'number' &&
      summary.accessibilityScore < thresholds.accessibilityMax
    ) {
      categories.push('accessibility');
    }

    if (
      typeof summary.bestPracticesScore === 'number' &&
      summary.bestPracticesScore < thresholds.bestPracticesMax
    ) {
      categories.push('best_practices');
    }

    return {
      isShortlisted: categories.length > 0,
      categories,
      thresholds,
      evaluatedAt,
    };
  }

  private async persistAuditResult(
    listing: {
      id: string;
      rawPayload: Prisma.JsonValue;
    },
    summary: LighthouseAuditSummary,
    shortlist: AuditShortlistResult,
  ): Promise<void> {
    const existingPayload =
      listing.rawPayload &&
      typeof listing.rawPayload === 'object' &&
      !Array.isArray(listing.rawPayload)
        ? (listing.rawPayload as Prisma.InputJsonObject)
        : {};

    await this.prisma.discoveredListing.update({
      where: { id: listing.id },
      data: {
        rawPayload: {
          ...existingPayload,
          lighthouse: summary as unknown as Prisma.InputJsonValue,
          shortlist: shortlist as unknown as Prisma.InputJsonValue,
        } satisfies Prisma.InputJsonObject,
      },
    });
  }

  private async runAndPersistAudit(listing: {
    id: string;
    websiteUrl: string | null;
    rawPayload: Prisma.JsonValue;
  }): Promise<{
    lighthouse: LighthouseAuditSummary;
    shortlist: AuditShortlistResult;
  }> {
    if (!listing.websiteUrl) {
      throw new BadRequestException(
        'Listing does not have a websiteUrl to audit',
      );
    }

    const targetUrl = listing.websiteUrl;
    const summary = await this.executePsiAudit(targetUrl);
    const shortlist = this.evaluateShortlist(summary);

    await this.persistAuditResult(listing, summary, shortlist);

    return { lighthouse: summary, shortlist };
  }

  async injectManualPsiAudit(
    userId: string,
    listingId: string,
    input: ManualPsiInjectionInput,
  ): Promise<SingleAuditResult> {
    const listing = await this.listingService.findOne(userId, listingId);

    const hasAnyScore = [
      input.performanceScore,
      input.accessibilityScore,
      input.bestPracticesScore,
      input.seoScore,
    ].some((val) => typeof val === 'number' && !Number.isNaN(val));

    if (!hasAnyScore) {
      throw new BadRequestException(
        'Provide at least one Lighthouse category score (performance, accessibility, bestPractices, or seo).',
      );
    }

    const summary: LighthouseAuditSummary = {
      auditedAt: new Date().toISOString(),
      finalUrl: input.finalUrl?.trim() || listing.websiteUrl || null,
      source: 'manual',
      performanceScore: this.clampScore(input.performanceScore),
      accessibilityScore: this.clampScore(input.accessibilityScore),
      bestPracticesScore: this.clampScore(input.bestPracticesScore),
      seoScore: this.clampScore(input.seoScore),
      firstContentfulPaintMs: this.normalizeMetricMs(
        input.firstContentfulPaintMs,
      ),
      largestContentfulPaintMs: this.normalizeMetricMs(
        input.largestContentfulPaintMs,
      ),
      cumulativeLayoutShift: this.normalizeCls(input.cumulativeLayoutShift),
      totalBlockingTimeMs: this.normalizeMetricMs(input.totalBlockingTimeMs),
    };

    const shortlist = this.evaluateShortlist(summary);
    await this.persistAuditResult(listing, summary, shortlist);

    const updated = await this.listingService.findOne(userId, listingId);

    return {
      listing: updated,
      lighthouse: summary,
      shortlist,
    };
  }

  private async executePsiAudit(url: string): Promise<LighthouseAuditSummary> {
    if (!this.psiApiKey) {
      throw new InternalServerErrorException(
        'PSI_API_KEY is not configured in environment variables',
      );
    }

    const auditedAt = new Date().toISOString();

    const emptySummary = (
      error: string,
      finalUrl: string | null = url,
    ): LighthouseAuditSummary => ({
      auditedAt,
      finalUrl,
      source: 'api',
      performanceScore: null,
      accessibilityScore: null,
      bestPracticesScore: null,
      seoScore: null,
      firstContentfulPaintMs: null,
      largestContentfulPaintMs: null,
      cumulativeLayoutShift: null,
      totalBlockingTimeMs: null,
      error,
    });

    try {
      const params = new URLSearchParams({
        url,
        strategy: 'mobile',
        key: this.psiApiKey,
      });

      for (const category of [
        'performance',
        'accessibility',
        'best-practices',
        'seo',
      ]) {
        params.append('category', category);
      }

      const response = await fetch(
        `${PSI_RUN_PAGESPEED_URL}?${params.toString()}`,
        {
          signal: AbortSignal.timeout(300_000),
        },
      );

      const rawText = await response.text();
      let payload: PsiApiResponse | null = null;

      try {
        payload = JSON.parse(rawText) as PsiApiResponse;
      } catch {
        const snippet = rawText
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 180);
        const message = `PSI returned non-JSON response (HTTP ${response.status})${
          snippet ? `: ${snippet}` : ''
        }`;
        this.logger.warn(`PSI non-JSON response for ${url}: ${message}`);
        return emptySummary(message);
      }

      if (!response.ok || payload.error) {
        const apiMessage =
          payload.error?.message || `HTTP ${response.status} (Server Error)`;
        const message = `PSI audit failed: ${apiMessage}`;
        this.logger.warn(`PSI audit failed for ${url}: ${message}`);
        return emptySummary(message);
      }

      const lhr = payload.lighthouseResult;
      if (!lhr) {
        return emptySummary('PageSpeed Insights returned no lighthouseResult');
      }

      if (lhr.runtimeError?.message) {
        this.logger.warn(
          `PSI runtime error for ${url}: ${lhr.runtimeError.message}`,
        );
        return emptySummary(lhr.runtimeError.message, lhr.finalUrl ?? url);
      }

      const toScore = (val?: number | null) =>
        typeof val === 'number' && !Number.isNaN(val)
          ? Math.round(val * 100)
          : null;

      const toRoundedMs = (val?: number | null) =>
        typeof val === 'number' && !Number.isNaN(val) ? Math.round(val) : null;

      const clsRaw = lhr.audits?.['cumulative-layout-shift']?.numericValue;

      return {
        auditedAt,
        finalUrl: lhr.finalUrl ?? url,
        source: 'api',
        performanceScore: toScore(lhr.categories?.performance?.score),
        accessibilityScore: toScore(lhr.categories?.accessibility?.score),
        bestPracticesScore: toScore(lhr.categories?.['best-practices']?.score),
        seoScore: toScore(lhr.categories?.seo?.score),
        firstContentfulPaintMs: toRoundedMs(
          lhr.audits?.['first-contentful-paint']?.numericValue,
        ),
        largestContentfulPaintMs: toRoundedMs(
          lhr.audits?.['largest-contentful-paint']?.numericValue,
        ),
        cumulativeLayoutShift:
          typeof clsRaw === 'number' && !Number.isNaN(clsRaw)
            ? Number(clsRaw.toFixed(3))
            : null,
        totalBlockingTimeMs: toRoundedMs(
          lhr.audits?.['total-blocking-time']?.numericValue,
        ),
      };
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : 'PageSpeed Insights audit failed';
      this.logger.warn(`PSI audit failed for ${url}: ${msg}`);
      return emptySummary(msg);
    }
  }

  private extractPayloadObject(
    rawPayload: Prisma.JsonValue,
  ): Record<string, unknown> | null {
    if (
      !rawPayload ||
      typeof rawPayload !== 'object' ||
      Array.isArray(rawPayload)
    ) {
      return null;
    }
    return rawPayload as Record<string, unknown>;
  }

  private extractLighthouseSummary(
    rawPayload: Prisma.JsonValue,
  ): LighthouseAuditSummary | null {
    const payload = this.extractPayloadObject(rawPayload);
    const lh = payload?.lighthouse;
    if (!lh || typeof lh !== 'object' || Array.isArray(lh)) {
      return null;
    }
    return lh as unknown as LighthouseAuditSummary;
  }

  private extractShortlist(
    rawPayload: Prisma.JsonValue,
  ): AuditShortlistResult | null {
    const payload = this.extractPayloadObject(rawPayload);
    const shortlist = payload?.shortlist;
    if (
      !shortlist ||
      typeof shortlist !== 'object' ||
      Array.isArray(shortlist)
    ) {
      return null;
    }
    return shortlist as unknown as AuditShortlistResult;
  }

  async auditListing(
    userId: string,
    listingId: string,
  ): Promise<SingleAuditResult> {
    const listing = await this.listingService.findOne(userId, listingId);

    if (!listing.websiteUrl) {
      throw new BadRequestException('Listing does not have a URL to audit.');
    }

    const { lighthouse: summary, shortlist } =
      await this.runAndPersistAudit(listing);
    const updated = await this.listingService.findOne(userId, listingId);

    return {
      listing: updated,
      lighthouse: summary,
      shortlist,
    };
  }

  async auditCampaign(
    userId: string,
    campaignId: string,
    force = false,
  ): Promise<BatchAuditResult> {
    const membership = await this.prisma.organizationMember.findFirst({
      where: {
        userId,
        status: OrganizationMembershipStatus.ACCEPTED,
        organization: { status: 'ACTIVE' },
      },
      select: { organizationId: true },
    });

    if (!membership) {
      throw new ForbiddenException(
        'You must belong to an active organization to audit campaigns',
      );
    }

    const campaign = await this.prisma.discoveryCampaign.findFirst({
      where: {
        id: campaignId,
        organizationId: membership.organizationId,
      },
      select: { id: true },
    });

    if (!campaign) {
      throw new NotFoundException('Discovery campaign not found');
    }

    const listings = await this.prisma.discoveredListing.findMany({
      where: {
        campaignId,
        organizationId: membership.organizationId,
      },
      orderBy: { createdAt: 'asc' },
    });

    const toAudit = listings.filter((listing) => {
      if (!listing.websiteUrl) return false;
      if (force) return true;

      const payload =
        listing.rawPayload &&
        typeof listing.rawPayload === 'object' &&
        !Array.isArray(listing.rawPayload)
          ? (listing.rawPayload as Record<string, unknown>)
          : null;

      return !payload?.lighthouse;
    });

    let audited = 0;
    let failed = 0;
    let shortlisted = 0;
    const perfScores: number[] = [];

    const concurrency = 1;
    let cursor = 0;

    const workers = Array.from(
      { length: Math.min(concurrency, toAudit.length) },
      async () => {
        while (cursor < toAudit.length) {
          const index = cursor++;
          const listing = toAudit[index];
          const { lighthouse: summary, shortlist } =
            await this.runAndPersistAudit(listing);

          if (summary.error) {
            failed++;
          } else {
            audited++;
            if (shortlist.isShortlisted) {
              shortlisted++;
            }
            if (typeof summary.performanceScore === 'number') {
              perfScores.push(summary.performanceScore);
            }
          }
        }
      },
    );

    await Promise.all(workers);

    const avgPerformanceScore =
      perfScores.length > 0
        ? Math.round(
            perfScores.reduce((sum, n) => sum + n, 0) / perfScores.length,
          )
        : null;

    return {
      campaignId,
      totalListings: listings.length,
      audited,
      skipped: listings.length - toAudit.length,
      failed,
      shortlisted,
      avgPerformanceScore,
    };
  }

  async getListingLighthouse(userId: string, listingId: string) {
    const listing = await this.listingService.findOne(userId, listingId);
    const lighthouse = this.extractLighthouseSummary(listing.rawPayload);
    const shortlist = this.extractShortlist(listing.rawPayload);

    return {
      listingId: listing.id,
      businessName: listing.businessName,
      websiteUrl: listing.websiteUrl,
      shortlistCandidate: Boolean(shortlist?.isShortlisted),
      shortlistCategories: shortlist?.categories ?? [],
      shortlist,
      audited: Boolean(lighthouse),
      lighthouse,
    };
  }

  async getCampaignLighthouse(
    userId: string,
    campaignId: string,
  ): Promise<CampaignLighthouseResponse> {
    const membership = await this.prisma.organizationMember.findFirst({
      where: {
        userId,
        status: OrganizationMembershipStatus.ACCEPTED,
        organization: { status: 'ACTIVE' },
      },
      select: { organizationId: true },
    });

    if (!membership) {
      throw new ForbiddenException(
        'You must belong to an active organization to view Lighthouse results',
      );
    }

    const campaign = await this.prisma.discoveryCampaign.findFirst({
      where: {
        id: campaignId,
        organizationId: membership.organizationId,
      },
      select: { id: true },
    });

    if (!campaign) {
      throw new NotFoundException('Discovery campaign not found');
    }

    const listings = await this.prisma.discoveredListing.findMany({
      where: {
        campaignId,
        organizationId: membership.organizationId,
      },
      orderBy: { createdAt: 'asc' },
    });

    const perf: number[] = [];
    const a11y: number[] = [];
    const bp: number[] = [];
    const seo: number[] = [];
    let auditedCount = 0;
    let failedCount = 0;
    let shortlistedCount = 0;

    const items: ListingLighthouseItem[] = listings.map((listing) => {
      const lighthouse = this.extractLighthouseSummary(listing.rawPayload);
      const shortlist = this.extractShortlist(listing.rawPayload);
      const audited = Boolean(lighthouse);
      const isShortlisted = Boolean(shortlist?.isShortlisted);

      if (isShortlisted) {
        shortlistedCount++;
      }

      if (lighthouse) {
        if (lighthouse.error) {
          failedCount++;
        } else {
          auditedCount++;
          if (typeof lighthouse.performanceScore === 'number') {
            perf.push(lighthouse.performanceScore);
          }
          if (typeof lighthouse.accessibilityScore === 'number') {
            a11y.push(lighthouse.accessibilityScore);
          }
          if (typeof lighthouse.bestPracticesScore === 'number') {
            bp.push(lighthouse.bestPracticesScore);
          }
          if (typeof lighthouse.seoScore === 'number') {
            seo.push(lighthouse.seoScore);
          }
        }
      }

      return {
        listingId: listing.id,
        businessName: listing.businessName,
        websiteUrl: listing.websiteUrl,
        email: listing.email,
        phone: listing.phone,
        shortlistCandidate: isShortlisted,
        shortlistCategories: shortlist?.categories ?? [],
        audited,
        lighthouse,
      };
    });

    const avg = (nums: number[]) =>
      nums.length > 0
        ? Math.round(nums.reduce((acc, n) => acc + n, 0) / nums.length)
        : null;

    return {
      campaignId,
      totalListings: listings.length,
      auditedCount,
      unauditedCount: listings.length - auditedCount - failedCount,
      failedCount,
      shortlistedCount,
      avgPerformanceScore: avg(perf),
      avgAccessibilityScore: avg(a11y),
      avgBestPracticesScore: avg(bp),
      avgSeoScore: avg(seo),
      items,
    };
  }

  async runBatchAudits(
    userId: string,
    listingIds: string[],
  ): Promise<BatchPageAuditResponse> {
    const membership = await this.prisma.organizationMember.findFirst({
      where: {
        userId,
        status: OrganizationMembershipStatus.ACCEPTED,
        organization: {
          status: 'ACTIVE',
        },
      },
      select: { organizationId: true },
    });

    if (!membership) {
      throw new ForbiddenException(
        'You must belong to an active organization to run batch audits.',
      );
    }

    const uniqueIds = Array.from(new Set(listingIds.slice(0, 15)));

    const rows = await this.prisma.discoveredListing.findMany({
      where: {
        id: { in: uniqueIds },
        organizationId: membership.organizationId,
      },
      select: {
        id: true,
        businessName: true,
        websiteUrl: true,
      },
    });

    const byId = new Map(rows.map((row) => [row.id, row]));
    const orderedListing = uniqueIds
      .map((id) => byId.get(id))
      .filter((row): row is NonNullable<typeof row> => Boolean(row));

    const results: BatchPageAuditItemResult[] = [];
    let eligibleCount = 0;
    let completedCount = 0;
    let skippedCount = 0;
    let failedCount = 0;

    for (const listing of orderedListing) {
      if (!listing.websiteUrl?.trim()) {
        skippedCount++;
        results.push({
          listingId: listing.id,
          businessName: listing.businessName,
          status: 'skipped',
          reason: 'Missing website URL',
        });

        continue;
      }

      eligibleCount++;

      try {
        await this.auditListing(userId, listing.id);
        completedCount++;
        results.push({
          listingId: listing.id,
          businessName: listing.businessName,
          status: 'completed',
        });
      } catch (err) {
        failedCount++;
        const reason = err instanceof Error ? err.message : String(err);
        this.logger.warn(
          `Batch Lighthouse audit failed for listing ${listing.id}: ${reason}`,
        );
        results.push({
          listingId: listing.id,
          businessName: listing.businessName,
          status: 'failed',
          reason,
        });
      }
    }

    return {
      totalRequested: orderedListing.length,
      eligibleCount,
      completedCount,
      skippedCount,
      failedCount,
      results,
    };
  }
}
