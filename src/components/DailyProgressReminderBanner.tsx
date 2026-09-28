import React from 'react';
import { Flame, X, ArrowRight, Bell } from 'lucide-react';
import { StudentProfile } from '../types';

interface DailyProgressReminderBannerProps {
  profile: StudentProfile;
  isDailyProgressUploaded: boolean;
  onOpenLogModal: () => void;
  onDismiss: () => void;
  isDismissed: boolean;
}

export const DailyProgressReminderBanner: React.FC<DailyProgressReminderBannerProps> = ({
  profile,
  isDailyProgressUploaded,
  onOpenLogModal,
  onDismiss,
  isDismissed
}) => {
  // If progress is already uploaded or user explicitly dismissed this banner for this session, don't show
  if (isDailyProgressUploaded || isDismissed) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50/80 border-b border-amber-200/80 px-4 py-2.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center space-x-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-2xs animate-pulse">
            <Flame className="w-4 h-4" />
          </div>
          <div className="text-xs text-amber-950 min-w-0">
            <span className="font-bold mr-1.5 inline-flex items-center gap-1">
              <Bell className="w-3 h-3 text-amber-600 inline" />
              Daily Progress Reminder:
            </span>
            <span className="text-amber-900 leading-normal">
              {profile.streakDays > 0 ? (
                <>
                  You haven&apos;t uploaded today&apos;s learning progress yet. Don&apos;t let your{' '}
                  <strong className="font-semibold text-amber-950 font-mono">
                    {profile.streakDays}-day streak
                  </strong>{' '}
                  break!
                </>
              ) : (
                <>
                  Log today&apos;s study progress to start your daily learning streak and track milestone hours!
                </>
              )}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
          <button
            type="button"
            onClick={onOpenLogModal}
            className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-2xs transition-colors flex items-center space-x-1"
          >
            <span>Log Work Today</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={onDismiss}
            className="p-1 rounded-md text-amber-800/70 hover:text-amber-950 hover:bg-amber-100/60 transition-colors"
            title="Dismiss reminder for now"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
