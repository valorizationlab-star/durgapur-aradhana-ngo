import React from 'react';
import {
  Award,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileText,
  Heart,
  Lock,
  Users,
} from 'lucide-react';
import { ABOUT_CONTENT, ORG_INFO, PageId } from '../data/ngoData';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePortal } from '../context/PortalContext';

interface AboutPageProps {
  onNavigate?: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { siteContent } = usePortal();
  return (
    <div className="pb-16">
      {/* Page Hero */}
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#EDF6FC] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#1B78B4] uppercase">
            About The Society
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
            Rooted in Empathy Since 2013
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            From a dedicated grassroots collective in Durgapur to a formally registered social
            welfare institution impacting thousands of lives each year.
          </p>
        </div>
      </section>

      {/* History & Founding */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
              History &amp; Founding of the Society
            </h2>
            {ABOUT_CONTENT.history.map((para, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-700">
                {para}
              </p>
            ))}

            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E8E2D9] bg-white p-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">Founded</p>
                <p className="mt-1 font-display text-lg font-bold text-[#E85D1A]">10 Dec 2013</p>
              </div>
              <div className="rounded-2xl border border-[#E8E2D9] bg-white p-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">Reg. Number</p>
                <p className="mt-1 font-display text-lg font-bold text-[#1B78B4]">
                  {ORG_INFO.regNumber}
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-[#E8E2D9] bg-white p-4 sm:col-span-1">
                <p className="text-xs font-semibold text-slate-500 uppercase">Headquarters</p>
                <p className="mt-1 font-display text-lg font-bold text-[#14213D]">A-Zone, Durgapur</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E8E2D9] bg-white p-3 shadow-sm">
              <img
                src="/images/cultural-welfare.jpg"
                alt="Community cultural and welfare gathering"
                className="h-72 w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives & Values */}
      <section className="border-y border-[#E8E2D9] bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
              Core Objectives
            </h2>
            <ul className="mt-6 space-y-3.5">
              {ABOUT_CONTENT.objectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1B78B4]" />
                  <span className="text-sm leading-relaxed text-slate-700">{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
              Core Values
            </h2>
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {ABOUT_CONTENT.values.map((val, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-5 ${
                    idx === ABOUT_CONTENT.values.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-[#E85D1A]" />
                    <h3 className="font-bold text-[#14213D]">{val.name}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership, Advisory Board & Volunteers */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold tracking-widest text-[#E85D1A] uppercase">
            Governance &amp; Stewardship
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#14213D]">
            Board Members, Advisors &amp; Key Volunteers
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Executive Committee */}
          <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4ED] text-[#E85D1A]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#14213D]">Executive Committee</h3>
            </div>
            <div className="mt-5 divide-y divide-[#E8E2D9]">
              {siteContent.executiveCommittee.map((member, i) => (
                <div key={i} className="flex items-center justify-between py-3.5 text-sm">
                  <span className="font-semibold text-slate-600">{member.role}</span>
                  <span className="rounded-lg bg-[#FAF8F5] px-3 py-1 font-semibold text-[#14213D] ring-1 ring-[#E8E2D9]">
                    {member.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Advisory Board */}
          <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF6FC] text-[#1B78B4]">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#14213D]">Advisory Board</h3>
            </div>
            <div className="mt-5 space-y-3">
              {siteContent.advisoryBoard.map((advisor, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between gap-1 rounded-2xl bg-[#FAF8F5] p-4 ring-1 ring-[#E8E2D9] sm:flex-row sm:items-center"
                >
                  <span className="font-bold text-[#14213D]">{advisor.name}</span>
                  <span className="text-xs font-semibold text-[#1B78B4]">{advisor.affiliation}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Volunteers & Hidden Members Directory Access */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#CBE1F2] bg-[#EDF6FC] p-7 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B78B4] text-white">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#14213D]">Key Volunteers</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-700">
                {ABOUT_CONTENT.volunteersNote}
              </p>
            </div>
          </div>

          {onNavigate && (
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onNavigate('members');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1B78B4]"
              >
                <Users className="h-4 w-4 text-[#FF8C4C]" />
                <span>Members Directory</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('portal');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[#1B78B4] bg-white px-4 py-2.5 text-xs font-bold text-[#1B78B4] transition hover:bg-[#FAF8F5]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>CMS &amp; Portal Login</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Legal Status & Registration Details */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E8E2D9] bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <FileCheck2 className="h-7 w-7 text-[#1B78B4]" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#14213D]">
                Legal Status &amp; Registration Details
              </h2>
              <p className="text-sm text-slate-500">
                Public compliance and statutory disclosures for donors, CSR partners, and citizens.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Name of the Society', ORG_INFO.name],
              ['Registered Under', ORG_INFO.regAct],
              ['Registration Number', ORG_INFO.regNumber],
              ['Date of Registration', ORG_INFO.regDate],
              ['PAN Number', ORG_INFO.pan],
              ['NGO DARPAN', ORG_INFO.darpan],
              ['12A & 80G Certification', ORG_INFO.cert12A80G],
              ['Contact Email', siteContent.orgSettings.email],
              ['Contact Phone', siteContent.orgSettings.phone],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  {label}
                </p>
                <p className="mt-1 break-words text-sm font-bold text-[#14213D]">{value}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4 sm:col-span-2 lg:col-span-3">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Registered Office Address
              </p>
              <p className="mt-1 text-sm font-bold text-[#14213D]">
                {siteContent.orgSettings.address}
              </p>
            </div>
          </div>

          {/* Statutory Documents & Certificates */}
          <div className="mt-8 border-t border-[#E8E2D9] pt-6">
            <h3 className="font-display text-xl font-bold text-[#14213D]">
              Official Statutory Documents &amp; Certificates
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Configured in <code>src/config/siteConfig.ts</code> (drop scanned PDFs into{' '}
              <code>public/docs/</code> to activate download links).
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SITE_CONFIG.legal.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#1B78B4]" />
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          doc.status === 'Verified'
                            ? 'bg-emerald-100 text-emerald-800'
                            : doc.status === 'Revalidation Stage'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {doc.status}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-bold text-[#14213D]">{doc.title}</h4>
                    <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#1B78B4]">
                      {doc.referenceNo}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{doc.notes}</p>
                  </div>

                  <div className="mt-3 pt-2">
                    {doc.filePath ? (
                      <a
                        href={doc.filePath}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1B78B4]"
                      >
                        <span>View Document</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-block rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-400 ring-1 ring-[#E8E2D9]">
                        File path not added yet
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
