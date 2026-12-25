import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#fafafa] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-md bg-zinc-900 text-white flex items-center justify-center font-mono font-bold text-[11px]">
            KS
          </span>
          <div className="text-xs text-zinc-600">
            <span className="font-semibold text-zinc-900">{personalInfo.name}</span>
            <span className="mx-2 text-zinc-300" aria-hidden="true">·</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/60 transition-colors"
            aria-label="GitHub profile"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/60 transition-colors"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-lg text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/60 transition-colors"
            aria-label="Send email"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 bg-white text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
