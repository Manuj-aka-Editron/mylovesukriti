import React, { useEffect, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  start?: boolean;
  onComplete?: () => void;
  className?: string;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  speedMs = 22,
  start = true,
  onComplete,
  className = '',
}) => {
  const [count, setCount] = useState(0);
  const done = count >= text.length;

  useEffect(() => {
    setCount(0);
  }, [text]);

  useEffect(() => {
    if (!start) return;
    if (count >= text.length) {
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setCount((c) => c + 1);
    }, speedMs);

    return () => window.clearTimeout(timer);
  }, [start, count, text, speedMs, onComplete]);

  return (
    <span className={className}>
      {text.slice(0, count)}
      {start && !done && (
        <span
          className="inline-block w-[1.5px] h-[0.95em] bg-[#765B46]/70 align-middle ml-0.5 animate-pulse"
          aria-hidden="true"
        />
      )}
    </span>
  );
};
