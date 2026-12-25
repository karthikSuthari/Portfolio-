import React from 'react';
import { achievements, communityPhotos } from '../data/portfolioData';
import { Trophy, ExternalLink, MapPin, Maximize2 } from 'lucide-react';

export default function AchievementsSection({ onSelectImage }) {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-20 bg-[#fafafa] border-b border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Achievements List */}
        <div>
          <div className="max-w-2xl space-y-2.5 mb-8">
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Achievements
            </p>
            <h2
              id="achievements-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950"
            >
              Milestones &amp; Recognition
            </h2>
            <p className="text-base text-zinc-600">
              Verified outcomes, competitive problem-solving, and hackathon builds.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((item) => (
              <li
                key={item.id}
                className={`p-5 sm:p-6 rounded-2xl border flex flex-col justify-between gap-4 ${
                  item.highlight
                    ? 'bg-emerald-50/50 border-emerald-200 md:col-span-2 lg:col-span-2'
                    : 'bg-white border-zinc-200'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono font-semibold uppercase tracking-wider ${
                        item.highlight ? 'text-emerald-800' : 'text-zinc-500'
                      }`}
                    >
                      {item.category}
                    </span>
                    {item.highlight && (
                      <Trophy className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-zinc-950 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                {item.href && (
                  <a
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:underline underline-offset-4 w-fit"
                  >
                    <span>{item.external ? 'View profile' : 'View project'}</span>
                    {item.external && <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Authentic Event Photographs */}
        <div>
          <div className="space-y-1.5 mb-6">
            <h3 className="text-xl font-bold text-zinc-950 tracking-tight">
              Events &amp; Community Snapshots
            </h3>
            <p className="text-sm text-zinc-600">
              Photos from developer events and meetups attended in Hyderabad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {communityPhotos.map((photo) => (
              <figure
                key={photo.id}
                className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-card flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectImage(photo)}
                  className="group relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden text-left focus-visible:outline-offset-[-2px]"
                  aria-label={`View larger photo: ${photo.title}`}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-zinc-950/75 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>

                <figcaption className="p-4 space-y-1">
                  <div className="font-bold text-sm text-zinc-950">{photo.title}</div>
                  <div className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500">
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{photo.location}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
