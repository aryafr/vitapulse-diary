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
        className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer px-2 py-1 transition ${
          active
            ? 'text-[#5C5EDD]'
            : isNight
              ? 'text-white/45 hover:text-white/80'
              : 'text-[#9BA3B8] hover:text-[#4C556E]'
        }`}
      >
        <Icon className={`h-[20px] w-[20px] ${active ? 'stroke-[2.3]' : 'stroke-[1.8]'}`} />
        <span className="text-[9.5px] font-bold">{t.label}</span>
      </button>
    );
  };

  return (
    <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 px-3 pb-3">
      <div
        className={`pointer-events-auto relative flex h-[62px] items-center justify-between rounded-[26px] border px-5 shadow-[0_-4px_24px_rgba(92,94,221,0.12)] backdrop-blur-xl ${
          isNight
            ? 'border-white/10 bg-[#171D34]/95'
            : 'border-white bg-white/95'
        }`}
      >
        <div className="flex items-center gap-4">{leftTabs.map(renderTab)}</div>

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
          className="absolute -top-6 left-1/2 flex h-[54px] w-[54px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full text-white ring-4 ring-[#F4F6FB]"
        >
          <Plus className="h-6 w-6 stroke-[2.8]" />
        </motion.button>

        <div className="flex items-center gap-4">{rightTabs.map(renderTab)}</div>
      </div>
    </div>
  );
}
