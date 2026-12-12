import React, { useState } from 'react';
import {
  Award,
  Building2,
  FileText,
  HeartHandshake,
  Landmark,
  Quote,
  Users,
  X,
} from 'lucide-react';
import { PageId, TESTIMONIALS } from '../data/ngoData';
import { PartnerItem, usePortal } from '../context/PortalContext';

interface PartnersPageProps {
  onNavigate: (page: PageId) => void;
}

const pillarIcons = [
  <Building2 className="h-5 w-5" />,
  <Award className="h-5 w-5" />,
  <Landmark className="h-5 w-5" />,
  <Users className="h-5 w-5" />,
];

export const PartnersPage: React.FC<PartnersPageProps> = ({ onNavigate }) => {
  const { siteContent } = usePortal();
  const partners = siteContent.partners;
  const groups = ['All', ...Array.from(new Set(partners.map((s) => s.group)))];
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [selectedPartner, setSelectedPartner] = useState<PartnerItem | null>(null);

  const visibleSupporters =
    selectedGroup === 'All' ? partners : partners.filter((s) => s.group === selectedGroup);

  return (
    <div className="pb-16">
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#EDF6FC] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#1B78B4] uppercase">
            Gratitude &amp; Collaboration
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
            Sponsors, Partners &amp; Documentation
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {siteContent.partnerIntro}
          </p>
        </div>
      </section>

      {/* Acknowledgment Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
          Acknowledgment of Our Sponsors &amp; Collaborators
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteContent.partnerPillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#E8E2D9] bg-white p-6 shadow-2xs"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF6FC] text-[#1B78B4]">
                {pillarIcons[idx % pillarIcons.length]}
              </div>
              <h3 className="mt-3 font-bold text-[#14213D]">{pillar.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showcasing Our Supporters Grid */}
      <section className="border-y border-[#E8E2D9] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
                Showcasing Our Supporters, Dignitaries &amp; Records
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Click any partner card to inspect collaboration details and official documentation
                (editable by Admin in CMS).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {groups.map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setSelectedGroup(grp)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    selectedGroup === grp
                      ? 'bg-[#14213D] text-white'
                      : 'bg-[#FAF8F5] text-slate-600 ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {visibleSupporters.map((supporter) => (
              <button
                key={supporter.id}
                type="button"
                onClick={() => setSelectedPartner(supporter)}
                className="flex flex-col justify-between rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-5 text-left transition hover:-translate-y-0.5 hover:border-[#1B78B4]/60 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#E85D1A] ring-1 ring-[#E8E2D9]">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <FileText className="h-4 w-4 text-slate-400" />
                </div>
                <div className="mt-4">
                  <h3 className="font-bold text-[#14213D]">{supporter.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-[#1B78B4]">{supporter.group}</p>
                  <p className="mt-2 font-mono text-[10px] text-slate-400">
                    {supporter.documentRef}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                onNavigate('donate');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-full bg-[#E85D1A] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#C8460C]"
            >
              Partner With Us via CSR or Sponsorship
            </button>
          </div>
        </div>
      </section>

      {/* Partner Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
          Words From Our Partners
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs"
            >
              <div>
                <Quote className="h-7 w-7 text-[#E85D1A]/40" />
                <p className="mt-3 text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
              </div>
              <div className="mt-5 border-t border-[#E8E2D9] pt-4">
                <p className="font-bold text-[#14213D]">{t.author}</p>
                <p className="text-xs font-semibold text-[#1B78B4]">{t.org}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Documentation & Details Modal */}
      {selectedPartner && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedPartner(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPartner(null)}
              className="absolute top-4 right-4 rounded-full bg-[#FAF8F5] p-2 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-full bg-[#EDF6FC] px-3 py-1 text-xs font-bold text-[#1B78B4]">
              {selectedPartner.group}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#14213D]">
              {selectedPartner.name}
            </h3>

            <div className="mt-4 space-y-3 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-5 text-sm">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Documentation Title</p>
                <p className="mt-0.5 font-bold text-[#14213D]">
                  {selectedPartner.documentationTitle}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Reference / MOU Code</p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#1B78B4]">
                  {selectedPartner.documentRef}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Collaboration Details</p>
                <p className="mt-1 leading-relaxed text-slate-700">{selectedPartner.details}</p>
              </div>

              {selectedPartner.docDataUrl && (
                <div className="border-t border-[#E8E2D9] pt-3">
                  <p className="text-xs font-bold text-slate-500 uppercase">Attached Document</p>
                  {selectedPartner.docDataUrl.startsWith('data:image') ? (
                    <img
                      src={selectedPartner.docDataUrl}
                      alt={selectedPartner.docFileName || 'Partner Document'}
                      className="mt-2 max-h-48 rounded-xl border border-[#E8E2D9] object-contain"
                    />
                  ) : (
                    <a
                      href={selectedPartner.docDataUrl}
                      download={selectedPartner.docFileName || 'partner-document.pdf'}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#14213D] px-4 py-2 text-xs font-bold text-white"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Download {selectedPartner.docFileName || 'Partner Document'}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
