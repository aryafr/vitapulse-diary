import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Layers,
  Mail,
  MessageCircle,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';

interface CaseStudyDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SWATCHES = [
  { name: 'Indigo Pulse', hex: '#5C5EDD', role: 'Calorie Ring & Lunch' },
  { name: 'Coral Sunrise', hex: '#FA7D82', role: 'Breakfast Gradient' },
  { name: 'Berry Rose', hex: '#FF5287', role: 'Snack & Burned Accent' },
  { name: 'Alabaster Mist', hex: '#F4F6FB', role: 'Soft Studio Canvas' },
];

export function CaseStudyDrawer({ open, onClose }: CaseStudyDrawerProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  function copyHex(hex: string) {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1500);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="no-scrollbar flex h-full w-full max-w-[430px] flex-col overflow-y-auto bg-[#F4F6FB] p-6 text-[#1E243B] shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5C5EDD] px-3 py-1 text-[10.5px] font-bold text-white">
                  <Sparkles className="h-3 w-3" />
                  Live Portfolio Case Study
                </span>
                <h2 className="font-display mt-2.5 text-[24px] font-bold">
                  VitaPulse<span className="text-[#FF5287]">.</span> Diary
                </h2>
                <p className="text-[12px] text-[#7D859B]">
                  Soft 3D Claymorphism Nutrition &amp; Fitness Tracker
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/6 hover:bg-black/12"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 4-step demo guide */}
            <div className="mt-5 rounded-[22px] bg-white p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#5C5EDD]">
                <Layers className="h-3.5 w-3.5" />
                Yang Bisa Dicoba di Demo Ini
              </div>
              <ol className="mt-2.5 space-y-2 text-[12px] text-[#454D66]">
                <li>
                  <strong>1. Klik Kartu 3D Clay:</strong> Ketuk kartu <em>Camilan (+)</em> atau{' '}
                  <em>Sarapan / Makan Siang</em> untuk tambah/hapus menu dan lihat{' '}
                  <strong>Cincin Kalori &amp; Bar Makro</strong> bergerak live.
                </li>
                <li>
                  <strong>2. Catat Olahraga:</strong> Buka tab <strong>Aktivitas</strong> lalu
                  tambah <em>Main Padel / HIIT</em> — kalori terbakar langsung menambah kuota{' '}
                  <em>kcal left</em>.
                </li>
                <li>
                  <strong>3. Ganti Program Diet &amp; Hidrasi:</strong> Tekan{' '}
                  <em>Ganti Program</em> (Mediterania / Nusantara / High-Protein) atau klik{' '}
                  <code>+250ml</code> air minum.
                </li>
                <li>
                  <strong>4. Mode Showcase &amp; Tema Malam:</strong> Bandingkan kartu 3D
                  interaktif di desktop dan coba tema <strong>Midnight Focus</strong>.
                </li>
              </ol>
            </div>

            {/* Color Tokens */}
            <div className="mt-4 rounded-[22px] bg-white p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#1E243B]">
                <Palette className="h-3.5 w-3.5 text-[#FF5287]" />
                Design System (Klik Salin HEX)
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {SWATCHES.map((s) => (
                  <button
                    key={s.hex}
                    type="button"
                    onClick={() => copyHex(s.hex)}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#F4F6FB] p-2.5 text-left transition hover:bg-[#EAEEF8]"
                  >
                    <span
                      className="h-8 w-8 shrink-0 rounded-lg border border-black/8"
                      style={{ backgroundColor: s.hex }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[11px] font-bold">{s.name}</div>
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-[#7D859B]">
                        {copiedHex === s.hex ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            Disalin
                          </>
                        ) : (
                          <>
                            {s.hex}
                            <Copy className="h-2.5 w-2.5 opacity-60" />
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Author Card */}
            <div className="mt-auto pt-5">
              <div
                style={{
                  background: 'linear-gradient(145deg, #212848 0%, #141933 100%)',
                }}
                className="rounded-[26px] p-5 text-white shadow-lg"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#A5B4FC]">
                  Designed, Built &amp; Deployed By
                </div>
                <h3 className="font-display mt-1 text-[20px] font-bold">
                  Arya Fathul Ramadhan
                </h3>
                <p className="text-[12px] text-white/70">
                  Full-Stack &amp; UI/UX Engineer • Design, Build &amp; Deploy
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 text-[11.5px] font-bold">
                  <a
                    href="https://wa.me/6282220788248?text=Halo%20Arya%2C%20saya%20tertarik%20diskusi%20proyek%20aplikasi%20seperti%20VitaPulse!"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FA7D82] to-[#FFB295] py-2.5 text-white transition hover:opacity-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href="https://www.linkedin.com/in/aryafathulramadhan/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full bg-white/12 py-2.5 text-white transition hover:bg-white/20"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href="mailto:aryafr4@gmail.com"
                    className="flex items-center justify-center gap-1.5 rounded-full bg-white/10 py-2.5 text-white/90 transition hover:bg-white/18"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                  <a
                    href="https://github.com/aryafr/vitapulse-diary"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full bg-white/10 py-2.5 text-white/90 transition hover:bg-white/18"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
