import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import * as cheerio from 'cheerio';
import {
  OrganizationMembershipStatus,
  Prisma,
} from '../generated/prisma/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ListingsService } from './listings.service.js';

export interface EnrichmentSummary {
  email: string | null;
  phone: string | null;
  pageTitle: string | null;
  hasHttps: boolean;
  hasViewport: boolean;
  hasMetaDescription: boolean;
  hasForm: boolean;
  checkedContactPage: boolean;
  shortlistCandidate: boolean;
}

export interface BatchEnrichmentResult {
  campaignId: string;
  totalListings: number;
  processed: number;
  skipped: number;
  emailsFound: number;
  phonesFound: number;
  shortlistCandidates: number;
}

@Injectable()
export class EnrichmentService {
  private readonly logger = new Logger(EnrichmentService.name);
  private readonly fetchTimeoutMs = 10000;

  constructor(
    private readonly prisma: PrismaService,
    private readonly listingsService: ListingsService,
  ) {}

  async enrichListing(userId: string, listingId: string) {
    const listing = await this.listingsService.findOne(userId, listingId);

    if (!listing.websiteUrl) {
      throw new BadRequestException(
        'Listing does not have a websiteUrl to enrich',
      );
    }

    const summary = await this.processListingRecord(listing);
    const updated = await this.listingsService.findOne(userId, listing.id);

    return {
      listing: updated,
      enrichment: summary,
    };
  }

  async enrichCampaign(
    userId: string,
    campaignId: string,
    force = false,
  ): Promise<BatchEnrichmentResult> {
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
        'You must belong to an active organization to enrich campaigns',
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

    const toProcess = listings.filter((listing) => {
      if (!listing.websiteUrl) return false;
      if (force) return true;

      const payload =
        listing.rawPayload &&
        typeof listing.rawPayload === 'object' &&
        !Array.isArray(listing.rawPayload)
          ? (listing.rawPayload as Record<string, unknown>)
          : null;

      return !payload?.enrichment;
    });

    let emailsFound = 0;
    let phonesFound = 0;
    let shortlistCandidates = 0;

    const concurrency = 3;
    let cursor = 0;

    const workers = Array.from(
      { length: Math.min(concurrency, toProcess.length) },
      async () => {
        while (cursor < toProcess.length) {
          const index = cursor++;
          const listing = toProcess[index];
          const summary = await this.processListingRecord(listing);

          if (summary.email) emailsFound++;
          if (summary.phone) phonesFound++;
          if (summary.shortlistCandidate) shortlistCandidates++;
        }
      },
    );

    await Promise.all(workers);

    return {
      campaignId,
      totalListings: listings.length,
      processed: toProcess.length,
      skipped: listings.length - toProcess.length,
      emailsFound,
      phonesFound,
      shortlistCandidates,
    };
  }

  private async processListingRecord(listing: {
    id: string;
    websiteUrl: string | null;
    email: string | null;
    phone: string | null;
    rawPayload: Prisma.JsonValue;
  }): Promise<EnrichmentSummary> {
    const summary = await this.scrapeWebsite(listing.websiteUrl!);

    const existingPayload =
      listing.rawPayload &&
      typeof listing.rawPayload === 'object' &&
      !Array.isArray(listing.rawPayload)
        ? (listing.rawPayload as Prisma.InputJsonObject)
        : {};

    const finalEmail = listing.email ?? summary.email;
    const finalPhone = listing.phone ?? summary.phone;

    const enrichedSummary: EnrichmentSummary = {
      ...summary,
      email: finalEmail,
      phone: finalPhone,
      shortlistCandidate: Boolean(
        (finalEmail || finalPhone) &&
        (!summary.hasHttps ||
          !summary.hasViewport ||
          !summary.hasMetaDescription ||
          !summary.hasForm),
      ),
    };

    await this.prisma.discoveredListing.update({
      where: { id: listing.id },
      data: {
        email: finalEmail,
        phone: finalPhone,
        rawPayload: {
          ...existingPayload,
          enrichment: enrichedSummary as unknown as Prisma.InputJsonValue,
        } satisfies Prisma.InputJsonObject,
      },
    });

    return enrichedSummary;
  }

