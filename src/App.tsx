import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProfileModal } from './components/ProfileModal';
import { RoadmapView } from './components/RoadmapView';
import { NetworkingView } from './components/NetworkingView';
import { InternshipsView } from './components/InternshipsView';
import { ProgressTrackerView } from './components/ProgressTrackerView';
import { TechnicalPresentationSlide } from './components/TechnicalPresentationSlide';
import { MentorshipModal } from './components/MentorshipModal';
import { AICareerChat } from './components/AICareerChat';
import { NotificationCenter } from './components/NotificationCenter';
import { DailyProgressReminderBanner } from './components/DailyProgressReminderBanner';
import { LogStudySessionModal } from './components/LogStudySessionModal';
import { AuthScreen } from './components/AuthScreen';
import { AITaskExplainerModal } from './components/AITaskExplainerModal';
import { 
  INITIAL_STUDENT_PROFILE, 
  INITIAL_ROADMAP, 
  MOCK_CONNECTIONS, 
  INITIAL_INTERNSHIPS, 
  INITIAL_STUDY_CIRCLES, 
  INITIAL_SESSIONS, 
  INITIAL_ACHIEVEMENTS 
} from './data/mockData';
import { 
  StudentProfile, 
  CareerRoadmap, 
  NetworkConnection, 
  InternshipOpportunity, 
  StudyCircle, 
  MentorshipSession, 
  AchievementBadge,
  ApplicationStatus,
  AppNotification,
  NotificationSettings,
  AuthUser
} from './types';
import { generateRoadmapAPI, triggerConfetti } from './services/api';
import { 
  getActiveSessionUser, 
  setActiveSessionUser, 
  loadUserProfileForUser, 
  saveUserProfileForUser,
  loadUserRoadmapForUser,
  saveUserRoadmapForUser
} from './services/auth';

const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  dailyReminderEnabled: true,
  reminderTime: '20:00',
  browserPushEnabled: false,
  soundAlerts: true
};

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-welcome',
    type: 'system',
    title: 'Welcome to Ascent Career Network',
    message: 'Your personal employability scorecard and AI curriculum are ready. Review phase goals and explore mentors.',
    timestamp: 'Yesterday',
    read: true
  },
  {
    id: 'notif-milestone-start',
    type: 'milestone',
    title: 'Study Streak Active',
    message: 'Great momentum! You are currently maintaining an active learning streak.',
    timestamp: '2 days ago',
    read: true
  }
];

