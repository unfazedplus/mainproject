import { pwaManager } from './pwa';

type OfflinePostInput = Record<string, unknown>;

interface OfflinePost extends OfflinePostInput {
  id: string;
  isOffline: true;
  createdAt: string;
}

interface OfflineComment {
  postId: string;
  comment: string;
  id: string;
  author: string;
  date: string;
  isOffline: true;
}

// Enhanced storage with offline capabilities
export class OfflineStorage {
  private static instance: OfflineStorage;
  
  static getInstance(): OfflineStorage {
    if (!OfflineStorage.instance) {
      OfflineStorage.instance = new OfflineStorage();
    }
    return OfflineStorage.instance;
  }

  // Store action for offline sync
  async storeOfflineAction(type: string, data: unknown): Promise<void> {
    if (!pwaManager.isOnline()) {
      await pwaManager.storeOfflineAction({
        type,
        data,
        timestamp: new Date().toISOString()
      });
    }
  }

  // Handle offline post creation
  async createPostOffline(postData: OfflinePostInput): Promise<void> {
    await this.storeOfflineAction('CREATE_POST', postData);
    
    // Store in local cache
    const offlinePosts = this.getOfflinePosts();
    offlinePosts.push({
      ...postData,
      id: `offline_${Date.now()}`,
      isOffline: true,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('offlinePosts', JSON.stringify(offlinePosts));
  }

  // Handle offline comments
  async addCommentOffline(postId: string, comment: string): Promise<void> {
    await this.storeOfflineAction('ADD_COMMENT', { postId, comment });
    
    const offlineComments = this.getOfflineComments();
    offlineComments.push({
      postId,
      comment,
      id: `offline_${Date.now()}`,
      author: 'You',
      date: 'Pending sync...',
      isOffline: true
    });
    localStorage.setItem('offlineComments', JSON.stringify(offlineComments));
  }

  // Handle offline likes
  async toggleLikeOffline(postId: string, isLiked: boolean): Promise<void> {
    await this.storeOfflineAction('TOGGLE_LIKE', { postId, isLiked });
  }

  getOfflinePosts(): OfflinePost[] {
    try {
      return JSON.parse(localStorage.getItem('offlinePosts') || '[]') as OfflinePost[];
    } catch {
      return [];
    }
  }

  getOfflineComments(): OfflineComment[] {
    try {
      return JSON.parse(localStorage.getItem('offlineComments') || '[]') as OfflineComment[];
    } catch {
      return [];
    }
  }

  // Clear offline data after successful sync
  clearOfflineData(): void {
    localStorage.removeItem('offlinePosts');
    localStorage.removeItem('offlineComments');
    pwaManager.clearOfflineActions();
  }

  // Get pending sync count
  getPendingSyncCount(): number {
    const actions = pwaManager.getOfflineActions();
    const posts = this.getOfflinePosts();
    const comments = this.getOfflineComments();
    return actions.length + posts.length + comments.length;
  }
}

export const offlineStorage = OfflineStorage.getInstance();
