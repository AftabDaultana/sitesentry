import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleDestroy,
} from '@nestjs/common';
import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { chromium, type Browser, type Page } from 'playwright';
import { Readable } from 'node:stream';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/index.js';

export interface SnapshotScreenshotRef {
  viewport: 'desktop' | 'mobile';
  bucket: string;
  objectKey: string;
  contentType: 'image/png';
  sizeBytes: number;
  capturedAt: string;
}

export interface PlaywrightSnapshotData {
  url: string;
  finalUrl: string;
  statusCode: number | null;
  title: string | null;
  metaDescription: string | null;
  h1: string[];
  headings: Array<{ level: string; text: string }>;
  ctaLinks: Array<{ text: string; href: string }>;
  contactSignals: {
    hasMailto: boolean;
    hasTel: boolean;
    hasContactOrBookingPath: boolean;
    formCount: number;
    hasBookingOrQuoteKeyword: boolean;
  };
  mediaAndLayout: {
    totalImages: number;
    brokenImageCount: number;
    brokenImageSrcs: string[];
    desktopHorizontalOverflowPx: number;
    mobileHorizontalOverflowPx: number;
  };
  runtimeIssues: {
    consoleErrors: string[];
    pageErrors: string[];
    failedRequests: Array<{
      url: string;
      status: number;
      resourceType: string;
    }>;
  };
  screenshots: {
    desktop?: SnapshotScreenshotRef;
    mobile?: SnapshotScreenshotRef;
  };
  textExcerpt: string;
  auditedAt: string;
  durationMs: number;
}

export interface BatchPlaywrightItemResult {
  listingId: string;
  businessName: string;
  status: 'completed' | 'skipped' | 'failed';
  reason?: string;
}

export interface BatchPlaywrightResponse {
  totalRequested: number;
  eligibleCount: number;
  completedCount: number;
  skippedCount: number;
  failedCount: number;
  results: BatchPlaywrightItemResult[];
}

@Injectable()
export class PlaywrightAuditService implements OnModuleDestroy {
  private readonly logger = new Logger(PlaywrightAuditService.name);
  private browser: Browser | null = null;
  private browserPromise: Promise<Browser> | null = null;

  private s3Client: S3Client | null = null;
  private readonly storageBucket =
    process.env.S3_BUCKET_NAME ||
    process.env.MINIO_BUCKET ||
    'sitesentry-snapshots';

  constructor(private readonly prisma: PrismaService) {}

  async onModuleDestroy(): Promise<void> {
    if (this.browser) {
      await this.browser.close().catch(() => undefined);
      this.browser = null;
    }
  }

  private async getBrowser(): Promise<Browser> {
    if (this.browser && this.browser.isConnected()) {
      return this.browser;
    }

    if (!this.browserPromise) {
      this.browserPromise = chromium
        .launch({
          headless: true,
        })
        .then((instance) => {
          this.browser = instance;
          instance.on('disconnected', () => {
            this.browser = null;
            this.browserPromise = null;
          });
          return instance;
        })
        .catch((err) => {
          this.browserPromise = null;
          throw err;
        });
    }

    return this.browserPromise;
  }

  private getS3Client(): S3Client {
    if (!this.s3Client) {
      const rawEndpoint = process.env.S3_ENDPOINT;
      const endpoint = rawEndpoint
        ? rawEndpoint.replace(/\/+$/, '')
        : undefined;

      this.s3Client = new S3Client({
        region: process.env.S3_REGION || 'us-east-1',
        endpoint,
        forcePathStyle: true,
        credentials: {
          accessKeyId:
            process.env.S3_ACCESS_KEY_ID || process.env.MINIO_ACCESS_KEY || '',
          secretAccessKey:
            process.env.S3_SECRET_ACCESS_KEY ||
            process.env.MINIO_SECRET_KEY ||
            '',
        },
      });
    }
    return this.s3Client;
  }

  async getScreenshotBuffer(
    bucket: string,
    objectKey: string,
  ): Promise<Buffer> {
    const client = this.getS3Client();
    const res = await client.send(
      new GetObjectCommand({ Bucket: bucket, Key: objectKey }),
    );

    if (!res.Body) {
      return Buffer.alloc(0);
    }

    if (res.Body instanceof Readable) {
      const chunks: Buffer[] = [];
      for await (const chunk of res.Body) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      return Buffer.concat(chunks);
    }

    const bytes = await res.Body.transformToByteArray();
    return Buffer.from(bytes);
  }

