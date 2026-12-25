import React from 'react';
import { leadershipRoles } from '../data/portfolioData';

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="py-20 bg-white border-b border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl space-y-2.5 mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Leadership &amp; Community
          </p>
          <h2
            id="leadership-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950"
          >
            Campus Roles
          </h2>
        </div>

        <ol className="relative border-l border-zinc-300 ml-2.5 space-y-6 max-w-3xl">
          {leadershipRoles.map((item) => (
            <li key={`${item.role}-${item.organization}`} className="pl-7 relative">
              <span
                aria-hidden="true"
                className={`w-2.5 h-2.5 rounded-full absolute -left-[5.5px] top-6 ring-4 ring-white ${
                  item.current ? 'bg-emerald-600' : 'bg-zinc-400'
                }`}
              />
              <div className="p-5 sm:p-6 rounded-2xl bg-[#fafafa] border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                    {item.role}
                  </h3>
                  <p className="text-sm text-zinc-600">{item.organization}</p>
                </div>
                <span className="text-xs font-mono text-zinc-600 bg-white border border-zinc-200 rounded-md px-2.5 py-1 w-fit shrink-0">
                  {item.period}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
