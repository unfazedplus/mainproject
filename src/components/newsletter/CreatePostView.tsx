import { User, Upload, X } from "lucide-react";
import type { NewPostData, AccountSettings } from "../../types/newsletter";
import { ThemeToggle } from "../ThemeToggle";
import { ImageUpload } from "./ImageUpload";
import { Logo } from "../Logo";
import ThemeWrapper from "../ThemeWrapper";

interface CreatePostViewProps {
  newPost: NewPostData;
  setNewPost: (post: NewPostData) => void;
  handleCreatePost: (e: React.FormEvent) => void;
  setCurrentView: (view: "login" | "home" | "article" | "create") => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function CreatePostView({
  newPost,
  setNewPost,
  handleCreatePost,
  setCurrentView,
  accountSettings,
  setAccountSettings
}: CreatePostViewProps) {
  return (
    <ThemeWrapper>
      <header className="sticky top-0 z-50 bg-primary/95 backdrop-blur-md border-b border-custom shadow-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentView("home")} className="flex items-center">
                <Logo className="w-14 h-14" />
              </button>
              <div className="hidden sm:block w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
              <span className="hidden sm:block text-lg font-semibold text-primary">Create New Post</span>
            </div>
            <div className="flex items-center space-x-3">
              <ThemeToggle 
                accountSettings={accountSettings} 
                setAccountSettings={setAccountSettings}
              />
              <div className="w-8 h-8 gradient-orange-purple rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-primary border border-custom rounded-xl p-8 shadow-custom">
          <form onSubmit={handleCreatePost} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Title *
              </label>
              <input
                type="text"
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                className="w-full px-4 py-3 border border-custom rounded-xl bg-secondary text-primary focus:ring-2 focus:ring-orange-primary focus:border-orange-primary transition-all duration-200"
                placeholder="Enter post title"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Category *
              </label>
              <select
                value={newPost.category}
                onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                className="w-full px-4 py-3 border border-custom rounded-xl bg-secondary text-primary focus:ring-2 focus:ring-orange-primary focus:border-orange-primary transition-all duration-200"
                required
              >
                <option value="Product Updates">Product Updates</option>
                <option value="Team News">Team News</option>
                <option value="Customer Stories">Customer Stories</option>
                <option value="Tech Updates">Tech Updates</option>
                <option value="Company News">Company News</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Content *
              </label>
              <textarea
                value={newPost.excerpt}
                onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                className="w-full px-4 py-3 border border-custom rounded-xl bg-secondary text-primary focus:ring-2 focus:ring-orange-primary focus:border-orange-primary transition-all duration-200"
                placeholder="Write your post content here..."
                rows={6}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Tags
              </label>
              <input
                type="text"
                value={newPost.tags}
                onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                className="w-full px-4 py-3 border border-custom rounded-xl bg-secondary text-primary focus:ring-2 focus:ring-purple-primary focus:border-purple-primary transition-all duration-200"
                placeholder="news, update, feature (comma separated)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Images
              </label>
              <ImageUpload
                images={newPost.images}
                onImagesChange={(images) => setNewPost({ ...newPost, images })}
                maxImages={5}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-custom">
              <button
                type="button"
                onClick={() => setCurrentView("home")}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors shadow-custom"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
              <button 
                type="submit" 
                className="flex items-center justify-center gap-2 px-6 py-3 gradient-orange-purple hover:opacity-90 text-white rounded-xl font-medium transition-all duration-200 flex-1 shadow-custom transform hover:scale-105"
              >
                <Upload className="w-4 h-4" />
                Publish Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </ThemeWrapper>
  );
}