  private async scrapeWebsite(
    websiteUrl: string,
  ): Promise<Omit<EnrichmentSummary, 'shortlistCandidate'>> {
    const homeHtml = await this.fetchHtml(websiteUrl);
    if (!homeHtml) {
      return {
        email: null,
        phone: null,
        pageTitle: null,
        hasHttps: websiteUrl.startsWith('https://'),
        hasViewport: false,
        hasMetaDescription: false,
        hasForm: false,
        checkedContactPage: false,
      };
    }

    const $ = cheerio.load(homeHtml);
    let email = this.extractEmail($);
    let phone = this.extractPhone($);

    const pageTitle = $('title').first().text().trim() || null;
    const hasViewport = $('meta[name="viewport"]').length > 0;
    const hasMetaDescription =
      ($('meta[name="description"]').attr('content')?.trim().length ?? 0) > 0;
    let hasForm = $('form').length > 0;
    let checkedContactPage = false;

    if (!email || !phone) {
      const contactUrl = this.findContactPageUrl($, websiteUrl);
      if (contactUrl) {
        checkedContactPage = true;
        const contactHtml = await this.fetchHtml(contactUrl);
        if (contactHtml) {
          const $contact = cheerio.load(contactHtml);
          email = email ?? this.extractEmail($contact);
          phone = phone ?? this.extractPhone($contact);
          hasForm = hasForm || $contact('form').length > 0;
        }
      }
    }

    return {
      email,
      phone,
      pageTitle,
      hasHttps: websiteUrl.startsWith('https://'),
      hasViewport,
      hasMetaDescription,
      hasForm,
      checkedContactPage,
    };
  }

  private async fetchHtml(url: string): Promise<string | null> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.fetchTimeoutMs);

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml',
        },
        redirect: 'follow',
        signal: controller.signal,
      });

      if (!response.ok) {
        return null;
      }

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('text/html')) {
        return null;
      }

      return await response.text();
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Fetch failed';
      this.logger.warn(`Failed to fetch ${url}: ${msg}`);
      return null;
    } finally {
      clearTimeout(timeout);
    }
  }

  private extractEmail($: cheerio.CheerioAPI): string | null {
    const mailto = $('a[href^="mailto:"]').first().attr('href');
    if (mailto) {
      const clean = mailto
        .replace(/^mailto:/i, '')
        .split('?')[0]
        ?.trim()
        .toLowerCase();
      if (clean && clean.includes('@')) {
        return clean;
      }
    }

    const bodyText = $('body').text();
    const match = bodyText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    if (!match) {
      return null;
    }

    const candidate = match[0].trim().toLowerCase();
    if (/\.(png|jpg|jpeg|gif|svg|webp|css|js)$/i.test(candidate)) {
      return null;
    }

    return candidate;
  }

  private extractPhone($: cheerio.CheerioAPI): string | null {
    const tel = $('a[href^="tel:"]').first().attr('href');
    if (tel) {
      const clean = tel.replace(/^tel:/i, '').trim();
      if (clean.replace(/\D/g, '').length >= 8) {
        return clean;
      }
    }

    const bodyText = $('body').text();
    const match = bodyText.match(
      /(?:\+?\d{1,3}[\s.-]?)?(?:\(0?\d{1,4}\)|0?\d{1,4})[\s.-]?\d{3,4}[\s.-]?\d{3,4}/,
    );
    if (!match) {
      return null;
    }

    const candidate = match[0].trim();
    return candidate.replace(/\D/g, '').length >= 8 ? candidate : null;
  }

  private findContactPageUrl(
    $: cheerio.CheerioAPI,
    baseUrl: string,
  ): string | null {
    try {
      const base = new URL(baseUrl);
      let found: string | null = null;

      $('a[href]').each((_, el) => {
        if (found) return;
        const href = $(el).attr('href')?.trim();
        const text = $(el).text().trim();
        if (!href) return;

        if (/contact/i.test(href) || /contact/i.test(text)) {
          const resolved = new URL(href, base);
          if (resolved.hostname === base.hostname) {
            found = resolved.toString();
          }
        }
      });

      return found;
    } catch {
      return null;
    }
  }
}
