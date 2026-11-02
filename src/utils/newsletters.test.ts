import { beforeEach, describe, expect, it, vi } from 'vitest';
import { incrementNewsletterViews } from './newsletters';

const rpcMock = vi.hoisted(() => vi.fn());

vi.mock('./supabase', () => ({
  supabase: {
    rpc: rpcMock,
  },
}));

describe('incrementNewsletterViews', () => {
  beforeEach(() => {
    rpcMock.mockReset();
  });

  it('records only one view for the same article session', async () => {
    rpcMock.mockResolvedValue({ data: 11, error: null });

    await expect(incrementNewsletterViews('session-article')).resolves.toBe(11);
    await expect(incrementNewsletterViews('session-article')).resolves.toBeNull();

    expect(rpcMock).toHaveBeenCalledTimes(1);
    expect(rpcMock).toHaveBeenCalledWith('increment_newsletter_views', {
      target_newsletter_id: 'session-article',
    });
    expect(sessionStorage.getItem('viewed-newsletter:session-article')).toBe('recorded');
  });

  it('allows a retry when recording the first view fails', async () => {
    rpcMock
      .mockResolvedValueOnce({ data: null, error: { message: 'Temporary failure' } })
      .mockResolvedValueOnce({ data: 7, error: null });

    await expect(incrementNewsletterViews('retry-article')).rejects.toThrow('Temporary failure');
    await expect(incrementNewsletterViews('retry-article')).resolves.toBe(7);

    expect(rpcMock).toHaveBeenCalledTimes(2);
  });
});
