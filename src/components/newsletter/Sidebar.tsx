import { Coffee, Code, Lightbulb, ChevronRight, Award, CheckSquare, BarChart3, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Calendar } from "./Calendar";
import { TechTalkGenerator } from "./TechTalkGenerator";
import { useState } from "react";



export function Sidebar() {
  const navigate = useNavigate();
  const [showTechTalk, setShowTechTalk] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="lg:hidden fixed top-20 right-4 z-50 p-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl shadow-custom transition-colors"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Blur Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 backdrop-blur-sm z-40 transition-all duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`w-80 space-y-6 transition-all duration-500 ease-in-out ${
        isMobileMenuOpen 
          ? 'fixed top-0 right-0 h-full bg-primary border-l border-custom z-50 p-4 overflow-y-auto transform translate-x-0 animate-slide-in' 
          : 'fixed top-0 right-0 h-full transform translate-x-full lg:static lg:block lg:transform-none lg:translate-x-0'
      }`}>
      <div className="bg-primary border border-custom p-6 rounded-xl shadow-custom">
        <h3 className="text-lg font-semibold text-primary mb-4">Quick Actions</h3>
        <div className="space-y-2">
          <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-secondary text-secondary transition-all duration-200 group">
            <div className="flex items-center gap-3">
              <Coffee className="w-5 h-5 text-orange-primary" />
              <span className="font-medium">Coffee Chat Signup</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          
          <button 
            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-secondary text-secondary transition-all duration-200 group"
            onClick={() => {
              setShowTechTalk(true);
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <Code className="w-5 h-5 text-purple-primary" />
              <span className="font-medium">Tech Talk Ideas</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          
          <button 
            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-secondary text-secondary transition-all duration-200 group"
            onClick={() => {
              navigate('/feedback');
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <Lightbulb className="w-5 h-5 text-orange-primary" />
              <span className="font-medium">Submit Feedback</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          
          <button 
            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-secondary text-secondary transition-all duration-200 group"
            onClick={() => {
              navigate('/task-manager');
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <CheckSquare className="w-5 h-5 text-purple-primary" />
              <span className="font-medium">Task Manager</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          
          <button 
            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-secondary text-secondary transition-all duration-200 group"
            onClick={() => {
              navigate('/survey');
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-orange-primary" />
              <span className="font-medium">Employee Survey</span>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>
      </div>

      <div className="bg-primary border border-custom p-6 rounded-xl shadow-custom">
        <h3 className="text-lg font-semibold text-primary mb-4">Trending This Week</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-orange-primary bg-orange-light px-3 py-1 rounded-full">
              #AI-Integration
            </span>
            <span className="text-xs font-bold text-white bg-red-500 px-2 py-1 rounded-full">
              Hot
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-purple-primary bg-purple-light px-3 py-1 rounded-full">
              #Performance
            </span>
            <span className="text-xs text-muted">24 posts</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-orange-primary bg-orange-light px-3 py-1 rounded-full">
              #CustomerSuccess
            </span>
            <span className="text-xs text-muted">18 posts</span>
          </div>
        </div>
      </div>

      <Calendar />

      <div className="bg-primary border border-custom p-6 rounded-xl shadow-custom">
        <h3 className="text-lg font-semibold text-primary mb-4">Recent Achievements</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-light rounded-xl">
              <Award className="w-5 h-5 text-orange-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-primary">Platform Uptime: 99.9%</p>
              <p className="text-xs text-muted">Engineering Team</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-light rounded-xl">
              <Award className="w-5 h-5 text-purple-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-primary">Customer Satisfaction: 4.8/5</p>
              <p className="text-xs text-muted">Support Team</p>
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
