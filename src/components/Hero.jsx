import React from 'react';
import { personalInfo, heroStats, siteConfig } from '../data/portfolioData';
import {
  ArrowRight,
  FileText,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';

export default function Hero({ onOpenConnect }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative bg-[#fafafa] border-b border-zinc-200 hero-grid-surface"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 md:pt-20 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Clear recruiter positioning */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3 py-1.5 rounded-full bg-white border border-zinc-200 text-xs text-zinc-700 shadow-subtle">
              <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
              <span className="font-medium text-zinc-900">Seeking SWE Internships</span>
              <span className="text-zinc-300" aria-hidden="true">·</span>
              <span className="font-mono text-[11px] text-zinc-600">B.Tech CSE 2024–2028</span>
            </div>

            <div className="space-y-3">
              <h1
                id="hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-950 leading-[1.08]"
              >
                {personalInfo.name}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-zinc-800 tracking-tight leading-snug">
                {personalInfo.headline}
              </p>
            </div>

            <p className="text-base text-zinc-600 leading-relaxed max-w-2xl">
              {personalInfo.description}
            </p>

            {/* Primary Calls to Action */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 text-sm font-semibold shadow-card transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900 text-sm font-semibold shadow-subtle transition-colors"
                aria-label={`View Resume PDF (${siteConfig.resumeSizeLabel}, opens in new tab)`}
              >
                <FileText className="w-4 h-4 text-zinc-600" aria-hidden="true" />
                <span>View Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenConnect}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 bg-white/80 hover:bg-zinc-100 text-zinc-800 text-sm font-medium transition-colors"
              >
                <Mail className="w-4 h-4 text-zinc-600" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Secondary links: GitHub, LinkedIn, Download PDF, Location */}
            <div className="pt-4 border-t border-zinc-200/80 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-zinc-600">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-zinc-700 hover:text-zinc-950 hover:underline underline-offset-4"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-zinc-700 hover:text-zinc-950 hover:underline underline-offset-4"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                className="inline-flex items-center gap-1.5 font-medium text-zinc-700 hover:text-zinc-950 hover:underline underline-offset-4"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF ({siteConfig.resumeSizeLabel})</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-zinc-500 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </span>
            </div>
          </div>

          {/* Right column: Authentic portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-sm bg-white rounded-2xl p-3 border border-zinc-200 shadow-card">
              <div className="aspect-[4/4.2] rounded-xl overflow-hidden bg-zinc-100">
                <img
                  src={personalInfo.portrait}
                  alt="Portrait of Karthik Suthari outdoors in Hyderabad"
                  width="512"
                  height="538"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <figcaption className="pt-3 px-1.5 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-zinc-900">CMR Engineering College</span>
                <span className="font-mono text-zinc-500">B.Tech CSE · 2024–2028</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Verified Key Statistics Strip */}
        <dl
          aria-label="Key portfolio metrics"
          className="mt-12 md:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 bg-white rounded-2xl border border-zinc-200 shadow-card divide-y divide-zinc-200 sm:divide-y-0 overflow-hidden"
        >
          {heroStats.map((stat, idx) => {
            const cellClass = [
              'p-5 text-left transition-colors',
              idx % 2 === 1 ? 'border-l border-zinc-200 sm:border-l-0' : '',
              idx >= 3 ? 'sm:border-t sm:border-zinc-200 lg:border-t-0' : '',
              idx % 3 !== 0 ? 'sm:border-l sm:border-zinc-200 lg:border-l-0' : '',
              idx > 0 ? 'lg:border-l lg:border-zinc-200' : '',
            ]
              .filter(Boolean)
              .join(' ');

            const inner = (
              <>
                <dt className="text-xs font-medium text-zinc-500 mt-1 order-2">{stat.label}</dt>
                <dd className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-zinc-950 order-1">
                  {stat.value}
                </dd>
              </>
            );

            return (
              <div key={stat.label} className={cellClass}>
                {stat.href ? (
                  <a
                    href={stat.href}
                    {...(stat.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex flex-col hover:opacity-80 transition-opacity rounded focus-visible:outline-offset-4"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex flex-col">{inner}</div>
                )}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
