import React, { useState } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { INITIATIVES_DETAIL, PageId } from '../data/ngoData';

interface InitiativesPageProps {
  onNavigate: (page: PageId) => void;
}

export const InitiativesPage: React.FC<InitiativesPageProps> = ({ onNavigate }) => {
  const categories = ['All', ...INITIATIVES_DETAIL.map((item) => item.category)];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? INITIATIVES_DETAIL
      : INITIATIVES_DETAIL.filter((item) => item.category === selectedCategory);

  return (
    <div className="pb-16">
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#FFF4ED] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#E85D1A] uppercase">
            Grassroots Programs
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
            Our Initiatives
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Six interconnected community programs spanning free healthcare, academic sponsorships,
            folk cultural preservation, winter clothes relief, elder/orphan care, and youth sports.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  selectedCategory === cat
                    ? 'bg-[#14213D] text-white shadow-xs'
                    : 'bg-white text-slate-700 ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC] hover:text-[#1B78B4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {filtered.map((initiative, index) => (
          <article
            key={initiative.id}
            className="overflow-hidden rounded-3xl border border-[#E8E2D9] bg-white shadow-xs"
          >
            <div className="grid lg:grid-cols-12">
              <div
                className={`relative min-h-64 lg:col-span-5 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={initiative.image}
                  alt={initiative.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-[#14213D] shadow-sm backdrop-blur-sm">
                    <Sparkles className="h-3.5 w-3.5 text-[#E85D1A]" />
                    {initiative.category}
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-9 lg:col-span-7">
                <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
                  {initiative.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {initiative.summary}
                </p>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                  {initiative.highlights.map((hl) => (
                    <div
                      key={hl.heading}
                      className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4"
                    >
                      <h3 className="text-sm font-bold text-[#1B78B4]">{hl.heading}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        {hl.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('donate');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#C8460C] sm:text-sm"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                    <span>Support This Initiative</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('get-involved');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E2D9] bg-white px-5 py-2.5 text-xs font-bold text-[#14213D] transition hover:bg-[#FAF8F5] sm:text-sm"
                  >
                    <span>Volunteer With Us</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
