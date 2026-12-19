import React, { useEffect, useState } from 'react';
import {
  Home,
  Mail,
  Music,
  Languages,
  Flower2,
  PhoneCall,
  BookOpen,
  Camera,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'letters', label: 'Letters', icon: Mail },
  { id: 'm-experience', label: 'M.', icon: Music },
  { id: 'languages-of-love', label: '3000 Languages', icon: Languages },
  { id: 'garden', label: 'Flower Garden', icon: Flower2 },
  { id: 'whenever', label: 'Whenever You Need Me', icon: PhoneCall },
  { id: 'safe-space', label: 'Your Little Space', icon: BookOpen },
  { id: 'memories', label: 'Memories', icon: Camera },
];

export const Navigation: React.FC = () => {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id);
          }
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const isDarkSection = activeId === 'm-experience';

  return (
    <>
      {/* Minimal Vintage Floating Top Bar (Desktop) */}
      <nav
        aria-label="Primary navigation"
        className={`hidden lg:flex fixed top-4 left-1/2 -translate-x-1/2 z-40 items-center gap-1 px-4 py-2 rounded-full border shadow-md transition-colors duration-300 ${
          isDarkSection
            ? 'bg-[#161013]/90 border-[#D5B47A]/30 text-[#F4EBDD]'
            : 'bg-[#F4EBDD]/95 border-[#765B46]/30 text-[#30251F]'
        }`}
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeId === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading tracking-wide transition-all ${
                isActive
                  ? isDarkSection
                    ? 'bg-[#D5B47A]/20 text-[#D5B47A]'
                    : 'bg-[#30251F] text-[#F4EBDD]'
                  : isDarkSection
                  ? 'text-[#D7C3A5]/80 hover:text-[#F4EBDD]'
                  : 'text-[#765B46] hover:text-[#30251F]'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>

      {/* Mobile Compact Menu Button */}
      <div className="lg:hidden fixed top-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`p-3 rounded-full border shadow-md transition-colors cursor-pointer ${
            isDarkSection
              ? 'bg-[#161013]/90 border-[#D5B47A]/35 text-[#F4EBDD]'
              : 'bg-[#F4EBDD]/95 border-[#765B46]/35 text-[#30251F]'
          }`}
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-30 bg-[#211C1B]/60 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute top-16 right-4 w-64 antique-parchment book-border rounded-sm p-4 shadow-2xl"
          >
            <p className="font-heading italic text-xs tracking-[0.2em] uppercase text-[#765B46] pb-2 mb-2 border-b border-[#765B46]/20">
              Chapters
            </p>
            <ul className="space-y-1">
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                const isActive = activeId === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-sm text-sm font-heading transition-colors ${
                        isActive
                          ? 'bg-[#30251F] text-[#F4EBDD]'
                          : 'text-[#30251F] hover:bg-[#E9DCC5]/70'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};
