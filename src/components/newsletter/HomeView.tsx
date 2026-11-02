
import { Header } from "./Header";
import { StatsGrid } from "./StatsGrid";
import { MainContent } from "./MainContent";
import { Sidebar } from "./Sidebar";
import { TipCharacter } from "./TipCharacter";
import { Footer } from "../Footer";
import ThemeWrapper from "../ThemeWrapper";
import "../../styles/tailwindcss.css"
import type { Newsletter, StatItem, ViewType, AccountSettings } from "../../types/newsletter";

interface HomeViewProps {
  newsletters: Newsletter[];
  likedPosts: Set<string>;
  bookmarkedPosts: Set<string>;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  viewArticle: (articleId: string) => void;
  setCurrentView: (view: ViewType) => void;
  stats: StatItem[];
  showProfile: boolean;
  setShowProfile: (show: boolean) => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleShare: (newsletter: Newsletter) => void;
}



export function HomeView({
  newsletters,
  likedPosts,
  bookmarkedPosts,
  toggleLike,
  toggleBookmark,
  viewArticle,
  
  stats,
  showProfile,
  setShowProfile,
  accountSettings,
  setAccountSettings,
  searchQuery,
  setSearchQuery,
  handleShare
}: HomeViewProps) {

  return (
    <ThemeWrapper>
      <div className="min-h-screen flex flex-col">
        <Header
          showProfile={showProfile}
          setShowProfile={setShowProfile}
          accountSettings={accountSettings}
          setAccountSettings={setAccountSettings}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        
        <TipCharacter />

        <main className="app-container app-page flex-1">
          <StatsGrid stats={stats} />

          <div className="flex items-start gap-6 xl:gap-8">
            <MainContent
              newsletters={newsletters}
              likedPosts={likedPosts}
              bookmarkedPosts={bookmarkedPosts}
              toggleLike={toggleLike}
              toggleBookmark={toggleBookmark}
              viewArticle={viewArticle}
              searchQuery={searchQuery}
              handleShare={handleShare}
            />

            <Sidebar />
          </div>
        </main>
        
        <Footer />
      </div>
    </ThemeWrapper>
  );
}
