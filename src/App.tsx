import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProfileModal } from './components/ProfileModal';
import { RoadmapView } from './components/RoadmapView';
import { NetworkingView } from './components/NetworkingView';
import { InternshipsView } from './components/InternshipsView';
import { ProgressTrackerView } from './components/ProgressTrackerView';
import { MentorshipModal } from './components/MentorshipModal';
import { AICareerChat } from './components/AICareerChat';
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
  ApplicationStatus
} from './types';
import { generateRoadmapAPI, triggerConfetti } from './services/api';

export default function App() {
  // Local storage persisted state
  const [profile, setProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem('ascent_student_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_STUDENT_PROFILE;
  });

  const [roadmap, setRoadmap] = useState<CareerRoadmap>(() => {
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

  // UI Navigation & Modals
  const [activeTab, setActiveTab] = useState<'roadmap' | 'network' | 'internships' | 'progress'>('roadmap');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [aiChatInitialQuestion, setAiChatInitialQuestion] = useState<string | undefined>();
  const [bookingMentor, setBookingMentor] = useState<NetworkConnection | null>(null);
  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('ascent_student_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('ascent_career_roadmap', JSON.stringify(roadmap));
  }, [roadmap]);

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
    setProfile(prev => ({
      ...prev,
      streakDays: prev.streakDays + 1,
      totalStudyHours: prev.totalStudyHours + hours,
      lastStudiedDate: new Date().toISOString().split('T')[0]
    }));

    setBadges(prev =>
      prev.map(b => {
        if (b.id === 'ach-4') return { ...b, unlocked: true };
        return b;
      })
    );
  };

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
    </div>
  );
}
