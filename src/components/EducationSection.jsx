import React from 'react';
import { education } from '../data/portfolioData';
import { GraduationCap } from 'lucide-react';

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 bg-[#fafafa] border-b border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl space-y-2.5 mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Education
          </p>
          <h2
            id="education-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950"
          >
            Academic Background
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item) => (
            <article
              key={item.institution}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200 shadow-card flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-9 h-9 rounded-lg bg-zinc-100 text-zinc-800 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono text-zinc-600 bg-zinc-50 border border-zinc-200 px-2.5 py-1 rounded-md">
                    {item.period}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-950">
                    {item.institution}
                  </h3>
                  <p className="text-sm text-zinc-700 mt-1">{item.program}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{item.location}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-baseline justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  {item.scoreLabel}
                </span>
                <span className="text-xl font-extrabold font-mono text-zinc-950">
                  {item.scoreValue}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
