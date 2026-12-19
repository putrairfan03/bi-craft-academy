import { useState, useRef, useEffect } from 'react';
import { GLOSSARY } from '../data/curriculum';

interface GlossaryTooltipProps {
  term: keyof typeof GLOSSARY | string;
  children?: React.ReactNode;
  className?: string;
}

export function GlossaryTooltip({ term, children, className = '' }: GlossaryTooltipProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const entry = GLOSSARY[term];

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (!entry) return <>{children ?? term}</>;

  return (
    <span
      ref={wrapperRef}
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="font-semibold text-navy underline decoration-amberbi/80 decoration-2 underline-offset-4 transition-colors hover:text-tealbi-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-tealbi rounded-sm"
        aria-expanded={open}
        aria-label={`Explain ${entry.term}`}
      >
        {children ?? entry.term}
      </button>

      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-40 mb-2 w-64 -translate-x-1/2 rounded-2xl border border-slate-700/80 bg-navy p-3.5 text-left text-xs font-normal leading-relaxed text-slate-100 shadow-xl"
        >
          <span className="mb-1 block font-display text-[11px] font-bold uppercase tracking-wider text-amberbi">
            {entry.term}
          </span>
          {entry.shortDef}
          <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-navy" />
        </span>
      )}
    </span>
  );
}
