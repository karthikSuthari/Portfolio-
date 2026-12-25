import React, { useEffect, useRef } from 'react';
import { X, MapPin } from 'lucide-react';

export default function ImageModal({ item, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const prevActive = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (prevActive instanceof HTMLElement) {
        prevActive.focus();
      }
    };
  }, [onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="image-modal-title"
        className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 max-h-[90vh] flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-zinc-200 bg-zinc-50">
          <span className="font-mono text-xs text-zinc-600 font-medium">{item.category}</span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 transition-colors"
            aria-label="Close photo dialog"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-zinc-950 flex items-center justify-center overflow-hidden max-h-[60vh]">
          <img
            src={item.image}
            alt={item.alt}
            className="max-h-[60vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="p-5 sm:p-6 bg-white overflow-y-auto space-y-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h3 id="image-modal-title" className="text-base sm:text-lg font-bold text-zinc-950">
              {item.title}
            </h3>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{item.location}</span>
            </span>
          </div>
          <p className="text-sm text-zinc-600 leading-relaxed">{item.description}</p>
        </div>
      </div>
    </div>
  );
}
