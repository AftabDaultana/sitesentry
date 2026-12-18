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
}

export interface BatchEnrichmentResult {
  campaignId: string;
  totalListings: number;
  processed: number;
  skipped: number;
  emailsFound: number;
  phonesFound: number;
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
    };
  }

  private async processListingRecord(listing: {
    id: string;
    websiteUrl: string | null;
    email: string | null;
    phone: string | null;
    rawPayload: Prisma.JsonValue;
  }): Promise<EnrichmentSummary> {
    const scraped = await this.scrapeWebsite(listing.websiteUrl!);

    const currentEmail = listing.email?.trim().toLowerCase() || null;
    const currentPhone = listing.phone?.trim() || null;

    const finalEmail = currentEmail ?? scraped.email;
    const finalPhone = currentPhone ?? scraped.phone;

    const existingPayload =
      listing.rawPayload &&
      typeof listing.rawPayload === 'object' &&
      !Array.isArray(listing.rawPayload)
        ? (listing.rawPayload as Prisma.InputJsonObject)
        : {};

    const enrichedSummary: EnrichmentSummary = {
      ...scraped,
      email: finalEmail,
      phone: finalPhone,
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

  private async scrapeWebsite(websiteUrl: string): Promise<EnrichmentSummary> {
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
      const contactUrl = await this.findContactPageUrl($, websiteUrl);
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

  private async findContactPageUrl(
    $: cheerio.CheerioAPI,
    baseUrl: string,
  ): Promise<string | null> {
    try {
      const base = new URL(baseUrl);
      const candidates: string[] = [];

      const addCandidate = (raw: string | undefined) => {
        if (!raw) return;
        try {
          const resolved = new URL(raw, base);
          if (resolved.hostname !== base.hostname) return;
          if (!/^https?:$/i.test(resolved.protocol)) return;
          resolved.hash = '';
          const normalized = resolved.toString();
          if (!candidates.includes(normalized)) {
            candidates.push(normalized);
          }
        } catch {
          // Ignore malformed URLs
        }
      };

      // 1. Links on the page mentioning "contact" in href or anchor text
      $('a[href]').each((_, el) => {
        const href = $(el).attr('href')?.trim();
        const text = $(el).text().trim();
        if (!href) return;

        if (/contact/i.test(href) || /contact/i.test(text)) {
          addCandidate(href);
        }
      });

      // Rank /contact and /contact-us first if found among page links
      candidates.sort((a, b) => {
        const score = (u: string) => {
          const path = new URL(u).pathname.toLowerCase();
          if (path === '/contact' || path === '/contact/') return 0;
          if (path === '/contact-us' || path === '/contact-us/') return 1;
          if (path.includes('contact')) return 2;
          return 3;
        };
        return score(a) - score(b);
      });

      if (candidates.length > 0) {
        return candidates[0];
      }

      // 2. Direct /contact and /contact-us fallback on the site origin
      const directFallbacks = [
        new URL('/contact', base.origin).toString(),
        new URL('/contact-us', base.origin).toString(),
      ];

      for (const fallbackUrl of directFallbacks) {
        const html = await this.fetchHtml(fallbackUrl);
        if (html) {
          return fallbackUrl;
        }
      }

      // 3. Sitemap lookup for any URL containing "contact"
      const sitemapContactUrl = await this.findContactInSitemap(base);
      if (sitemapContactUrl) {
        return sitemapContactUrl;
      }

      return null;
    } catch {
      return null;
    }
  }

  private async findContactInSitemap(base: URL): Promise<string | null> {
    const sitemapUrls = new Set<string>([
      new URL('/sitemap.xml', base.origin).toString(),
      new URL('/sitemap_index.xml', base.origin).toString(),
    ]);

    try {
      const robotsResponse = await this.fetchText(
        new URL('/robots.txt', base.origin).toString(),
      );
      if (robotsResponse) {
        for (const line of robotsResponse.split(/\r?\n/)) {
          const match = line.match(/^sitemap:\s*(.+)$/i);
          if (match?.[1]) {
            sitemapUrls.add(match[1].trim());
          }
        }
      }
    } catch {
      // Ignore robots.txt errors
    }

    const visitedSitemaps = new Set<string>();
    const queue = Array.from(sitemapUrls);

    while (queue.length > 0 && visitedSitemaps.size < 5) {
      const currentSitemap = queue.shift()!;
      if (visitedSitemaps.has(currentSitemap)) continue;
      visitedSitemaps.add(currentSitemap);

      const xml = await this.fetchText(currentSitemap);
      if (!xml) continue;

      const $xml = cheerio.load(xml, { xmlMode: true });

      // Check nested sitemaps first if any mention sitemap/contact
      $xml('sitemap > loc').each((_, el) => {
        const loc = $xml(el).text().trim();
        if (loc && !visitedSitemaps.has(loc)) {
          queue.push(loc);
        }
      });

      // Look for <url><loc> entries containing "contact" on the same host
      let matchedContactLoc: string | null = null;
      $xml('url > loc').each((_, el) => {
        if (matchedContactLoc) return;
        const loc = $xml(el).text().trim();
        if (!loc || !/contact/i.test(loc)) return;

        try {
          const parsed = new URL(loc, base.origin);
          if (parsed.hostname === base.hostname) {
            matchedContactLoc = parsed.toString();
          }
        } catch {
          // Ignore invalid loc entries
        }
      });

      if (matchedContactLoc) {
        return matchedContactLoc;
      }
    }

    return null;
  }

  private async fetchText(url: string): Promise<string | null> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.fetchTimeoutMs);

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'application/xml,text/xml,text/plain,*/*',
        },
        redirect: 'follow',
        signal: controller.signal,
      });

      if (!response.ok) {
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
}
