import React from 'react';
import { 
  Compass, 
  Users, 
  Briefcase, 
  TrendingUp, 
  Bot, 
  SlidersHorizontal,
  Bell,
  Sun,
  Moon,
  LogOut,
  Presentation
} from 'lucide-react';
import { StudentProfile } from '../types';

interface NavbarProps {
  activeTab: 'roadmap' | 'network' | 'internships' | 'progress' | 'presentation';
  setActiveTab: (tab: 'roadmap' | 'network' | 'internships' | 'progress' | 'presentation') => void;
  profile: StudentProfile;
  onOpenProfile: () => void;
  onToggleAIChat: () => void;
  isAIChatOpen: boolean;
  overallReadiness: number;
  unreadNotificationCount?: number;
  onToggleNotifications?: () => void;
  isNotificationsOpen?: boolean;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  profile,
  onOpenProfile,
  onToggleAIChat,
  isAIChatOpen,
  overallReadiness,
  unreadNotificationCount = 0,
  onToggleNotifications,
  isNotificationsOpen = false,
  isDarkMode = false,
  onToggleDarkMode,
  onLogout
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#f8f7f4]/95 backdrop-blur-md border-b border-[rgba(26,26,28,0.08)] text-[#1a1a1c] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo - Variation 3 font and style */}
          <div className="flex items-center space-x-6">
            <div 
              className="brand-editorial cursor-pointer select-none text-[#1a1a1c] hover:opacity-80 transition-opacity" 
              onClick={() => setActiveTab('roadmap')}
            >
              Ascent.
            </div>

            {/* Streak Chip from Variation 3 */}
            <div 
              onClick={() => setActiveTab('progress')}
              className="streak-chip-editorial cursor-pointer hover:shadow-sm transition-all hidden sm:inline-flex"
              title="Click to view daily progress and streaks"
            >
              <span className="text-amber-600 text-sm">✦</span>
              <span>{profile.streakDays || 9} Day Streak</span>
            </div>
          </div>

          {/* Navigation Pill Container from Variation 3 */}
          <nav className="hidden md:flex items-center bg-black/[0.04] p-1 rounded-full border border-black/[0.04]">
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeTab === 'roadmap'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              Roadmap
            </button>

