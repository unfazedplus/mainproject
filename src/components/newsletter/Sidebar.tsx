import { Coffee, Code, Lightbulb, ChevronRight, Award, CheckSquare, BarChart3, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Calendar } from "./Calendar";
import { TechTalkGenerator } from "./TechTalkGenerator";
import { useState } from "react";

export function Sidebar() {
  const navigate = useNavigate();
  const [showTechTalk, setShowTechTalk] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const sidebarClasses = isMobileMenuOpen
    ? "w-[min(20rem,88vw)] space-y-3 fixed top-0 right-0 h-full bg-surface border-l border-line z-50 p-3 overflow-y-auto animate-slide-in lg:static lg:block lg:h-auto lg:w-80 lg:p-0 lg:border-0 lg:shadow-none lg:z-auto lg:animate-none lg:overflow-visible lg:space-y-4"
    : "hidden lg:block lg:static w-80 shrink-0 space-y-4";

  return (
    <>
      <button
        className="icon-button fixed bottom-5 right-4 z-50 border-orange-500 bg-orange-500 text-white shadow-lg hover:bg-orange-600 lg:hidden"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-all duration-300 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className={sidebarClasses}>
      <div className="app-card p-4 lg:p-5">
        <h3 className="mb-3 text-base font-semibold text-ink lg:mb-4 lg:text-lg">Quick Actions</h3>
        <div className="space-y-2">
          <button className="group flex w-full items-center justify-between rounded-xl p-2.5 text-sm text-ink-secondary transition-all duration-200 hover:bg-surface-secondary lg:p-3 lg:text-base">
            <div className="flex items-center gap-3">
              <Coffee className="w-5 h-5 text-orange-500" />
              <span className="font-medium">Coffee Chat Signup</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>

          <button
            className="group flex w-full items-center justify-between rounded-xl p-2.5 text-sm text-ink-secondary transition-all duration-200 hover:bg-surface-secondary lg:p-3 lg:text-base"
            onClick={() => {
              setShowTechTalk(true);
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <Code className="w-5 h-5 text-teal-500" />
              <span className="font-medium">Tech Talk Ideas</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>

          <button
            className="group flex w-full items-center justify-between rounded-xl p-2.5 text-sm text-ink-secondary transition-all duration-200 hover:bg-surface-secondary lg:p-3 lg:text-base"
            onClick={() => {
              navigate('/feedback');
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <Lightbulb className="w-5 h-5 text-orange-500" />
              <span className="font-medium">Submit Feedback</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>

          <button
            className="group flex w-full items-center justify-between rounded-xl p-2.5 text-sm text-ink-secondary transition-all duration-200 hover:bg-surface-secondary lg:p-3 lg:text-base"
            onClick={() => {
              navigate('/task-manager');
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <CheckSquare className="w-5 h-5 text-teal-500" />
              <span className="font-medium">Task Manager</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>

          <button
            className="group flex w-full items-center justify-between rounded-xl p-2.5 text-sm text-ink-secondary transition-all duration-200 hover:bg-surface-secondary lg:p-3 lg:text-base"
            onClick={() => {
              navigate('/survey');
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-orange-500" />
              <span className="font-medium">Employee Survey</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>
      </div>

      <div className="app-card p-4 lg:p-5">
        <h3 className="mb-3 text-base font-semibold text-ink lg:mb-4 lg:text-lg">Trending This Week</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-orange-500 bg-orange-100 px-3 py-1 rounded-full">
              #AI-Integration
            </span>
            <span className="text-xs font-bold text-white bg-red-500 px-2 py-1 rounded-full">
              Hot
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-teal-500 bg-teal-100 px-3 py-1 rounded-full">
              #Performance
            </span>
            <span className="text-xs text-ink-muted">24 posts</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-orange-500 bg-orange-100 px-3 py-1 rounded-full">
              #CustomerSuccess
            </span>
            <span className="text-xs text-ink-muted">18 posts</span>
          </div>
        </div>
      </div>

      <Calendar />

      <div className="app-card p-4 lg:p-5">
        <h3 className="mb-3 text-base font-semibold text-ink lg:mb-4 lg:text-lg">Recent Achievements</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-xl">
              <Award className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-ink">Platform Uptime: 99.9%</p>
              <p className="text-xs text-ink-muted">Engineering Team</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-100 rounded-xl">
              <Award className="w-5 h-5 text-teal-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-ink">Customer Satisfaction: 4.8/5</p>
              <p className="text-xs text-ink-muted">Support Team</p>
            </div>
          </div>
        </div>
      </div>

      <TechTalkGenerator
        isOpen={showTechTalk}
        onClose={() => setShowTechTalk(false)}
      />
      </div>
    </>
  );
}

export default Sidebar;
