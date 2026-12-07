import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DiscoverySourceType } from '../../generated/prisma/index.js';
import { DiscoveredCandidate } from '../campaigns.service.js';

export interface DiscoverySearchParams {
  query: string;
  location?: string | null;
  niche?: string | null;
  maxResults: number;
}

export interface DiscoveryProvider {
  search(params: DiscoverySearchParams): Promise<DiscoveredCandidate[]>;
}

interface SearxngResultItem {
  url?: string;
  title?: string;
  content?: string;
  engine?: string;
  engines?: string[];
}

interface SearxngSearchResponse {
  results?: SearxngResultItem[];
}

@Injectable()
export class SearxngDiscoveryProvider implements DiscoveryProvider {
  private readonly logger = new Logger(SearxngDiscoveryProvider.name);
  private readonly baseUrl: string;
  private readonly requestTimeoutMs: number;
  private readonly maxPages = 3;
  private readonly pageDelayMs = 1500;

  constructor(private readonly configService: ConfigService) {
    this.baseUrl = (
      this.configService.get<string>('SEARXNG_BASE_URL') ||
      'http://localhost:8080'
    ).replace(/\/+$/, '');

    this.requestTimeoutMs = Number(
      this.configService.get<string>('SEARXNG_TIMEOUT_MS') || 15000,
    );
  }

  async search(params: DiscoverySearchParams): Promise<DiscoveredCandidate[]> {
    const query = this.buildSearchQuery(params);
    const candidates: DiscoveredCandidate[] = [];
    const seenUrls = new Set<string>();

    for (let page = 1; page <= this.maxPages; page++) {
      if (candidates.length >= params.maxResults) {
        break;
      }

      if (page > 1) {
        await this.sleep(this.pageDelayMs);
      }

      const items = await this.fetchPage(query, page);
      if (items.length === 0) {
        break;
      }

      for (const item of items) {
        if (candidates.length >= params.maxResults) {
          break;
        }

        const rawUrl = item.url?.trim();
        if (!rawUrl || seenUrls.has(rawUrl)) {
          continue;
        }

        seenUrls.add(rawUrl);

        candidates.push({
          businessName: this.extractBusinessName(item.title, rawUrl),
          websiteUrl: rawUrl,
          sourceType: DiscoverySourceType.SEARCH_ENGINE,
          sourceName: item.engine || item.engines?.[0] || 'searxng',
          email: this.extractEmailFromText(item.content),
          rawPayload: item,
        });
      }
    }

    return candidates;
  }

  private async fetchPage(
    query: string,
    page: number,
  ): Promise<SearxngResultItem[]> {
    const url = new URL(`${this.baseUrl}/search`);
    url.searchParams.set('q', query);
    url.searchParams.set('format', 'json');
    url.searchParams.set('pageno', String(page));

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      this.requestTimeoutMs,
    );

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(
          `SearXNG request failed with status ${response.status} ${response.statusText}`,
        );
      }

      const data = (await response.json()) as SearxngSearchResponse;
      return Array.isArray(data.results) ? data.results : [];
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown SearXNG error';
      this.logger.error(
        `SearXNG fetch failed for "${query}" (page ${page}): ${message}`,
      );
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private buildSearchQuery(params: {
    query: string;
    location?: string | null;
    niche?: string | null;
  }): string {
    const query = params.query.trim();
    const niche = params.niche?.trim();
    const location = params.location?.trim();

    const parts = [query];

    if (niche && !query.toLowerCase().includes(niche.toLowerCase())) {
      parts.push(niche);
    }

    if (location && !query.toLowerCase().includes(location.toLowerCase())) {
      parts.push(location);
    }

    return parts.filter(Boolean).join(' ');
  }

  private extractBusinessName(
    title: string | undefined,
    fallbackUrl: string,
  ): string {
    if (title?.trim()) {
      return title.split(/\s+[|\-–—:]\s+/)[0]?.trim() || title.trim();
    }

    try {
      return new URL(fallbackUrl).hostname.replace(/^www\./i, '');
    } catch {
      return fallbackUrl;
    }
  }

  private extractEmailFromText(text?: string): string | null {
    if (!text) {
      return null;
    }

    const match = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    if (!match) {
      return null;
    }

    const candidate = match[0].trim().toLowerCase();
    if (/\.(png|jpg|jpeg|gif|svg|webp)$/i.test(candidate)) {
      return null;
    }

    return candidate;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
