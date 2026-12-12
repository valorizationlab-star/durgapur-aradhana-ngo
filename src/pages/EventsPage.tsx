import React, { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, Quote, Sparkles, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, TESTIMONIALS } from '../data/ngoData';
import { usePortal } from '../context/PortalContext';
import { MediaGalleryStrip } from '../components/MediaViewer';

export const EventsPage: React.FC = () => {
  const { siteContent } = usePortal();
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  const categories = ['All', 'Health', 'Education', 'Culture', 'Welfare'];
  const visibleGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === galleryFilter);

  return (
    <div className="pb-16">
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#EDF6FC] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#1B78B4] uppercase">
            Calendar &amp; Memories
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
            Events, Gallery &amp; Community Voices
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Join our upcoming public fairs, seasonal relief drives, and youth outreach days across
            Durgapur, or browse glimpses of past programs.
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <Calendar className="h-6 w-6 text-[#E85D1A]" />
          <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
            Upcoming Events &amp; Participation Guidelines
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {siteContent.upcomingEvents.map((ev, i) => (
            <div
              key={ev.id}
              className={`flex flex-col justify-between rounded-3xl border p-7 shadow-2xs ${
                i === 0
                  ? 'border-[#F26522]/40 bg-gradient-to-b from-[#FFF6F0] to-white lg:col-span-3 lg:grid lg:grid-cols-12 lg:gap-8'
                  : 'border-[#E8E2D9] bg-white'
              }`}
            >
              <div className={i === 0 ? 'lg:col-span-7' : ''}>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D1A]/10 px-3 py-1 text-xs font-bold text-[#E85D1A]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {ev.tag}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#14213D]">{ev.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{ev.description}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#1B78B4]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {ev.dates}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {ev.venue}
                  </span>
                </div>
                {ev.media && ev.media.length > 0 && (
                  <div className="mt-5">
                    <MediaGalleryStrip media={ev.media} title={ev.title} heightClass="h-56" />
                  </div>
                )}
              </div>

              <div
                className={`mt-6 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-5 ${
                  i === 0 ? 'lg:col-span-5 lg:mt-0' : ''
                }`}
              >
                <p className="text-xs font-bold tracking-wider text-[#14213D] uppercase">
                  Participation Guidelines
                </p>
                <ul className="mt-3 space-y-2.5">
                  {ev.guidelines.map((g, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo & Visual Gallery */}
      <section className="border-y border-[#E8E2D9] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
                Photo Gallery of Past Events
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Click any moment to inspect full details.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    galleryFilter === cat
                      ? 'bg-[#1B78B4] text-white'
                      : 'bg-[#FAF8F5] text-slate-600 ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group overflow-hidden rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] text-left transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0F2942]/40 opacity-0 transition group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#14213D]">
                      <ZoomIn className="h-3.5 w-3.5" />
                      Preview
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-bold tracking-wider text-[#E85D1A] uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-bold text-[#14213D]">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{item.location}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Participant & Beneficiary Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
          Testimonials from Participants &amp; Beneficiaries
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <Quote className="h-7 w-7 text-[#E85D1A]/40" />
                <span className="rounded-full bg-[#EDF6FC] px-3 py-1 text-xs font-bold text-[#1B78B4]">
                  {t.type}
                </span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-700">“{t.quote}”</p>
              <div className="mt-5 border-t border-[#E8E2D9] pt-4">
                <p className="font-bold text-[#14213D]">{t.author}</p>
                <p className="text-xs text-slate-500">{t.org}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-2 text-slate-800 shadow-sm hover:bg-white"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[65vh] w-full object-cover"
            />
            <div className="p-6">
              <span className="text-xs font-bold text-[#E85D1A] uppercase">
                {lightboxItem.category} • {lightboxItem.location}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#14213D]">
                {lightboxItem.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
