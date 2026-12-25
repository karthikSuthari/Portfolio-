import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';
import { X, Copy, Check, Mail, ExternalLink } from 'lucide-react';

const inquiryTemplates = {
  internship: {
    label: 'Internship',
    subject: 'Software Engineering Internship Inquiry',
    body: "Hi Karthik,\n\nI came across your portfolio and wanted to reach out regarding a software engineering internship opportunity at [Company].",
  },
  collaboration: {
    label: 'Collaboration',
    subject: 'Project / Hackathon Collaboration',
    body: "Hi Karthik,\n\nI'd love to collaborate on [Project / Event]. Here's a quick overview:",
  },
  eventbridge: {
    label: 'EventBridge',
    subject: 'EventBridge Inquiry',
    body: "Hi Karthik,\n\nI'm reaching out regarding EventBridge and would like to connect about:",
  },
  general: {
    label: 'General',
    subject: 'Hello from your portfolio',
    body: 'Hi Karthik,\n\n',
  },
};

export default function ConnectModal({ onClose }) {
  const [inquiryType, setInquiryType] = useState('internship');
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [message, setMessage] = useState(inquiryTemplates.internship.body);
  const [copied, setCopied] = useState(false);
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

  const handleSelectType = (key) => {
    setInquiryType(key);
    setMessage(inquiryTemplates[key].body);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const template = inquiryTemplates[inquiryType];
    const subject = encodeURIComponent(template.subject);
    const meta = [
      senderName ? `Name: ${senderName}` : null,
      senderOrg ? `Organization: ${senderOrg}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    const fullBody = meta ? `${message}\n\n--\n${meta}` : message;
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${encodeURIComponent(fullBody)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="connect-modal-title"
        className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 max-h-[92vh] flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 bg-zinc-50">
          <div>
            <h2 id="connect-modal-title" className="font-bold text-zinc-950 text-base">
              Contact {personalInfo.name}
            </h2>
            <p className="text-xs text-zinc-500">Opens your default email client — no server form storage.</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 transition-colors"
            aria-label="Close contact dialog"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-zinc-600 shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-mono font-medium text-zinc-900 truncate">
                {personalInfo.email}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                copied
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white border border-zinc-300 text-zinc-800 hover:bg-zinc-100'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Topic
            </legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {Object.entries(inquiryTemplates).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={inquiryType === key}
                  onClick={() => handleSelectType(key)}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                    inquiryType === key
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-700 mb-1">
                  Your name (optional)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                />
              </div>
              <div>
                <label htmlFor="contact-org" className="block text-xs font-medium text-zinc-700 mb-1">
                  Organization (optional)
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={senderOrg}
                  onChange={(e) => setSenderOrg(e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-700 mb-1">
                Message draft
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-xs font-medium text-zinc-600 hover:text-zinc-950 underline underline-offset-4"
              >
                Open blank email instead
              </a>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-semibold transition-colors"
              >
                <span>Open in Email App</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
