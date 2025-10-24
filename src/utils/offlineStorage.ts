import { pwaManager } from './pwa';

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
  async storeOfflineAction(type: string, data: any): Promise<void> {
    if (!pwaManager.isOnline()) {
      await pwaManager.storeOfflineAction({
        type,
        data,
        timestamp: new Date().toISOString()
      });
    }
  }

  // Handle offline post creation
  async createPostOffline(postData: any): Promise<void> {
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
  async addCommentOffline(postId: number, comment: string): Promise<void> {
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
  async toggleLikeOffline(postId: number, isLiked: boolean): Promise<void> {
    await this.storeOfflineAction('TOGGLE_LIKE', { postId, isLiked });
  }

  getOfflinePosts(): any[] {
    try {
      return JSON.parse(localStorage.getItem('offlinePosts') || '[]');
    } catch {
      return [];
    }
  }

  getOfflineComments(): any[] {
    try {
      return JSON.parse(localStorage.getItem('offlineComments') || '[]');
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