            <button
              onClick={() => setActiveTab('network')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeTab === 'network'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              Mentors &amp; Network
            </button>

            <button
              onClick={() => setActiveTab('internships')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeTab === 'internships'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              Internships
            </button>

            <button
              onClick={() => setActiveTab('progress')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'progress'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              <span>Track Progress</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                {overallReadiness}%
              </span>
            </button>

            <button
              onClick={() => setActiveTab('presentation')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 border ${
                activeTab === 'presentation'
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                  : 'bg-amber-50/80 hover:bg-amber-100 text-amber-900 border-amber-200/80'
              }`}
              title="Hackathon Presentation Slide Deck"
            >
              <Presentation className="w-3.5 h-3.5 text-current" />
              <span>Pitch Slide</span>
            </button>
          </nav>

          {/* User Profile Chip from Variation 3 */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Dark Mode Toggle Button */}
            {onToggleDarkMode && (
              <button
                type="button"
                onClick={onToggleDarkMode}
                className="p-2 rounded-full border border-black/[0.08] bg-white hover:bg-black/[0.03] text-[#1a1a1c] transition-all shadow-2xs group"
                title={isDarkMode ? 'Switch to Warm Editorial Light Mode' : 'Switch to Focused Night Dark Mode'}
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
                ) : (
                  <Moon className="w-4 h-4 text-[#1a1a1c] group-hover:-rotate-12 transition-transform" />
                )}
              </button>
            )}

            {/* Notification Bell Button */}
            <button
              type="button"
              onClick={onToggleNotifications}
              className={`relative p-2 rounded-full border transition-all ${
                isNotificationsOpen
                  ? 'bg-[#5c4ad1] text-white border-[#5c4ad1] shadow-xs'
                  : 'bg-white hover:bg-black/[0.03] text-[#1a1a1c] border-black/[0.08]'
              }`}
              title="Notifications & Daily Progress Alerts"
            >
              <Bell className={`w-4 h-4 ${isNotificationsOpen ? 'text-white' : 'text-[#1a1a1c]'}`} />
              {unreadNotificationCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-rose-600 text-[9px] font-bold text-white shadow-xs animate-bounce">
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            {/* AI Advisor Button */}
            <button
              onClick={onToggleAIChat}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                isAIChatOpen
                  ? 'bg-[#5c4ad1] text-white border-[#5c4ad1] shadow-md shadow-[#5c4ad1]/20'
                  : 'bg-white hover:bg-black/[0.03] text-[#1a1a1c] border-black/[0.08]'
              }`}
              title="Chat with your personal AI Career Mentor"
            >
              <Bot className={`w-3.5 h-3.5 ${isAIChatOpen ? 'text-white' : 'text-[#5c4ad1]'}`} />
              <span className="hidden sm:inline">AI Mentor</span>
            </button>

            {/* Profile Trigger */}
            <button
              type="button"
              onClick={onOpenProfile}
              className="flex items-center space-x-3 cursor-pointer group text-left p-1 rounded-xl hover:bg-black/[0.03] transition-colors"
              title="Click to edit your name, email, avatar, and career credentials"
            >
              <div className="text-right hidden sm:block">
                <div className="font-semibold text-xs text-[#1a1a1c] group-hover:text-[#5c4ad1] transition-colors flex items-center justify-end gap-1">
                  <span>{profile.name}</span>
                  <SlidersHorizontal className="w-3 h-3 text-[#66666e] group-hover:text-[#5c4ad1]" />
                </div>
                <div className="font-mono-tag text-[#66666e] text-[10px]">
                  {profile.targetRole || 'Set Up Profile →'}
                </div>
              </div>

              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-black/5 group-hover:ring-[#5c4ad1]/40 transition-all shadow-2xs"
              />
            </button>

            {/* Logout Button (Requirement 8) */}
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="p-2 rounded-xl text-[#66666e] hover:text-rose-600 hover:bg-rose-50 border border-black/[0.08] hover:border-rose-200 transition-all shadow-2xs"
                title="Log out of AscentAI"
                aria-label="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden flex items-center justify-around py-2 border-t border-[rgba(26,26,28,0.08)] bg-white px-2">
        <button
          onClick={() => setActiveTab('roadmap')}
          className={`flex flex-col items-center space-y-0.5 py-1 px-2 text-xs font-medium ${
            activeTab === 'roadmap' ? 'text-[#5c4ad1] font-semibold' : 'text-[#66666e]'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <button
          onClick={() => setActiveTab('network')}
          className={`flex flex-col items-center space-y-0.5 py-1 px-2 text-xs font-medium ${
            activeTab === 'network' ? 'text-[#5c4ad1] font-semibold' : 'text-[#66666e]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Network</span>
        </button>
        <button
          onClick={() => setActiveTab('internships')}
          className={`flex flex-col items-center space-y-0.5 py-1 px-2 text-xs font-medium ${
            activeTab === 'internships' ? 'text-[#5c4ad1] font-semibold' : 'text-[#66666e]'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Internships</span>
        </button>
        <button
          onClick={() => setActiveTab('progress')}
          className={`flex flex-col items-center space-y-0.5 py-1 px-2 text-xs font-medium ${
            activeTab === 'progress' ? 'text-[#5c4ad1] font-semibold' : 'text-[#66666e]'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Track</span>
        </button>
        <button
          onClick={() => setActiveTab('presentation')}
          className={`flex flex-col items-center space-y-0.5 py-1 px-2 text-xs font-medium ${
            activeTab === 'presentation' ? 'text-amber-600 font-semibold' : 'text-[#66666e]'
          }`}
        >
          <Presentation className="w-4 h-4" />
          <span>Slide</span>
        </button>
        {onLogout && (
          <button
            onClick={onLogout}
            className="flex flex-col items-center space-y-0.5 py-1 px-2 text-xs font-medium text-rose-600 hover:text-rose-700"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        )}
      </div>
    </header>
  );
};