export default function App() {
  // Authentication session state (Requirement 1 & 3)
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    return getActiveSessionUser();
  });

  // Local storage persisted state - scoped to authenticated user (Requirement 5)
  const [profile, setProfile] = useState<StudentProfile>(() => {
    const active = getActiveSessionUser();
    if (active) {
      const p = loadUserProfileForUser(active);
      if (p.name === 'Vedanshi Rathod') {
        p.name = 'Mr Bean';
      }
      return p;
    }
    const saved = localStorage.getItem('ascent_student_profile');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved); 
        if (parsed.name === 'Vedanshi Rathod') {
          parsed.name = 'Mr Bean';
        }
        return parsed;
      } catch (e) { /* ignore */ }
    }
    return INITIAL_STUDENT_PROFILE;
  });

  const [roadmap, setRoadmap] = useState<CareerRoadmap>(() => {
    const active = getActiveSessionUser();
    if (active) {
      return loadUserRoadmapForUser(active);
    }
    const saved = localStorage.getItem('ascent_career_roadmap');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_ROADMAP;
  });

  const [connections, setConnections] = useState<NetworkConnection[]>(() => {
    const saved = localStorage.getItem('ascent_connections');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return MOCK_CONNECTIONS;
  });

  const [internships, setInternships] = useState<InternshipOpportunity[]>(() => {
    const saved = localStorage.getItem('ascent_internships');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_INTERNSHIPS;
  });

  const [studyCircles, setStudyCircles] = useState<StudyCircle[]>(() => {
    const saved = localStorage.getItem('ascent_study_circles');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_STUDY_CIRCLES;
  });

  const [sessions, setSessions] = useState<MentorshipSession[]>(() => {
    const saved = localStorage.getItem('ascent_sessions');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_SESSIONS;
  });

  const [badges, setBadges] = useState<AchievementBadge[]>(() => {
    const saved = localStorage.getItem('ascent_badges');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_ACHIEVEMENTS;
  });

  // Notifications State & Settings
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('ascent_notifications');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_NOTIFICATIONS;
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(() => {
    const saved = localStorage.getItem('ascent_notification_settings');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return DEFAULT_NOTIFICATION_SETTINGS;
  });

  // UI Navigation & Modals
  const [activeTab, setActiveTab] = useState<'roadmap' | 'network' | 'internships' | 'progress' | 'presentation'>('roadmap');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);
  const [aiChatInitialQuestion, setAiChatInitialQuestion] = useState<string | undefined>();
  const [bookingMentor, setBookingMentor] = useState<NetworkConnection | null>(null);
  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState(false);

  // Task Explainer Modal
  const [explainingTask, setExplainingTask] = useState<string | null>(null);

  // Dark Mode Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('ascent_theme');
    if (saved) return saved === 'dark';
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('ascent_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('ascent_theme', 'light');
    }
  }, [isDarkMode]);

  const handleToggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Daily Progress check
  const todayStr = new Date().toISOString().split('T')[0];
  const isDailyProgressUploaded = profile.lastStudiedDate === todayStr;

  // Sync to local storage - associates with logged in user (Requirement 5)
  useEffect(() => {
    if (currentUser) {
      saveUserProfileForUser(currentUser.id, profile);
    } else {
      localStorage.setItem('ascent_student_profile', JSON.stringify(profile));
    }
  }, [profile, currentUser]);

  useEffect(() => {
    if (currentUser) {
      saveUserRoadmapForUser(currentUser.id, roadmap);
    } else {
      localStorage.setItem('ascent_career_roadmap', JSON.stringify(roadmap));
    }
  }, [roadmap, currentUser]);

  useEffect(() => {
    localStorage.setItem('ascent_connections', JSON.stringify(connections));
  }, [connections]);

  useEffect(() => {
    localStorage.setItem('ascent_internships', JSON.stringify(internships));
  }, [internships]);

  useEffect(() => {
    localStorage.setItem('ascent_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('ascent_study_circles', JSON.stringify(studyCircles));
  }, [studyCircles]);

  useEffect(() => {
    localStorage.setItem('ascent_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('ascent_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('ascent_notification_settings', JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  // Audio tone feedback chime
  const playChime = () => {
    if (!notificationSettings.soundAlerts) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now); // D5
      gain1.gain.setValueAtTime(0.12, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.25);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880, now + 0.12); // A5
      gain2.gain.setValueAtTime(0.12, now + 0.12);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.12);
      osc2.stop(now + 0.4);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  };

  // Ensure high-priority alert exists when progress is not uploaded today
  useEffect(() => {
    if (!notificationSettings.dailyReminderEnabled) return;

    if (!isDailyProgressUploaded) {
      setNotifications(prev => {
        const notifId = `notif-daily-pending-${todayStr}`;
        if (prev.some(n => n.id === notifId)) return prev;

        const newAlert: AppNotification = {
          id: notifId,
          type: 'daily_progress',
          title: 'Daily Progress Not Uploaded Yet',
          message: `You haven't uploaded today's study progress yet! Log your hours to defend your ${profile.streakDays}-day streak.`,
          timestamp: 'Today',
          read: false,
          actionLabel: 'Log Today\'s Progress',
          actionType: 'log_progress',
          urgent: true
        };

        return [newAlert, ...prev.filter(n => n.type !== 'daily_progress')];
      });
    } else {
      // Resolve daily progress alert if already logged
      setNotifications(prev =>
        prev.map(n =>
          n.type === 'daily_progress' && n.urgent
            ? {
                ...n,
                title: 'Daily Progress Uploaded ✓',
                message: `Great job! Today's progress is logged. Active streak: ${profile.streakDays} days.`,
                read: true,
                urgent: false
              }
            : n
        )
      );
    }
  }, [isDailyProgressUploaded, todayStr, profile.streakDays, notificationSettings.dailyReminderEnabled]);

  // Overall readiness calculation
  const totalTasks = roadmap.phases.reduce((acc, p) => acc + p.tasks.length, 0);
  const completedTasks = roadmap.phases.reduce(
    (acc, p) => acc + p.tasks.filter(t => t.completed).length,
    0
  );
  const roadmapTaskRatio = totalTasks > 0 ? (completedTasks / totalTasks) : 0;
  const roadmapScore = Math.round(roadmapTaskRatio * 100);
  const skillScore = Math.min(100, Math.round((profile.currentSkills.length / 8) * 100));
  const appliedCount = internships.filter(i => i.status !== 'Saved').length;
  const applicationScore = Math.min(100, appliedCount * 25);
  const overallReadiness = Math.round(
    roadmapScore * 0.45 + skillScore * 0.35 + applicationScore * 0.20
  );

  // Profile save & AI roadmap generation
  const handleSaveProfile = async (updatedProfile: StudentProfile, shouldRegenerate: boolean) => {
    setProfile(updatedProfile);

    if (shouldRegenerate) {
      setIsGeneratingRoadmap(true);
      try {
        const newRoadmap = await generateRoadmapAPI(updatedProfile);
        setRoadmap(newRoadmap);

        // Update matched scores on mentors
        const updatedConnections = connections.map(conn => {
          const isRelatedToTarget = conn.skills.some(sk =>
            updatedProfile.targetRole.toLowerCase().includes(sk.toLowerCase().slice(0, 4))
          );
          return {
            ...conn,
            matchScore: isRelatedToTarget ? Math.min(99, conn.matchScore + 4) : Math.max(75, conn.matchScore - 2)
          };
        });
        setConnections(updatedConnections);

        // Update badge
        setBadges(prev =>
          prev.map(b => (b.id === 'ach-1' ? { ...b, unlocked: true } : b))
        );

        triggerConfetti();
      } catch (err) {
        console.error(err);
      } finally {
        setIsGeneratingRoadmap(false);
        setIsProfileModalOpen(false);
      }
    } else {
      setIsProfileModalOpen(false);
    }
  };

  // Log study session
  const handleLogStudySession = (hours: number, note: string) => {
    const newStreak = isDailyProgressUploaded ? profile.streakDays : profile.streakDays + 1;
    const newHours = profile.totalStudyHours + hours;

    setProfile(prev => ({
      ...prev,
      streakDays: newStreak,
      totalStudyHours: newHours,
      lastStudiedDate: todayStr
    }));

    setIsBannerDismissed(true);

    // Confirmation notification
    const successNotif: AppNotification = {
      id: `notif-logged-${Date.now()}`,
      type: 'daily_progress',
      title: 'Daily Progress Uploaded Successfully! 🔥',
      message: `You recorded ${hours} hours of study work (${note || 'milestone progress'}). Your active streak is now ${newStreak} consecutive days!`,
      timestamp: 'Just now',
      read: false
    };

    setNotifications(prev => [
      successNotif,
      ...prev.filter(n => n.id !== `notif-daily-pending-${todayStr}`)
    ]);

    setBadges(prev =>
      prev.map(b => {
        if (b.id === 'ach-4') return { ...b, unlocked: true };
        return b;
      })
    );

    triggerConfetti();
    playChime();
  };

  // Toggle simulate daily progress for testing alerts
  const handleToggleSimulateDailyProgress = () => {
    if (isDailyProgressUploaded) {
      // Set to yesterday so today is marked as not uploaded yet!
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      setProfile(prev => ({
        ...prev,
        lastStudiedDate: yesterday
      }));
      setIsBannerDismissed(false);
      playChime();
    } else {
      // Set to today
      setProfile(prev => ({
        ...prev,
        lastStudiedDate: todayStr
      }));
      triggerConfetti();
    }
  };

  // Send real test notification + chime
  const handleSendTestNotification = () => {
    playChime();
    const testNotif: AppNotification = {
      id: `notif-test-${Date.now()}`,
      type: 'streak_alert',
      title: 'Ascent Streak Defense Alert',
      message: `Daily Reminder: Don't forget to upload your daily study hours! Your ${profile.streakDays}-day streak is counting on you.`,
      timestamp: 'Just now',
      read: false,
      actionLabel: 'Log Progress',
      actionType: 'log_progress',
      urgent: true
    };

    setNotifications(prev => [testNotif, ...prev]);

    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification('Ascent Career Network', {
          body: `Daily Progress Alert: Don't break your ${profile.streakDays}-day streak! Upload your learning log.`,
          icon: profile.avatar || undefined
        });
      } catch (err) {
        console.warn('Native notification failed:', err);
      }
    }
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  // Toggle connection state
  const handleToggleConnect = (connectionId: string) => {
    setConnections(prev =>
      prev.map(c => (c.id === connectionId ? { ...c, isConnected: !c.isConnected } : c))
    );
  };

  // Toggle peer study circle
  const handleToggleJoinCircle = (circleId: string) => {
    setStudyCircles(prev =>
      prev.map(c =>
        c.id === circleId
          ? {
              ...c,
              isJoined: !c.isJoined,
              membersCount: c.isJoined ? c.membersCount - 1 : c.membersCount + 1
            }
          : c
      )
    );
  };

  // Confirm mentorship session booking
  const handleConfirmBooking = (newSession: MentorshipSession) => {
    setSessions(prev => [newSession, ...prev]);
    setBadges(prev =>
      prev.map(b => (b.id === 'ach-6' ? { ...b, progressPercent: Math.min(100, b.progressPercent + 50) } : b))
    );
  };

  // Update internship status
  const handleUpdateInternshipStatus = (internshipId: string, status: ApplicationStatus) => {
    setInternships(prev =>
      prev.map(i =>
        i.id === internshipId
          ? {
              ...i,
              status,
              appliedDate: status === 'Applied' && !i.appliedDate ? new Date().toISOString().split('T')[0] : i.appliedDate
            }
          : i
      )
    );

    if (status === 'Offered') {
      setBadges(prev =>
        prev.map(b => (b.id === 'ach-5' ? { ...b, unlocked: true, progressPercent: 100 } : b))
      );
    }
  };

  // Trigger AI chat with prefilled query
  const handleAskAI = (question: string) => {
    setAiChatInitialQuestion(question);
    setIsAIChatOpen(true);
  };

  // Authentication Handlers (Requirement 1, 3, 5, 8)
  const handleLoginSuccess = (user: AuthUser) => {
    setCurrentUser(user);
    const userProfile = loadUserProfileForUser(user);
    const userRoadmap = loadUserRoadmapForUser(user);
    setProfile(userProfile);
    setRoadmap(userRoadmap);

    // If new user with empty credentials, automatically prompt the profile modal so they can fill their info
    const isProfileEmpty = !userProfile.branch || !userProfile.targetRole || userProfile.currentSkills.length === 0;
    if (isProfileEmpty) {
      setTimeout(() => {
        setIsProfileModalOpen(true);
      }, 300);
    }

    triggerConfetti();
  };

  const handleLogout = () => {
    setActiveSessionUser(null);
    setCurrentUser(null);
  };

  // Requirement 1: Login page is the first screen when user opens the app
  if (!currentUser) {
    return (
      <AuthScreen
        onLoginSuccess={handleLoginSuccess}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#1a1a1c] flex flex-col selection:bg-[#5c4ad1] selection:text-white font-sans antialiased">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onToggleAIChat={() => setIsAIChatOpen(prev => !prev)}
        isAIChatOpen={isAIChatOpen}
        overallReadiness={overallReadiness}
        unreadNotificationCount={unreadNotificationCount}
        onToggleNotifications={() => setIsNotificationsOpen(prev => !prev)}
        isNotificationsOpen={isNotificationsOpen}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        onLogout={handleLogout}
      />

      {/* Daily Progress Alert Banner (shows if today's work has not been uploaded) */}
      <DailyProgressReminderBanner
        profile={profile}
        isDailyProgressUploaded={isDailyProgressUploaded}
        onOpenLogModal={() => setIsLogModalOpen(true)}
        onDismiss={() => setIsBannerDismissed(true)}
        isDismissed={isBannerDismissed}
      />

      {/* Main Content Container */}
      <main className="flex-1 w-full mx-auto">
        {activeTab === 'roadmap' && (
          <RoadmapView
            roadmap={roadmap}
            profile={profile}
            onUpdateRoadmap={setRoadmap}
            onOpenProfile={() => setIsProfileModalOpen(true)}
            onAskAI={handleAskAI}
            onNavigateTab={setActiveTab}
            onExplainTask={(taskTitle) => setExplainingTask(taskTitle)}
          />
        )}

        {activeTab === 'network' && (
          <NetworkingView
            connections={connections}
            studyCircles={studyCircles}
            sessions={sessions}
            profile={profile}
            onOpenBookingModal={mentor => setBookingMentor(mentor)}
            onToggleConnect={handleToggleConnect}
            onToggleJoinCircle={handleToggleJoinCircle}
          />
        )}

        {activeTab === 'internships' && (
          <InternshipsView
            internships={internships}
            profile={profile}
            mentors={connections.filter(c => c.type === 'Mentor')}
            onUpdateInternshipStatus={handleUpdateInternshipStatus}
            onOpenBookingModal={mentor => setBookingMentor(mentor)}
            onAskAI={handleAskAI}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressTrackerView
            profile={profile}
            roadmap={roadmap}
            internships={internships}
            badges={badges}
            onLogStudySession={handleLogStudySession}
            onNavigateTab={setActiveTab}
            onAskAI={handleAskAI}
          />
        )}

        {activeTab === 'presentation' && (
          <TechnicalPresentationSlide />
        )}
      </main>

      {/* Modals & Floating Drawers */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
        isGenerating={isGeneratingRoadmap}
      />

      <MentorshipModal
        isOpen={bookingMentor !== null}
        onClose={() => setBookingMentor(null)}
        mentor={bookingMentor}
        profile={profile}
        onConfirmBooking={handleConfirmBooking}
      />

      <AICareerChat
        isOpen={isAIChatOpen}
        onClose={() => {
          setIsAIChatOpen(false);
          setAiChatInitialQuestion(undefined);
        }}
        profile={profile}
        initialQuestion={aiChatInitialQuestion}
      />

      {/* AI Task Explainer & Sprint Roadmap Modal */}
      <AITaskExplainerModal
        isOpen={Boolean(explainingTask)}
        onClose={() => setExplainingTask(null)}
        taskTitle={explainingTask || ''}
        targetRole={profile.targetRole}
        studentMajor={profile.branch}
        onAskAIMentor={handleAskAI}
      />

      {/* Notification Center Drawer */}
      <NotificationCenter
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        settings={notificationSettings}
        onUpdateSettings={setNotificationSettings}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
        onClearNotifications={handleClearNotifications}
        profile={profile}
        isDailyProgressUploaded={isDailyProgressUploaded}
        onOpenLogModal={() => {
          setIsNotificationsOpen(false);
          setIsLogModalOpen(true);
        }}
        onToggleSimulateDailyProgress={handleToggleSimulateDailyProgress}
        onSendTestNotification={handleSendTestNotification}
      />

      {/* Global Log Study Session Modal */}
      <LogStudySessionModal
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        onLogStudySession={handleLogStudySession}
        profile={profile}
      />
    </div>
  );
}