  private async uploadScreenshot(
    buffer: Buffer,
    organizationId: string,
    listingId: string,
    viewport: 'desktop' | 'mobile',
  ): Promise<SnapshotScreenshotRef> {
    const objectKey = `orgs/${organizationId}/listings/${listingId}/${viewport}.png`;
    const client = this.getS3Client();

    await client.send(
      new PutObjectCommand({
        Bucket: this.storageBucket,
        Key: objectKey,
        Body: buffer,
        ContentType: 'image/png',
      }),
    );

    return {
      viewport,
      bucket: this.storageBucket,
      objectKey,
      contentType: 'image/png',
      sizeBytes: buffer.length,
      capturedAt: new Date().toISOString(),
    };
  }

  private async resolveOrganizationId(userId: string): Promise<string> {
    const membership = await this.prisma.organizationMember.findFirst({
      where: {
        userId,
        status: 'ACCEPTED',
        organization: { status: 'ACTIVE' },
      },
      orderBy: { createdAt: 'asc' },
    });

    if (!membership) {
      throw new NotFoundException(
        'No active organization membership found for the current user',
      );
    }

    return membership.organizationId;
  }

  private isListingShortlisted(rawPayload: unknown): boolean {
    if (!rawPayload || typeof rawPayload !== 'object') {
      return false;
    }

    const payload = rawPayload as Record<string, unknown>;
    const shortlist = payload.shortlist;
    if (!shortlist || typeof shortlist !== 'object') {
      return false;
    }

    return (shortlist as Record<string, unknown>).isShortlisted === true;
  }

