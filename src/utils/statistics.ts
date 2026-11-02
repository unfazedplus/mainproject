import type { PlatformStats } from '../types/newsletter';
import { supabase } from './supabase';

interface PlatformStatsRow {
  active_staff: number | string | null;
  newsletter_views: number | string | null;
  discussions: number | string | null;
  engagement_rate: number | string | null;
  published_posts: number | string | null;
}

export const EMPTY_PLATFORM_STATS: PlatformStats = {
  activeStaff: 0,
  newsletterViews: 0,
  discussions: 0,
  engagementRate: 0,
  publishedPosts: 0,
};

function toNumber(value: number | string | null): number {
  const parsedValue = Number(value ?? 0);
  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

export async function fetchPlatformStats(): Promise<PlatformStats | null> {
  const { data, error } = await supabase
    .rpc('get_platform_stats')
    .single();

  if (error) {
    console.warn('Platform statistics could not be loaded:', error.message);
    return null;
  }

  const row = data as PlatformStatsRow;
  return {
    activeStaff: toNumber(row.active_staff),
    newsletterViews: toNumber(row.newsletter_views),
    discussions: toNumber(row.discussions),
    engagementRate: toNumber(row.engagement_rate),
    publishedPosts: toNumber(row.published_posts),
  };
}

export function formatMetric(value: number): string {
  return new Intl.NumberFormat('en', {
    notation: value >= 1000 ? 'compact' : 'standard',
    maximumFractionDigits: 1,
  }).format(value);
}
