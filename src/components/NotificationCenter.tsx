import React, { useState } from 'react';
import { 
  Bell, 
  Flame, 
  CheckCircle2, 
  Clock, 
  Settings, 
  X, 
  Trash2, 
  Check, 
  Sparkles, 
  Volume2, 
  Smartphone, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { AppNotification, NotificationSettings, StudentProfile } from '../types';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  settings: NotificationSettings;
  onUpdateSettings: (newSettings: NotificationSettings) => void;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearNotifications: () => void;
  profile: StudentProfile;
  isDailyProgressUploaded: boolean;
  onOpenLogModal: () => void;
  onToggleSimulateDailyProgress: () => void;
  onSendTestNotification: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications,
  settings,
  onUpdateSettings,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearNotifications,
  profile,
  isDailyProgressUploaded,
  onOpenLogModal,
  onToggleSimulateDailyProgress,
  onSendTestNotification
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const [browserPermission, setBrowserPermission] = useState<NotificationPermission>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });

  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleRequestBrowserPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        setBrowserPermission(perm);
        if (perm === 'granted') {
          onUpdateSettings({ ...settings, browserPushEnabled: true });
        }
      } catch (err) {
        console.error('Error requesting notification permission:', err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-200 border-l border-[rgba(26,26,28,0.08)]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[rgba(26,26,28,0.08)] bg-[#f8f7f4] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-[#5c4ad1]/10 text-[#5c4ad1] flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#1a1a1c]">
                Notifications &amp; Reminders
              </h2>
              <span className="font-mono-tag text-[10px] text-[#66666e]">
                {unreadCount > 0 ? `${unreadCount} Unread Alerts` : 'All caught up'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              type="button"
              onClick={() => setShowSettings(!showSettings)}
              className={`p-1.5 rounded-lg transition-colors ${
                showSettings 
                  ? 'bg-[#5c4ad1] text-white' 
                  : 'text-[#66666e] hover:text-[#1a1a1c] hover:bg-black/5'
              }`}
              title="Notification Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#66666e] hover:text-[#1a1a1c] hover:bg-black/5 transition-colors"
              title="Close panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Action Toolbar */}
        {!showSettings && (
          <div className="px-5 py-2.5 bg-white border-b border-[rgba(26,26,28,0.06)] flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={onMarkAllAsRead}
              disabled={unreadCount === 0}
              className="font-mono-tag text-[11px] text-[#5c4ad1] disabled:text-[#a0a0a8] hover:underline font-semibold flex items-center gap-1"
            >
              <Check className="w-3 h-3" />
              <span>Mark all as read</span>
            </button>

            <button
              type="button"
              onClick={onClearNotifications}
              disabled={notifications.length === 0}
              className="font-mono-tag text-[11px] text-[#66666e] disabled:text-[#c4c4cc] hover:text-rose-600 transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear list</span>
            </button>
          </div>
        )}

        {/* Content Container */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {showSettings ? (
            /* Settings Panel */
            <div className="space-y-5">
              <div className="pb-2 border-b border-[rgba(26,26,28,0.08)]">
                <span className="font-mono-tag text-[10px] text-[#5c4ad1] uppercase font-bold tracking-wider block">
                  Reminder Preferences
                </span>
                <h3 className="font-serif text-base font-bold text-[#1a1a1c] mt-0.5">
                  Daily Progress Notification Settings
                </h3>
                <p className="text-xs text-[#66666e] mt-1 leading-relaxed">
                  Configure when and how Ascent alerts you if you haven&apos;t uploaded your daily learning progress.
                </p>
              </div>

              {/* Setting 1: Enable Daily Reminders */}
              <div className="flex items-center justify-between p-3.5 bg-[#f8f7f4] rounded-xl border border-[rgba(26,26,28,0.06)]">
                <div>
                  <span className="text-xs font-semibold text-[#1a1a1c] block">
                    Daily Progress Check Notification
                  </span>
                  <span className="text-[11px] text-[#66666e] block">
                    Trigger an alert if progress is not uploaded by scheduled time
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.dailyReminderEnabled}
                  onChange={e => onUpdateSettings({ ...settings, dailyReminderEnabled: e.target.checked })}
                  className="w-4 h-4 rounded text-[#5c4ad1] accent-[#5c4ad1]"
                />
              </div>

              {/* Setting 2: Preferred Reminder Time */}
              <div className="p-3.5 bg-[#f8f7f4] rounded-xl border border-[rgba(26,26,28,0.06)] space-y-2">
                <label className="text-xs font-semibold text-[#1a1a1c] block">
                  Preferred Daily Check-in Time
                </label>
                <div className="flex items-center space-x-2">
                  <select
                    value={settings.reminderTime}
                    onChange={e => onUpdateSettings({ ...settings, reminderTime: e.target.value })}
                    className="flex-1 bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-1.5 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                  >
                    <option value="18:00">6:00 PM (Evening wrap-up)</option>
                    <option value="19:30">7:30 PM (Post-dinner review)</option>
                    <option value="20:00">8:00 PM (Prime study time - Recommended)</option>
                    <option value="21:30">9:30 PM (Late evening check)</option>
                    <option value="22:30">10:30 PM (Final night reminder)</option>
                  </select>
                </div>
                <span className="text-[10px] text-[#66666e] block">
                  If today&apos;s log is blank at this hour, a high-priority reminder is sent.
                </span>
              </div>

              {/* Setting 3: Browser Push Notifications */}
              <div className="p-3.5 bg-[#f8f7f4] rounded-xl border border-[rgba(26,26,28,0.06)] space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-[#5c4ad1]" />
                      <span className="text-xs font-semibold text-[#1a1a1c]">
                        Browser Desktop Notifications
                      </span>
                    </div>
                    <span className="text-[11px] text-[#66666e] block mt-0.5">
                      Status: <strong className="capitalize text-[#1a1a1c]">{browserPermission}</strong>
                    </span>
                  </div>
                  {browserPermission !== 'granted' && (
                    <button
                      type="button"
                      onClick={handleRequestBrowserPermission}
                      className="btn-solid-editorial px-2.5 py-1 text-[11px] font-semibold"
                    >
                      Enable Push
                    </button>
                  )}
                </div>

                <div className="pt-2 border-t border-[rgba(26,26,28,0.06)] flex items-center justify-between">
                  <span className="text-xs text-[#1a1a1c]">Send Real Test Notification</span>
                  <button
                    type="button"
                    onClick={onSendTestNotification}
                    className="btn-outline-editorial px-3 py-1 text-xs font-semibold flex items-center space-x-1"
                  >
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>Send Test Alert</span>
                  </button>
                </div>
              </div>

              {/* Setting 4: Audio Sound Alerts */}
              <div className="flex items-center justify-between p-3.5 bg-[#f8f7f4] rounded-xl border border-[rgba(26,26,28,0.06)]">
                <div className="flex items-center space-x-2">
                  <Volume2 className="w-4 h-4 text-[#66666e]" />
                  <div>
                    <span className="text-xs font-semibold text-[#1a1a1c] block">
                      Audio Tone Chime
                    </span>
                    <span className="text-[11px] text-[#66666e] block">
                      Play subtle chime when daily reminder pops up
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.soundAlerts}
                  onChange={e => onUpdateSettings({ ...settings, soundAlerts: e.target.checked })}
                  className="w-4 h-4 rounded text-[#5c4ad1] accent-[#5c4ad1]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="w-full btn-solid-editorial py-2 text-xs font-semibold text-center"
                >
                  Done &amp; Save Preferences
                </button>
              </div>
            </div>
          ) : (
            /* Notifications List Mode */
            <>
              {/* Daily Progress Status Hero Card */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  isDailyProgressUploaded
                    ? 'bg-emerald-50/50 border-emerald-200/80 text-emerald-950'
                    : 'bg-rose-50/70 border-rose-200 text-rose-950 shadow-xs'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${
                      isDailyProgressUploaded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white animate-pulse'
                    }`}
                  >
                    <Flame className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider">
                        {isDailyProgressUploaded ? 'Daily Progress Complete' : 'Daily Progress Pending!'}
                      </span>
                      <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/80 border border-black/5">
                        {profile.streakDays}-Day Streak
                      </span>
                    </div>

                    <h4 className="font-serif text-sm font-bold mt-0.5">
                      {isDailyProgressUploaded
                        ? "Today's learning work is recorded!"
                        : "You haven't uploaded today's progress yet!"}
                    </h4>

                    <p className="text-xs mt-1 text-[#66666e] leading-relaxed">
                      {isDailyProgressUploaded
                        ? `Great work! Your daily streak is safe for today with ${profile.totalStudyHours} total hours logged.`
                        : `Log your hours or milestone progress today to keep your ${profile.streakDays}-day streak intact and boost your readiness index.`}
                    </p>

                    <div className="mt-3 flex items-center gap-2 flex-wrap">
                      {!isDailyProgressUploaded && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenLogModal();
                          }}
                          className="btn-solid-editorial px-3 py-1.5 text-xs font-semibold flex items-center space-x-1.5 shadow-xs"
                        >
                          <Flame className="w-3.5 h-3.5 text-amber-400" />
                          <span>Upload Daily Progress Now</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={onToggleSimulateDailyProgress}
                        className="btn-outline-editorial px-2.5 py-1 text-[11px] font-medium"
                        title="Simulate toggle between logged and unlogged for testing notification alerts"
                      >
                        {isDailyProgressUploaded ? 'Simulate: Mark Unlogged' : 'Simulate: Mark Logged'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notification Items List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono-tag text-[10px] text-[#66666e] uppercase tracking-wider font-semibold">
                    Recent Alerts ({notifications.length})
                  </span>
                </div>

                {notifications.length === 0 ? (
                  <div className="text-center py-10 px-4 bg-[#f8f7f4] rounded-2xl border border-[rgba(26,26,28,0.06)] space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                    <h5 className="font-serif text-base font-bold text-[#1a1a1c]">No Active Notifications</h5>
                    <p className="text-xs text-[#66666e] max-w-xs mx-auto leading-relaxed">
                      You are completely caught up! We will alert you when it is time to record your daily progress or when mentors respond.
                    </p>
                  </div>
                ) : (
                  notifications.map(item => {
                    const isProgressAlert = item.type === 'daily_progress' || item.type === 'streak_alert';
                    return (
                      <div
                        key={item.id}
                        onClick={() => onMarkAsRead(item.id)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer relative group ${
                          !item.read
                            ? isProgressAlert
                              ? 'bg-amber-50/50 border-amber-200/90'
                              : 'bg-[#5c4ad1]/[0.03] border-[#5c4ad1]/20'
                            : 'bg-white border-[rgba(26,26,28,0.06)] hover:bg-[#f8f7f4]'
                        }`}
                      >
                        {!item.read && (
                          <span className="absolute top-3.5 right-3.5 w-2 h-2 rounded-full bg-[#5c4ad1]" />
                        )}

                        <div className="flex items-start space-x-3 pr-4">
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs ${
                              isProgressAlert
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-[#5c4ad1]/10 text-[#5c4ad1]'
                            }`}
                          >
                            {isProgressAlert ? <Flame className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
                          </div>

                          <div className="space-y-1 flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <h5 className="font-serif text-sm font-bold text-[#1a1a1c] leading-snug">
                                {item.title}
                              </h5>
                            </div>

                            <p className="text-xs text-[#66666e] leading-relaxed">
                              {item.message}
                            </p>

                            <div className="flex items-center justify-between pt-1">
                              <span className="font-mono-tag text-[9px] text-[#8e8e96] flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5" />
                                {item.timestamp}
                              </span>

                              {item.actionType === 'log_progress' && !isDailyProgressUploaded && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onClose();
                                    onOpenLogModal();
                                  }}
                                  className="text-[11px] text-[#5c4ad1] font-semibold hover:underline flex items-center space-x-1"
                                >
                                  <span>{item.actionLabel || 'Log Progress'}</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3.5 bg-[#f8f7f4] border-t border-[rgba(26,26,28,0.08)] flex items-center justify-between text-[11px] text-[#66666e]">
          <span className="font-mono-tag text-[10px]">
            Daily Check-in: {settings.reminderTime}
          </span>
          <span className="flex items-center gap-1 text-[#5c4ad1] font-medium">
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>Streak Defense Active</span>
          </span>
        </div>
      </div>
    </div>
  );
};
