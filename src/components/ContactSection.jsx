import React, { useState } from 'react';
import { personalInfo, siteConfig } from '../data/portfolioData';
import {
  Mail,
  Copy,
  Check,
  FileText,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Code2,
  Globe,
  MapPin,
} from 'lucide-react';

async function copyTextSafe(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy copy path
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function ContactSection({ onOpenConnect }) {
  const [copyState, setCopyState] = useState('idle');

  const handleCopyEmail = async () => {
    const ok = await copyTextSafe(personalInfo.email);
    setCopyState(ok ? 'copied' : 'error');
    window.setTimeout(() => setCopyState('idle'), 2500);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 bg-white border-b border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl space-y-2.5 mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950"
          >
            Get in Touch
          </h2>
          <p className="text-base text-zinc-600 leading-relaxed">
            I am open to software engineering internship opportunities, collaborative projects, and conversations about EventBridge. Email is the fastest way to reach me.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Email & Direct Outreach */}
          <div className="lg:col-span-7 bg-[#fafafa] p-6 sm:p-8 rounded-2xl border border-zinc-200 space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-zinc-950">Direct Email</h3>
              <p className="text-sm text-zinc-600">
                Copy my email address, send a message directly, or open a pre-filled email draft in your mail app.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase text-zinc-500">Email</div>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="block text-sm font-mono font-semibold text-zinc-950 hover:underline truncate"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    copyState === 'copied'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white border border-zinc-300 text-zinc-800 hover:bg-zinc-100'
                  }`}
                >
                  {copyState === 'copied' ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copyState === 'copied'
                      ? 'Copied'
                      : copyState === 'error'
                        ? 'Copy failed'
                        : 'Copy Email'}
                  </span>
                </button>
              </div>
            </div>

            <p className="sr-only" aria-live="polite">
              {copyState === 'copied'
                ? 'Email address copied to clipboard.'
                : copyState === 'error'
                  ? 'Unable to copy email automatically. Please select and copy it manually.'
                  : ''}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenConnect}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Compose Email Draft</span>
              </button>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </span>
            </div>
          </div>

          {/* Resume & Profiles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#fafafa] p-6 rounded-2xl border border-zinc-200 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shrink-0">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-950 text-sm">Latest Resume</h3>
                  <p className="text-xs font-mono text-zinc-500">
                    PDF · {siteConfig.resumeSizeLabel} · 1 page
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View PDF</span>
                </a>
                <a
                  href={siteConfig.resumeUrl}
                  download={siteConfig.resumeFileName}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            <div className="bg-[#fafafa] p-6 rounded-2xl border border-zinc-200 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Online Profiles
              </h3>
              <ul className="space-y-2">
                {[
                  {
                    label: `GitHub · ${personalInfo.githubHandle}`,
                    href: personalInfo.github,
                    icon: Github,
                  },
                  {
                    label: `LinkedIn · Karthik Suthari`,
                    href: personalInfo.linkedin,
                    icon: Linkedin,
                  },
                  {
                    label: `LeetCode · ${personalInfo.leetcodeHandle}`,
                    href: personalInfo.leetcode,
                    icon: Code2,
                  },
                  {
                    label: `EventBridge · eventbridge.tech`,
                    href: personalInfo.eventbridgeUrl,
                    icon: Globe,
                  },
                ].map((profile) => {
                  const Icon = profile.icon;
                  return (
                    <li key={profile.label}>
                      <a
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-3 rounded-lg bg-white border border-zinc-200 hover:border-zinc-300 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5 text-xs font-mono font-medium text-zinc-800 truncate">
                          <Icon className="w-4 h-4 text-zinc-600 shrink-0" aria-hidden="true" />
                          <span className="truncate">{profile.label}</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
