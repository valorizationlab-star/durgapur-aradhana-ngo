import React, { useState } from 'react';
import { BookOpen, CheckCircle2, FileText, Newspaper, Sparkles, X } from 'lucide-react';
import { MEDIA_PUBLICATIONS } from '../data/ngoData';
import { usePortal } from '../context/PortalContext';
import { MediaGalleryStrip } from '../components/MediaViewer';

export const MediaPage: React.FC = () => {
  const { siteContent } = usePortal();
  const types = ['All', 'Press Coverage', 'Annual Report', 'Newsletter', 'Impact Story'];
  const [selectedType, setSelectedType] = useState('All');
  const [activeArticle, setActiveArticle] = useState<(typeof MEDIA_PUBLICATIONS)[number] | null>(
    null
  );

  const visible =
    selectedType === 'All'
      ? siteContent.mediaPublications
      : siteContent.mediaPublications.filter((item) => item.type === selectedType);

  return (
    <div className="pb-16">
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#FFF4ED] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#E85D1A] uppercase">
            Stories &amp; Transparency
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
            Media &amp; Publications
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Explore press coverage, annual impact reports, volunteer newsletters, and grassroots
            success stories from Durgapur Aradhana Social Welfare Society.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedType(t)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  selectedType === t
                    ? 'bg-[#14213D] text-white'
                    : 'bg-white text-slate-700 ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs transition hover:border-[#1B78B4]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF6FC] px-3 py-1 text-xs font-bold text-[#1B78B4]">
                    {item.type === 'Press Coverage' && <Newspaper className="h-3.5 w-3.5" />}
                    {item.type === 'Annual Report' && <FileText className="h-3.5 w-3.5" />}
                    {item.type === 'Newsletter' && <BookOpen className="h-3.5 w-3.5" />}
                    {item.type === 'Impact Story' && <Sparkles className="h-3.5 w-3.5" />}
                    {item.type}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {item.date} • {item.readTime}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-[#14213D]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                {item.media && item.media.length > 0 && (
                  <div className="mt-4">
                    <MediaGalleryStrip media={item.media} title={item.title} heightClass="h-48" />
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E8E2D9] pt-4">
                <span className="text-xs font-semibold text-slate-500">
                  {item.highlights.length} Key Highlights
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(item)}
                  className="rounded-xl bg-[#FAF8F5] px-4 py-2 text-xs font-bold text-[#14213D] ring-1 ring-[#E8E2D9] transition hover:bg-[#E85D1A] hover:text-white hover:ring-[#E85D1A]"
                >
                  Read Summary
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl bg-white p-7 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 rounded-full bg-[#FAF8F5] p-2 text-slate-600 hover:bg-slate-200"
              aria-label="Close reader"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
              {activeArticle.type} • {activeArticle.date}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#14213D]">
              {activeArticle.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{activeArticle.summary}</p>
            {activeArticle.media && activeArticle.media.length > 0 && (
              <div className="mt-4">
                <MediaGalleryStrip
                  media={activeArticle.media}
                  title={activeArticle.title}
                  heightClass="h-56"
                />
              </div>
            )}

            <div className="mt-5 space-y-2.5 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-5">
              <p className="text-xs font-bold text-[#14213D] uppercase">Key Takeaways</p>
              {activeArticle.highlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B78B4]" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
