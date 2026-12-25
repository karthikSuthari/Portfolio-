import React, { useState, useRef } from 'react';
import { eventBridge } from '../data/portfolioData';
import {
  ExternalLink,
  Layers,
  Cpu,
  ShieldCheck,
  GitBranch,
  CheckCircle2,
  Clock,
  CircleDashed,
  Info,
} from 'lucide-react';

const tabs = [
  { id: 'architecture', label: 'Architecture', icon: Layers },
  { id: 'ai', label: 'AI & Job Queues', icon: Cpu },
  { id: 'security', label: 'Security & Payments', icon: ShieldCheck },
  { id: 'status', label: 'Implemented vs Planned', icon: GitBranch },
];

export default function EventBridgeSpotlight() {
  const [activeTab, setActiveTab] = useState('architecture');
  const tabRefs = useRef([]);

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTab(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="eventbridge"
      aria-labelledby="eventbridge-heading"
      className="py-20 bg-white border-b border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-zinc-900 text-white text-[11px] font-mono font-semibold uppercase tracking-wider">
                Flagship Project
              </span>
              <span className="text-xs font-mono text-zinc-500">
                {eventBridge.role} · {eventBridge.duration}
              </span>
            </div>

            <h2
              id="eventbridge-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950"
            >
              {eventBridge.name}
            </h2>

            <p className="text-base text-zinc-600 leading-relaxed">
              {eventBridge.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={eventBridge.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 text-sm font-semibold shadow-card transition-colors"
            >
              <span>Visit {eventBridge.websiteLabel}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Metrics + Unified Product Notice */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
          <div className="lg:col-span-5 grid grid-cols-3 bg-zinc-50 rounded-xl border border-zinc-200 divide-x divide-zinc-200 overflow-hidden">
            {eventBridge.metrics.map((metric) => (
              <div key={metric.label} className="p-4">
                <div className="text-lg sm:text-xl font-extrabold font-mono text-zinc-950 leading-tight">
                  {metric.value}
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3">
            <Info className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              {eventBridge.unifiedArchitectureNote}
            </p>
          </div>
        </div>

        {/* Problem / Solution / Impact / Contribution */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {eventBridge.overviewCards.map((card) => (
            <div
              key={card.title}
              className="p-5 rounded-xl bg-[#fafafa] border border-zinc-200 flex flex-col gap-2"
            >
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-700">
                {card.title}
              </span>
              <h3 className="text-sm font-bold text-zinc-950">{card.heading}</h3>
              <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Deep-Dive Card */}
        <div className="rounded-2xl border border-zinc-200 bg-white shadow-card overflow-hidden">
          <div
            role="tablist"
            aria-label="EventBridge technical details"
            className="flex flex-wrap lg:flex-nowrap border-b border-zinc-200 bg-zinc-50/70"
          >
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex items-center gap-2 px-3.5 md:px-5 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                    isSelected
                      ? 'border-zinc-900 text-zinc-950 bg-white'
                      : 'border-transparent text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'architecture' && (
              <div role="tabpanel" id="panel-architecture" aria-labelledby="tab-architecture" className="space-y-6">
                <div className="max-w-2xl space-y-1.5">
                  <h3 className="text-lg font-bold text-zinc-950">System Architecture Overview</h3>
                  <p className="text-sm text-zinc-600">
                    Four cooperating layers connect the web and mobile clients to matching, async AI processing, and database-enforced security.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {eventBridge.architectureLayers.map((node, index) => (
                    <div
                      key={node.layer}
                      className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                        <span className="uppercase font-semibold">{node.layer}</span>
                        <span>0{index + 1}</span>
                      </div>
                      <h4 className="text-sm font-bold text-zinc-950">{node.title}</h4>
                      <p className="text-xs text-zinc-600 leading-relaxed">{node.details}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-zinc-100 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
                    Components & Stack:
                  </span>
                  {eventBridge.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200/80 text-zinc-800 font-mono text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div role="tabpanel" id="panel-ai" aria-labelledby="tab-ai" className="space-y-6">
                <div className="max-w-2xl space-y-1.5">
                  <h3 className="text-lg font-bold text-zinc-950">Matching Pipeline & AI Job Queues</h3>
                  <p className="text-sm text-zinc-600">
                    Vector similarity runs inside PostgreSQL with pgvector, while longer AI tasks execute through a PostgreSQL-backed job queue.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {eventBridge.aiHighlights.map((item) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <h4 className="text-sm font-bold text-zinc-950">{item.title}</h4>
                      <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 text-zinc-100 font-mono text-xs overflow-x-auto">
                  <div className="text-zinc-400 mb-2">Matching &amp; Roadmap Flow</div>
                  <div className="flex flex-wrap items-center gap-2 leading-relaxed">
                    <span className="px-2.5 py-1 rounded bg-zinc-800">Resume PDF</span>
                    <span className="text-zinc-500" aria-hidden="true">→</span>
                    <span className="px-2.5 py-1 rounded bg-zinc-800">Gemini Embeddings</span>
                    <span className="text-zinc-500" aria-hidden="true">→</span>
                    <span className="px-2.5 py-1 rounded bg-zinc-800">pgvector Search (FastAPI)</span>
                    <span className="text-zinc-500" aria-hidden="true">→</span>
                    <span className="px-2.5 py-1 rounded bg-zinc-800">PostgreSQL AI Job Queue (Retry &amp; Refund)</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div role="tabpanel" id="panel-security" aria-labelledby="tab-security" className="space-y-6">
                <div className="max-w-2xl space-y-1.5">
                  <h3 className="text-lg font-bold text-zinc-950">Security, Verification & Subscriptions</h3>
                  <p className="text-sm text-zinc-600">
                    Controls protecting user data, paid event/subscription actions, and student profile verification.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {eventBridge.securityHighlights.map((item) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3"
                    >
                      <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-zinc-950">{item.title}</h4>
                        <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'status' && (
              <div role="tabpanel" id="panel-status" aria-labelledby="tab-status" className="space-y-5">
                <p className="text-xs text-zinc-600 bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5">
                  {eventBridge.featureStatus.disclaimer}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="p-5 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Implemented</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-[13px] text-zinc-800">
                      {eventBridge.featureStatus.implemented.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-emerald-700 font-bold leading-5" aria-hidden="true">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-amber-50/60 border border-amber-200/80 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-900">
                      <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>In Progress</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-[13px] text-zinc-800">
                      {eventBridge.featureStatus.inProgress.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-amber-700 font-bold leading-5" aria-hidden="true">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-700">
                      <CircleDashed className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Planned</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-[13px] text-zinc-700">
                      {eventBridge.featureStatus.planned.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-zinc-500 font-bold leading-5" aria-hidden="true">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
