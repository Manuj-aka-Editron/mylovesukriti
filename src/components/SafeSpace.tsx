import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Save, Trash2, Eraser } from 'lucide-react';
import { worldContent } from '../content/worldContent';
import { OrnamentalDivider } from './BotanicalArt';

interface SavedNote {
  id: string;
  text: string;
  createdAt: string;
}

const STORAGE_KEY = 'little_world_jaanu_safe_space_v1';

export const SafeSpace: React.FC = () => {
  const { safeSpace } = worldContent;
  const [draft, setDraft] = useState('');
  const [notes, setNotes] = useState<SavedNote[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedNote[];
        if (Array.isArray(parsed)) setNotes(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persistNotes = (next: SavedNote[]) => {
    setNotes(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    const entry: SavedNote = {
      id: `${Date.now()}`,
      text: trimmed,
      createdAt: new Date().toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    persistNotes([entry, ...notes]);
    setDraft('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleDeleteNote = (id: string) => {
    persistNotes(notes.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    setDraft('');
  };

  return (
    <section id="safe-space" className="relative py-16 sm:py-24 px-4 sm:px-6 max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-lg mx-auto mb-10"
      >
        <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
          Your Little Space
        </p>
        <h2 className="font-title text-3xl sm:text-4xl text-[#30251F] font-normal mb-4">
          {safeSpace.heading}
        </h2>
        <div className="space-y-1.5 font-body italic text-base text-[#765B46]">
          {safeSpace.lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
        <OrnamentalDivider />
      </motion.div>

      {/* Vintage Notebook Interface */}
      <div className="antique-parchment book-border rounded-sm p-6 sm:p-10">
        <label htmlFor="safe-space-textarea" className="sr-only">
          Write your private thoughts
        </label>
        <textarea
          id="safe-space-textarea"
          rows={6}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={safeSpace.placeholder}
          className="w-full bg-transparent border-b border-[#765B46]/25 focus:border-[#765B46] focus:outline-none font-script text-2xl sm:text-3xl text-[#30251F] placeholder:text-[#765B46]/55 leading-relaxed resize-y py-2"
          style={{
            backgroundImage:
              'repeating-linear-gradient(transparent, transparent 39px, rgba(118,91,70,0.14) 39px, rgba(118,91,70,0.14) 40px)',
            lineHeight: '40px',
          }}
        />

        {/* Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSave}
              disabled={!draft.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#30251F] text-[#F4EBDD] font-heading text-sm tracking-wider uppercase hover:bg-[#211C1B] transition-colors disabled:opacity-40 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5 text-[#D5B47A]" />
              <span>{savedNotice ? 'Saved locally' : 'Save note'}</span>
            </button>

            <button
              type="button"
              onClick={handleClearAll}
              disabled={!draft}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm border border-[#765B46]/35 text-[#765B46] hover:text-[#30251F] font-heading text-sm tracking-wider uppercase transition-colors disabled:opacity-40 cursor-pointer"
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          <p className="inline-flex items-center gap-1.5 text-xs font-body italic text-[#765B46]">
            <Lock className="w-3.5 h-3.5 text-[#89947A] shrink-0" />
            <span>Stored only on your device</span>
          </p>
        </div>

        <p className="mt-4 text-xs font-body text-[#765B46]/85 leading-relaxed">
          {safeSpace.privacyNote}
        </p>

        {/* Saved Local Notes */}
        {notes.length > 0 && (
          <div className="mt-8 pt-6 border-t border-[#765B46]/20 space-y-3">
            <p className="font-heading italic text-xs tracking-[0.18em] uppercase text-[#765B46]">
              Kept Pages ({notes.length})
            </p>
            {notes.map((note) => (
              <div
                key={note.id}
                className="bg-[#E9DCC5]/45 border border-[#765B46]/20 rounded-sm p-4 flex items-start justify-between gap-3"
              >
                <div>
                  <span className="block font-heading italic text-[11px] text-[#765B46] mb-1">
                    {note.createdAt}
                  </span>
                  <p className="font-body text-sm sm:text-base text-[#30251F] whitespace-pre-line">
                    {note.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteNote(note.id)}
                  aria-label="Delete this note"
                  className="p-1.5 text-[#765B46] hover:text-[#30251F] transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
