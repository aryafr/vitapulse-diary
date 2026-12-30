import { motion } from 'framer-motion';
import { Apple, BookOpen, Footprints, Plus, User } from 'lucide-react';
import type { NavTabId, ThemeMode } from '../types/diary';

interface BottomNavBarProps {
  activeTab: NavTabId;
  theme: ThemeMode;
  onSelectTab: (tab: NavTabId) => void;
  onOpenQuickLog: () => void;
}

/**
 * Curved white floating bottom dock with raised glowing indigo center "+" FAB
 * faithfully inspired by the reference silhouette.
 */
export function BottomNavBar({
  activeTab,
  theme,
  onSelectTab,
  onOpenQuickLog,
}: BottomNavBarProps) {
  const isNight = theme === 'night';

  const leftTabs: { id: NavTabId; label: string; icon: typeof BookOpen }[] = [
    { id: 'diary', label: 'Diary', icon: BookOpen },
    { id: 'workout', label: 'Aktivitas', icon: Footprints },
  ];

  const rightTabs: { id: NavTabId; label: string; icon: typeof Apple }[] = [
    { id: 'nutrition', label: 'Nutrisi', icon: Apple },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  const renderTab = (t: { id: NavTabId; label: string; icon: typeof BookOpen }) => {
    const Icon = t.icon;
    const active = activeTab === t.id;
    return (
      <button
        key={t.id}
        type="button"
        onClick={() => onSelectTab(t.id)}
        aria-label={t.label}
        aria-current={active ? 'page' : undefined}
        className={`relative flex min-h-[44px] min-w-[54px] flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl px-1.5 py-1 transition active:scale-95 ${
          active
            ? isNight
              ? 'text-[#A5B4FC]'
              : 'text-[#5C5EDD]'
            : isNight
              ? 'text-white/45 hover:text-white/80'
              : 'text-[#8E96AB] hover:text-[#4C556E]'
        }`}
      >
        <Icon className={`h-[20px] w-[20px] ${active ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
        <span className="text-[10px] leading-none font-bold">{t.label}</span>
        {active && (
          <motion.span
            layoutId="navActiveDot"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute -bottom-0.5 h-1 w-4 rounded-full bg-current"
          />
        )}
      </button>
    );
  };

  return (
    <div className="pb-safe pointer-events-none absolute right-0 bottom-0 left-0 z-20 px-3">
      <div
        className={`pointer-events-auto relative flex h-[64px] items-center justify-between rounded-[26px] border px-2.5 shadow-[0_-6px_28px_rgba(92,94,221,0.14)] backdrop-blur-xl ${
          isNight
            ? 'border-white/10 bg-[#171D34]/95'
            : 'border-white bg-white/95'
        }`}
      >
        <div className="flex flex-1 items-center justify-around">
          {leftTabs.map(renderTab)}
        </div>

        {/* Center spacer for raised FAB so narrow screens never crowd tabs */}
        <div className="w-[62px] shrink-0" aria-hidden="true" />

        {/* Floating Raised Center + FAB */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.92 }}
          onClick={onOpenQuickLog}
          aria-label="Quick Log Kalori, Olahraga, atau Air"
          style={{
            background: 'linear-gradient(145deg, #8396F5 0%, #5658DC 100%)',
            boxShadow: '0 12px 24px rgba(92, 94, 221, 0.45)',
          }}
          className={`absolute -top-6 left-1/2 flex h-[54px] w-[54px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full text-white ring-4 transition-colors ${
            isNight ? 'ring-[#0F1426]' : 'ring-[#F5F7FC]'
          }`}
        >
          <Plus className="h-6 w-6 stroke-[2.8]" />
        </motion.button>

        <div className="flex flex-1 items-center justify-around">
          {rightTabs.map(renderTab)}
        </div>
      </div>
    </div>
  );
}
