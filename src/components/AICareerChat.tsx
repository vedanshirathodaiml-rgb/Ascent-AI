import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  User, 
  RefreshCw, 
  ChevronRight,
  GraduationCap,
  Lightbulb
} from 'lucide-react';
import { StudentProfile } from '../types';
import { askCareerAdvisorAPI } from '../services/api';

interface AICareerChatProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  initialQuestion?: string;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const AICareerChat: React.FC<AICareerChatProps> = ({
  isOpen,
  onClose,
  profile,
  initialQuestion
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Hello ${profile.name}! I am your Ascent AI Career Mentor. I've analyzed your academic background (${profile.course} in ${profile.branch}) and your goal of becoming a ${profile.targetRole}. How can I help you today? Ask me about roadmap priorities, project feedback, resume wording, or interview preparation!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuestion) {
      handleSendMessage(initialQuestion);
    }
  }, [initialQuestion]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const question = (textToSend || inputValue).trim();
    if (!question || isThinking) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    try {
      const reply = await askCareerAdvisorAPI(question, profile);
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: 'I ran into an issue connecting to the mentor server. Please try again or check your roadmap tab!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const PRESET_QUESTIONS = [
    `How can someone from ${profile.branch} stand out for ${profile.targetRole}?`,
    `What is 1 standout portfolio project idea recruiters love for an intern?`,
    `Simulate 3 technical interview questions for a ${profile.targetRole} role.`,
    `How do I explain my branch switch in a 1st round interview?`
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-md bg-white border border-[rgba(26,26,28,0.12)] rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[580px] max-h-[85vh] text-[#1a1a1c]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#f8f7f4] border-b border-[rgba(26,26,28,0.08)]">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#5c4ad1] flex items-center justify-center border border-indigo-100">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-sm font-bold text-[#1a1a1c] flex items-center gap-1.5">
              <span>Ascent AI Career Mentor</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </h3>
            <p className="font-mono-tag text-[9px] text-[#66666e] truncate max-w-[200px]">
              Trained on {profile.branch} · {profile.targetRole}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 rounded-lg text-[#66666e] hover:text-[#1a1a1c] hover:bg-black/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#f8f7f4]/40 text-xs">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start space-x-2 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'ai' && (
              <div className="w-6 h-6 rounded-md bg-indigo-50 text-[#5c4ad1] flex items-center justify-center shrink-0 mt-0.5 border border-indigo-100">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${
                msg.sender === 'user'
                  ? 'bg-[#1a1a1c] text-white shadow-xs'
                  : 'bg-white border border-[rgba(26,26,28,0.08)] text-[#1a1a1c] shadow-xs'
              }`}
            >
              {msg.text}
              <span className={`block text-[9px] mt-1 text-right ${msg.sender === 'user' ? 'text-white/60' : 'text-[#66666e]'}`}>
                {msg.timestamp}
              </span>
            </div>

            {msg.sender === 'user' && (
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-6 h-6 rounded-md object-cover ring-1 ring-black/10 shrink-0 mt-0.5"
              />
            )}
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center space-x-2 text-[#66666e]">
            <div className="w-6 h-6 rounded-md bg-indigo-50 flex items-center justify-center">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#5c4ad1]" />
            </div>
            <span className="italic text-[11px]">Ascent Mentor is analyzing your background...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      <div className="px-3 py-2 bg-[#f8f7f4] border-t border-[rgba(26,26,28,0.08)] overflow-x-auto flex items-center space-x-1.5 scrollbar-none">
        {PRESET_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="px-2.5 py-1 rounded-md bg-white hover:bg-black/5 text-[#1a1a1c] border border-[rgba(26,26,28,0.08)] text-[10px] whitespace-nowrap transition-colors flex items-center space-x-1 shadow-2xs"
          >
            <Lightbulb className="w-3 h-3 text-amber-500" />
            <span className="truncate max-w-[170px]">{q}</span>
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={e => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-white border-t border-[rgba(26,26,28,0.08)] flex items-center space-x-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder="Ask career advice, roadmap tips, or interview prep..."
          className="flex-1 bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] placeholder-[#66666e]/60 focus:outline-none focus:border-[#5c4ad1]"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isThinking}
          className="btn-solid-editorial p-2 rounded-lg text-white disabled:opacity-40 transition-colors shrink-0 shadow-xs"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
