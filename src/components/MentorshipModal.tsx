import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Sparkles, 
  Video, 
  CheckCircle, 
  Send, 
  User, 
  Building, 
  FileText,
  MessageSquareQuote,
  Star
} from 'lucide-react';
import { NetworkConnection, StudentProfile, MentorshipSession } from '../types';
import { generateIcebreakerAPI, triggerConfetti } from '../services/api';

interface MentorshipModalProps {
  isOpen: boolean;
  onClose: () => void;
  mentor: NetworkConnection | null;
  profile: StudentProfile;
  onConfirmBooking: (session: MentorshipSession) => void;
}

export const MentorshipModal: React.FC<MentorshipModalProps> = ({
  isOpen,
  onClose,
  mentor,
  profile,
  onConfirmBooking
}) => {
  const [topic, setTopic] = useState<MentorshipSession['topic']>('Resume Review');
  const [selectedSlot, setSelectedSlot] = useState<string>(mentor?.availableSlots?.[0] || 'Sat 11:00 AM');
  const [studentNotes, setStudentNotes] = useState('');
  const [isGeneratingNote, setIsGeneratingNote] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  if (!isOpen || !mentor) return null;

  const handleGenerateIcebreaker = async () => {
    setIsGeneratingNote(true);
    try {
      const generated = await generateIcebreakerAPI(mentor, profile, topic);
      setStudentNotes(generated);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingNote(false);
    }
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();

    const newSession: MentorshipSession = {
      id: `sess-${Date.now()}`,
      mentorId: mentor.id,
      mentorName: mentor.name,
      mentorRole: mentor.title,
      mentorCompany: mentor.company,
      mentorAvatar: mentor.avatar,
      topic,
      date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      timeSlot: selectedSlot,
      status: 'Upcoming',
      meetingLink: `https://meet.google.com/asc-${Math.random().toString(36).substring(2, 7)}`,
      studentNotes
    };

    setIsBooked(true);
    triggerConfetti();

    setTimeout(() => {
      onConfirmBooking(newSession);
      setIsBooked(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl w-full max-w-xl shadow-xl overflow-hidden text-[#1a1a1c]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(26,26,28,0.08)] bg-[#f8f7f4]">
          <div className="flex items-center space-x-2">
            <Video className="w-5 h-5 text-[#5c4ad1]" />
            <h3 className="font-serif text-xl font-bold text-[#1a1a1c]">Book 1-on-1 Mentorship Session</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#66666e] hover:text-[#1a1a1c] hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isBooked ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200 animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#1a1a1c]">Session Confirmed!</h4>
            <p className="text-xs text-[#66666e] max-w-md mx-auto">
              Your 1-on-1 session with <span className="font-semibold text-[#1a1a1c]">{mentor.name}</span> has been confirmed. Calendar invitation &amp; meeting link added to your sessions tab!
            </p>
          </div>
        ) : (
          <form onSubmit={handleBook} className="p-6 space-y-5">
            {/* Mentor Snapshot */}
            <div className="flex items-center space-x-3.5 p-3.5 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)]">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                className="w-12 h-12 rounded-xl object-cover ring-1 ring-black/10"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-serif text-base font-bold text-[#1a1a1c] truncate">{mentor.name}</h4>
                  {mentor.rating && (
                    <span className="flex items-center text-[11px] text-amber-700 font-semibold">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500 mr-0.5" />
                      {mentor.rating}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#66666e] truncate">
                  {mentor.title} at <span className="text-[#5c4ad1] font-semibold">{mentor.company}</span>
                </p>
                {mentor.branchBackground && (
                  <p className="text-[11px] text-[#66666e] mt-0.5 truncate">
                    🎓 Background: {mentor.branchBackground}
                  </p>
                )}
              </div>
            </div>

            {/* Topic Selection */}
            <div>
              <label className="block text-xs font-semibold text-[#1a1a1c] mb-1.5">
                Session Focus / Topic
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'Resume Review',
                  'Mock Technical Interview',
                  'Roadmap & Career Strategy',
                  'Project Architecture Guidance'
                ].map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t as MentorshipSession['topic'])}
                    className={`p-2.5 rounded-xl text-left text-xs font-medium border transition-all ${
                      topic === t
                        ? 'bg-indigo-50 border-[#5c4ad1] text-[#5c4ad1] font-semibold shadow-xs'
                        : 'bg-[#f8f7f4] border-[rgba(26,26,28,0.08)] text-[#66666e] hover:text-[#1a1a1c] hover:border-black/20'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Selection */}
            <div>
              <label className="block text-xs font-semibold text-[#1a1a1c] mb-1.5 flex items-center justify-between">
                <span>Select Available Slot</span>
                <span className="font-mono-tag text-[10px] text-[#66666e]">Google Meet (45 mins)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {(mentor.availableSlots || ['Sat 11:00 AM', 'Sun 4:00 PM', 'Wed 6:00 PM']).map(slot => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center space-x-1.5 ${
                      selectedSlot === slot
                        ? 'bg-[#1a1a1c] text-white border-[#1a1a1c]'
                        : 'bg-[#f8f7f4] border-[rgba(26,26,28,0.08)] text-[#66666e] hover:text-[#1a1a1c]'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>{slot}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Student Request Note with AI Icebreaker */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#1a1a1c]">
                  Message / Context for {mentor.name}
                </label>
                <button
                  type="button"
                  onClick={handleGenerateIcebreaker}
                  disabled={isGeneratingNote}
                  className="text-xs text-[#5c4ad1] hover:underline flex items-center space-x-1 font-semibold transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#5c4ad1]" />
                  <span>{isGeneratingNote ? 'Generating...' : 'AI Generate Tailored Message'}</span>
                </button>
              </div>
              <textarea
                value={studentNotes}
                onChange={e => setStudentNotes(e.target.value)}
                rows={3}
                required
                className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl p-3 text-xs text-[#1a1a1c] placeholder-[#66666e]/60 focus:outline-none focus:border-[#5c4ad1]"
                placeholder={`Hi ${mentor.name}, I am a ${profile.course} student studying ${profile.branch}. I'm preparing for ${profile.targetRole} internships and would love your guidance...`}
              />
            </div>

            {/* Submit Actions */}
            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[rgba(26,26,28,0.08)]">
              <button
                type="button"
                onClick={onClose}
                className="btn-outline-editorial px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-solid-editorial flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs font-semibold shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Confirm &amp; Send Request</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