  private async collectPageSnapshot(
    page: Page,
    organizationId: string,
    listingId: string,
    requestedUrl: string,
    statusCode: number | null,
    startedAt: number,
    consoleErrors: string[],
    pageErrors: string[],
    failedRequests: Array<{
      url: string;
      status: number;
      resourceType: string;
    }>,
  ): Promise<PlaywrightSnapshotData> {
    await page.setViewportSize({ width: 1440, height: 900 });

    const desktopData = await page.evaluate(() => {
      const clean = (val?: string | null) =>
        (val ?? '').replace(/\s+/g, ' ').trim();

      const title = clean(document.title) || null;
      const metaDescEl = document.querySelector('meta[name="description"]');
      const metaDescription =
        clean(metaDescEl?.getAttribute('content')) || null;

      const h1 = Array.from(document.querySelectorAll('h1'))
        .map((el) => clean(el.textContent))
        .filter(Boolean)
        .slice(0, 5);

      const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
        .map((el) => ({
          level: el.tagName.toLowerCase(),
          text: clean(el.textContent),
        }))
        .filter((item) => item.text.length > 0)
        .slice(0, 20);

      const anchors = Array.from(document.querySelectorAll('a[href]'));
      const ctaLinks: Array<{ text: string; href: string }> = [];
      let hasMailto = false;
      let hasTel = false;
      let hasContactOrBookingPath = false;

      for (const anchor of anchors) {
        const href = (anchor.getAttribute('href') ?? '').trim();
        const text = clean(anchor.textContent).slice(0, 80);
        const lowerHref = href.toLowerCase();

        if (lowerHref.startsWith('mailto:')) hasMailto = true;
        if (lowerHref.startsWith('tel:')) hasTel = true;
        if (
          /contact|book|booking|appointment|quote|schedule|estimate|demo/i.test(
            lowerHref,
          )
        ) {
          hasContactOrBookingPath = true;
        }

        if (
          text &&
          href &&
          !href.startsWith('#') &&
          !lowerHref.startsWith('javascript:') &&
          ctaLinks.length < 15
        ) {
          ctaLinks.push({ text, href });
        }
      }

      const forms = Array.from(document.querySelectorAll('form'));
      const bodyText = clean(document.body?.innerText).slice(0, 2500);
      const hasBookingOrQuoteKeyword =
        /\b(book|booking|appointment|quote|estimate|consultation|contact us|get started)\b/i.test(
          bodyText,
        );

      const images = Array.from(document.querySelectorAll('img'));
      const brokenImageSrcs: string[] = [];
      for (const img of images) {
        const src = clean(img.currentSrc || img.getAttribute('src'));
        if (img.complete && img.naturalWidth === 0) {
          brokenImageSrcs.push(src || '[inline/empty-src]');
        }
      }

      const docEl = document.documentElement;
      const desktopOverflow = Math.max(
        0,
        (docEl?.scrollWidth ?? 0) -
          (window.innerWidth || docEl?.clientWidth || 0),
      );

      return {
        title,
        metaDescription,
        h1,
        headings,
        ctaLinks,
        contactSignals: {
          hasMailto,
          hasTel,
          hasContactOrBookingPath,
          formCount: forms.length,
          hasBookingOrQuoteKeyword,
        },
        mediaAndLayout: {
          totalImages: images.length,
          brokenImageCount: brokenImageSrcs.length,
          brokenImageSrcs: brokenImageSrcs.slice(0, 10),
          desktopHorizontalOverflowPx: desktopOverflow,
        },
        textExcerpt: bodyText,
      };
    });

    const screenshots: {
      desktop?: SnapshotScreenshotRef;
      mobile?: SnapshotScreenshotRef;
    } = {};

    try {
      const desktopBuffer = await page.screenshot({
        type: 'png',
        fullPage: true,
      });
      screenshots.desktop = await this.uploadScreenshot(
        desktopBuffer,
        organizationId,
        listingId,
        'desktop',
      );
    } catch (err) {
      this.logger.warn(
        `Desktop screenshot capture/upload failed for listing ${listingId}: ${
          err instanceof Error ? err.message : String(err)
        }`,
      );
    }

    await page.setViewportSize({ width: 390, height: 844 });
    const mobileOverflow = await page.evaluate(() => {
      const docEl = document.documentElement;
      return Math.max(
        0,
        (docEl?.scrollWidth ?? 0) -
          (window.innerWidth || docEl?.clientWidth || 0),
      );
    });

    try {
      const mobileBuffer = await page.screenshot({
        type: 'png',
        fullPage: true,
      });
      screenshots.mobile = await this.uploadScreenshot(
        mobileBuffer,
        organizationId,
        listingId,
        'mobile',
      );
    } catch (err) {
      this.logger.warn(
        `Mobile screenshot capture/upload failed for listing ${listingId}: ${
          err instanceof Error ? err.message : String(err)
        }`,
      );
    }

    return {
      url: requestedUrl,
      finalUrl: page.url() || requestedUrl,
      statusCode,
      title: desktopData.title,
      metaDescription: desktopData.metaDescription,
      h1: desktopData.h1,
      headings: desktopData.headings,
      ctaLinks: desktopData.ctaLinks,
      contactSignals: desktopData.contactSignals,
      mediaAndLayout: {
        ...desktopData.mediaAndLayout,
        mobileHorizontalOverflowPx: mobileOverflow,
      },
      runtimeIssues: {
        consoleErrors: consoleErrors.slice(0, 20),
        pageErrors: pageErrors.slice(0, 20),
        failedRequests: failedRequests.slice(0, 20),
      },
      screenshots,
      textExcerpt: desktopData.textExcerpt,
      auditedAt: new Date().toISOString(),
      durationMs: Date.now() - startedAt,
    };
  }

