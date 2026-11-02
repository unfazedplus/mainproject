import { supabase } from './supabase';
import { formatNewsletterDate } from './dateFormatter';
import type { Newsletter } from '../types/newsletter';

interface NewsletterRow {
  id: string;
  title: string;
  author_name?: string | null;
  author_role?: string | null;
  created_at: string;
  category?: string | null;
  content: string;
  likes?: number | null;
  views?: number | null;
  tags?: string[] | null;
  image?: string | null;
  images?: string[] | null;
  published?: boolean;
  author_id?: string;
}

const viewedNewsletterIds = new Set<string>();

export interface NewsletterContentInput {
  title: string;
  content: string;
  category: string;
  tags: string[];
  images: string[];
}

function getSessionMarker(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function setSessionMarker(key: string, value: string): boolean {
  try {
    sessionStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function removeSessionMarker(key: string): boolean {
  try {
    sessionStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

function mapNewsletterRow(row: NewsletterRow): Newsletter {
  return {
    id: row.id,
    title: row.title,
    author: row.author_name || 'Unknown',
    role: row.author_role || 'Staff Member',
    date: formatNewsletterDate(row.created_at),
    createdAt: row.created_at,
    category: row.category || 'Company News',
    excerpt: row.content,
    likes: row.likes || 0,
    comments: 0,
    views: row.views || 0,
    tags: row.tags || [],
    image: row.image || '/api/placeholder/400/200',
    images: row.images || [],
    commentsList: [],
    published: row.published,
    authorId: row.author_id,
  };
}

export async function fetchNewsletters(): Promise<Newsletter[]> {
  const { data, error } = await supabase
    .from('newsletters')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to fetch newsletters:', error);
    return [];
  }

  return (data || []).map(mapNewsletterRow);
}

export async function createNewsletter(input: NewsletterContentInput & {
  authorId: string;
  authorName: string;
  authorRole: string;
}): Promise<Newsletter | null> {
  const { data, error } = await supabase
    .from('newsletters')
    .insert({
      title: input.title,
      content: input.content,
      category: input.category,
      tags: input.tags,
      images: input.images,
      image: input.images.length > 0 ? input.images[0] : '/api/placeholder/400/200',
      author_id: input.authorId,
      author_name: input.authorName,
      author_role: input.authorRole,
      published: true,
    })
    .select()
    .single();

  if (error) {
    console.error('Failed to create newsletter:', error);
    return null;
  }

  return mapNewsletterRow(data);
}

export async function updateNewsletter(
  newsletterId: string,
  input: NewsletterContentInput,
): Promise<Newsletter | null> {
  const { data, error } = await supabase
    .from('newsletters')
    .update({
      title: input.title,
      content: input.content,
      category: input.category,
      tags: input.tags,
      images: input.images,
      image: input.images.length > 0 ? input.images[0] : '/api/placeholder/400/200',
    })
    .eq('id', newsletterId)
    .select()
    .single();

  if (error) {
    console.error('Failed to update newsletter:', error);
    return null;
  }

  return mapNewsletterRow(data);
}

export async function deleteNewsletter(newsletterId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('newsletters')
    .delete()
    .eq('id', newsletterId)
    .select('id');

  if (error) {
    console.error('Failed to delete newsletter:', error);
    return false;
  }

  return (data || []).length === 1;
}

export async function incrementNewsletterViews(newsletterId: string): Promise<number | null> {
  const sessionKey = `viewed-newsletter:${newsletterId}`;

  if (viewedNewsletterIds.has(newsletterId) || getSessionMarker(sessionKey)) return null;
  viewedNewsletterIds.add(newsletterId);
  setSessionMarker(sessionKey, 'pending');

  const { data, error } = await supabase.rpc('increment_newsletter_views', {
    target_newsletter_id: newsletterId,
  });

  if (error) {
    viewedNewsletterIds.delete(newsletterId);
    removeSessionMarker(sessionKey);
    throw new Error(`Could not record this article view: ${error.message}`);
  }

  setSessionMarker(sessionKey, 'recorded');

  const updatedViews = Number(data);
  return Number.isFinite(updatedViews) ? updatedViews : null;
}
