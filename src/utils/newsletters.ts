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

export async function createNewsletter(input: {
  title: string;
  content: string;
  category: string;
  tags: string[];
  images: string[];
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
