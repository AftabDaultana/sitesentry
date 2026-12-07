import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DiscoverySourceType } from '../../generated/prisma/client.js';

export interface DiscoverySearchInput {
  query: string;
  niche?: string | null;
  location?: string | null;
  maxResults: number;
}

export interface DiscoveredCandidate {
  businessName: string;
  websiteUrl: string;
  sourceType: DiscoverySourceType;
  sourceName?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  rating?: number;
  reviewCount?: number;
  rawPayload?: Record<string, unknown>;
}

export interface DiscoveryProvider {
  discover(input: DiscoverySearchInput): Promise<DiscoveredCandidate[]>;
}

interface SearxngResultItem {
  title?: string;
  url?: string;
  content?: string;
  engine?: string;
  engines?: string[];
  [key: string]: unknown;
}

interface SearxngSearchResponse {
  query?: string;
  results?: SearxngResultItem[];
}

@Injectable()
export class SearxngDiscoveryProvider implements DiscoveryProvider {
  private readonly logger = new Logger(SearxngDiscoveryProvider.name);
  private readonly baseUrl: string;
  private readonly timeoutMs = 15_000;
  private readonly maxPages = 5;

  constructor(private readonly configService: ConfigService) {
    const configuredUrl =
      this.configService.get<string>('SEARXNG_BASE_URL') ||
      'http://localhost:8080';
    this.baseUrl = configuredUrl.replace(/\/+$/, '');
  }

  async discover(input: DiscoverySearchInput): Promise<DiscoveredCandidate[]> {
    const searchQuery = this.buildSearchQuery(input);
    const candidates: DiscoveredCandidate[] = [];
    const seenUrls = new Set<string>();

    for (let page = 1; page <= this.maxPages; page++) {
      if (candidates.length >= input.maxResults) {
        break;
      }

      const items = await this.fetchPage(searchQuery, page);
      if (items.length === 0) {
        break;
      }

      for (const item of items) {
        if (candidates.length >= input.maxResults) {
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
          city: input.location?.trim() || undefined,
          rawPayload: item as Record<string, unknown>,
        });
      }
    }

    return candidates;
  }

  private buildSearchQuery(input: DiscoverySearchInput): string {
    return [input.query, input.niche, input.location]
      .map((part) => part?.trim())
      .filter((part): part is string => Boolean(part))
      .join(' ');
  }

  private async fetchPage(
    searchQuery: string,
    page: number,
  ): Promise<SearxngResultItem[]> {
    const url = new URL(`${this.baseUrl}/search`);
    url.searchParams.set('q', searchQuery);
    url.searchParams.set('format', 'json');
    url.searchParams.set('pageno', String(page));

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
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
      this.logger.error(
        `Failed querying SearXNG (query="${searchQuery}", page=${page})`,
        error instanceof Error ? error.stack : String(error),
      );
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  private extractBusinessName(
    title: string | undefined,
    fallbackUrl: string,
  ): string {
    const cleaned = title?.trim();
    if (cleaned) {
      return cleaned.slice(0, 255);
    }

    try {
      return new URL(fallbackUrl).hostname.replace(/^www\./, '');
    } catch {
      return fallbackUrl.slice(0, 255);
    }
  }
}
