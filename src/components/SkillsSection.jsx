import React from 'react';
import { coreSkills, projectTechnologies } from '../data/portfolioData';
import { Code2, Wrench } from 'lucide-react';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 bg-white border-b border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl space-y-2.5 mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Technical Skills
          </p>
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950"
          >
            Core Skills vs Project Technologies
          </h2>
          <p className="text-base text-zinc-600 leading-relaxed">
            I separate languages and technologies I know personally from additional frameworks, databases, and cloud services used while building projects with AI-assisted development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Core Technical Skills */}
          <div className="lg:col-span-5 bg-[#fafafa] rounded-2xl border border-zinc-200 p-6 sm:p-7 flex flex-col gap-6">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-950">Core Technical Skills</h3>
                <p className="text-xs text-zinc-600 mt-0.5">
                  Personally known languages, web fundamentals, and Android UI toolkit.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {coreSkills.map((group) => (
                <div key={group.group} className="space-y-2">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500">
                    {group.group}
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="px-3 py-1.5 rounded-lg bg-white border border-zinc-300 text-zinc-900 font-mono text-xs sm:text-sm font-medium shadow-subtle"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used in Projects */}
          <div className="lg:col-span-7 bg-[#fafafa] rounded-2xl border border-zinc-200 p-6 sm:p-7 flex flex-col gap-6">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-white border border-zinc-300 text-zinc-800 flex items-center justify-center shrink-0">
                <Wrench className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-950">Technologies Used in Projects</h3>
                <p className="text-xs text-zinc-600 mt-0.5">
                  Tools and services integrated into EventBridge, OppFlux, GiGPoint, and InsureIQ with AI-assisted development — listed here transparently rather than claimed as mastered skills.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projectTechnologies.map((group) => (
                <div key={group.group} className="space-y-2">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500">
                    {group.group}
                  </h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-white border border-zinc-200 text-zinc-700 font-mono text-xs"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
