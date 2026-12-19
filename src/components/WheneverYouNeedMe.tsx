import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { worldContent } from '../content/worldContent';
import { OrnamentalDivider } from './BotanicalArt';

export const WheneverYouNeedMe: React.FC = () => {
  const { wheneverSection, contact } = worldContent;
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [showContactNote, setShowContactNote] = useState(false);

  const hasPhone = Boolean(contact.phoneNumber && contact.phoneNumber.trim() !== '');
  const hasWhatsapp = Boolean(contact.whatsappNumber && contact.whatsappNumber.trim() !== '');

  const handleCallClick = () => {
    if (hasWhatsapp) {
      const url = `https://wa.me/${contact.whatsappNumber.trim()}?text=${encodeURIComponent(
        contact.whatsappPrefill
      )}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (hasPhone) {
      window.location.href = `tel:${contact.phoneNumber.trim()}`;
    } else {
      setShowContactNote((prev) => !prev);
    }
  };

  return (
    <section id="whenever" className="relative py-16 sm:py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-xl mx-auto mb-12"
      >
        <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
          Always Open
        </p>
        <h2 className="font-title text-3xl sm:text-4xl text-[#30251F] font-normal mb-4">
          {wheneverSection.heading}
        </h2>
        <div className="space-y-2 font-body italic text-base sm:text-lg text-[#765B46] leading-relaxed">
          {wheneverSection.intro.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
        <OrnamentalDivider />
      </motion.div>

      {/* Three Interactive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10">
        {wheneverSection.cards.map((card, idx) => {
          const isOpen = activeCardId === card.id;
          return (
            <motion.button
              key={card.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setActiveCardId(isOpen ? null : card.id)}
              className={`text-left p-6 rounded-sm border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                isOpen
                  ? 'antique-parchment border-[#765B46]/60 shadow-lg'
                  : 'bg-[#F4EBDD] border-[#765B46]/25 shadow-sm hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              <div>
                <span className="font-heading italic text-xs tracking-[0.18em] uppercase text-[#89947A] block mb-2">
                  0{idx + 1}
                </span>
                <h3 className="font-title text-2xl text-[#30251F] mb-3">
                  {card.title}
                </h3>
              </div>

              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.p
                    key="msg"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-body text-sm sm:text-base text-[#30251F] leading-relaxed pt-3 border-t border-[#765B46]/20"
                  >
                    {card.message}
                  </motion.p>
                ) : (
                  <p className="font-body italic text-xs text-[#765B46]/80 pt-2">
                    Tap to read
                  </p>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* Call Me & Optional WhatsApp Actions */}
      <div className="text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCallClick}
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-sm bg-[#30251F] text-[#F4EBDD] font-heading text-base tracking-wider border border-[#765B46]/40 shadow-md hover:bg-[#211C1B] transition-all cursor-pointer"
          >
            <Phone className="w-4 h-4 text-[#D5B47A]" />
            <span>Call me</span>
          </button>

          {hasWhatsapp && (
            <a
              href={`https://wa.me/${contact.whatsappNumber.trim()}?text=${encodeURIComponent(
                contact.whatsappPrefill
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-sm bg-[#F4EBDD] text-[#30251F] font-heading text-base tracking-wider border border-[#765B46]/40 shadow-sm hover:bg-[#E9DCC5] transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#89947A]" />
              <span>Message on WhatsApp</span>
            </a>
          )}
        </div>

        {showContactNote && !hasPhone && (
          <p className="mt-4 text-xs font-body italic text-[#765B46] max-w-md mx-auto">
            Add your phone number (and optional WhatsApp number) in{' '}
            <code className="px-1 bg-[#E9DCC5]">src/content/worldContent.ts</code> to enable one-tap calling.
          </p>
        )}
      </div>
    </section>
  );
};