  async auditListing(userId: string, listingId: string) {
    const organizationId = await this.resolveOrganizationId(userId);

    const listing = await this.prisma.discoveredListing.findFirst({
      where: {
        id: listingId,
        organizationId,
      },
    });

    if (!listing) {
      throw new NotFoundException('Discovered listing not found');
    }

    if (!listing.websiteUrl) {
      throw new BadRequestException(
        'Listing does not have a valid websiteUrl for Playwright audit',
      );
    }

    const startedAt = Date.now();
    const browser = await this.getBrowser();
    const context = await browser.newContext({
      ignoreHTTPSErrors: true,
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    });

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedRequests: Array<{
      url: string;
      status: number;
      resourceType: string;
    }> = [];

    const existingPayload =
      listing.rawPayload && typeof listing.rawPayload === 'object'
        ? (listing.rawPayload as Record<string, unknown>)
        : {};

    try {
      const page = await context.newPage();
      page.setDefaultTimeout(20000);
      page.setDefaultNavigationTimeout(25000);

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text().slice(0, 300));
        }
      });

      page.on('pageerror', (err) => {
        pageErrors.push((err.message || String(err)).slice(0, 300));
      });

      page.on('response', (res) => {
        if (res.status() >= 400) {
          failedRequests.push({
            url: res.url().slice(0, 250),
            status: res.status(),
            resourceType: res.request().resourceType(),
          });
        }
      });

      let statusCode: number | null = null;
      try {
        const response = await page.goto(listing.websiteUrl, {
          waitUntil: 'domcontentloaded',
        });
        statusCode = response?.status() ?? null;
        await page
          .waitForLoadState('networkidle', { timeout: 6000 })
          .catch(() => undefined);
      } catch (navError) {
        const errorMessage =
          navError instanceof Error ? navError.message : String(navError);

        const failedSnapshot = {
          url: listing.websiteUrl,
          finalUrl: page.url() || listing.websiteUrl,
          statusCode,
          error: errorMessage.slice(0, 400),
          auditedAt: new Date().toISOString(),
          durationMs: Date.now() - startedAt,
        };

        const updatedFailedPayload: Record<string, unknown> = {
          ...existingPayload,
          playwrightSnapshot: failedSnapshot,
        };

        return this.prisma.discoveredListing.update({
          where: { id: listing.id },
          data: {
            rawPayload: updatedFailedPayload as Prisma.InputJsonValue,
          },
        });
      }

      const snapshot = await this.collectPageSnapshot(
        page,
        organizationId,
        listing.id,
        listing.websiteUrl,
        statusCode,
        startedAt,
        consoleErrors,
        pageErrors,
        failedRequests,
      );

      const updatedPayload: Record<string, unknown> = {
        ...existingPayload,
        playwrightSnapshot: snapshot,
      };

      return this.prisma.discoveredListing.update({
        where: { id: listing.id },
        data: {
          rawPayload: updatedPayload as Prisma.InputJsonValue,
        },
      });
    } finally {
      await context.close().catch(() => undefined);
    }
  }

  async getListingSnapshot(userId: string, listingId: string) {
    const organizationId = await this.resolveOrganizationId(userId);

    const listing = await this.prisma.discoveredListing.findFirst({
      where: {
        id: listingId,
        organizationId,
      },
      select: {
        id: true,
        businessName: true,
        websiteUrl: true,
        rawPayload: true,
      },
    });

    if (!listing) {
      throw new NotFoundException('Discovered listing not found');
    }

    const payload =
      listing.rawPayload && typeof listing.rawPayload === 'object'
        ? (listing.rawPayload as Record<string, unknown>)
        : {};

    return {
      listingId: listing.id,
      businessName: listing.businessName,
      websiteUrl: listing.websiteUrl,
      isShortlisted: this.isListingShortlisted(listing.rawPayload),
      shortlist: payload.shortlist ?? null,
      playwrightSnapshot: payload.playwrightSnapshot ?? null,
    };
  }

  async runBatchSnapshots(
    userId: string,
    listingIds: string[],
  ): Promise<BatchPlaywrightResponse> {
    const organizationId = await this.resolveOrganizationId(userId);
    const uniqueIds = Array.from(new Set(listingIds.slice(0, 15)));

    const rows = await this.prisma.discoveredListing.findMany({
      where: {
        id: { in: uniqueIds },
        organizationId,
      },
      select: {
        id: true,
        businessName: true,
        websiteUrl: true,
        rawPayload: true,
      },
    });

    const byId = new Map(rows.map((row) => [row.id, row]));
    const orderedListings = uniqueIds
      .map((id) => byId.get(id))
      .filter((row): row is NonNullable<typeof row> => Boolean(row));

    const results: BatchPlaywrightItemResult[] = [];
    let eligibleCount = 0;
    let completedCount = 0;
    let skippedCount = 0;
    let failedCount = 0;

    for (const listing of orderedListings) {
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

      if (!this.isListingShortlisted(listing.rawPayload)) {
        skippedCount++;
        results.push({
          listingId: listing.id,
          businessName: listing.businessName,
          status: 'skipped',
          reason: 'Not shortlisted',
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
          `Batch Playwright snapshot failed for listing ${listing.id}: ${reason}`,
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
      totalRequested: orderedListings.length,
      eligibleCount,
      completedCount,
      skippedCount,
      failedCount,
      results,
    };
  }
}
