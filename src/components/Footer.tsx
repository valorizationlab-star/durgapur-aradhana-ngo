import React from 'react';
import { ExternalLink, Heart, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { NAV_ITEMS, ORG_INFO, PageId } from '../data/ngoData';
import { usePortal } from '../context/PortalContext';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { siteContent } = usePortal();
  const org = siteContent.orgSettings;
  const phoneHref = org.phone.replace(/[^+\d]/g, '');

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F2942] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-1.5 shadow-sm">
                <BrandLogo size={42} />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white leading-tight">
                  Durgapur Aradhana
                </h3>
                <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                  Social Welfare Society
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              A non-profit, community-driven organization empowering underprivileged sections of society
              across Durgapur through healthcare, education, sports, culture, and welfare since 2013.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-sky-200">
              <ShieldCheck className="h-4 w-4 text-[#F26522]" />
              <span>WB Act 1961 • Reg. {ORG_INFO.regNumber}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold tracking-wider text-white uppercase">Explore</h4>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="text-slate-300 transition hover:text-[#F26522]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('donate')}
                  className="font-semibold text-[#F26522] transition hover:text-orange-300"
                >
                  Donate
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('members')}
                  className="text-slate-300 transition hover:text-[#F26522]"
                >
                  Members
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('portal')}
                  className="text-sky-300 transition hover:text-white"
                >
                  CMS Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Transparency */}
          <div>
            <h4 className="text-sm font-bold tracking-wider text-white uppercase">
              Legal &amp; Registration
            </h4>
            <dl className="mt-4 space-y-2 text-xs text-slate-300">
              <div className="flex justify-between gap-2 border-b border-white/10 pb-1.5">
                <dt className="text-slate-400">Registration No.</dt>
                <dd className="font-semibold text-white">{ORG_INFO.regNumber}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-white/10 pb-1.5">
                <dt className="text-slate-400">Registered On</dt>
                <dd className="font-semibold text-white">{ORG_INFO.regDate}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-white/10 pb-1.5">
                <dt className="text-slate-400">PAN Number</dt>
                <dd className="font-semibold text-white">{ORG_INFO.pan}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-white/10 pb-1.5">
                <dt className="text-slate-400">NGO DARPAN</dt>
                <dd className="font-semibold text-white">{ORG_INFO.darpan}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">12A &amp; 80G</dt>
                <dd className="font-semibold text-amber-300">{ORG_INFO.cert12A80G}</dd>
              </div>
            </dl>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold tracking-wider text-white uppercase">Reach Us</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F26522]" />
                <span>{org.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F26522]" />
                <a href={`tel:${phoneHref}`} className="hover:text-white">
                  {org.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F26522]" />
                <a href={`mailto:${org.email}`} className="break-all hover:text-white">
                  {org.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={org.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-sky-200 transition hover:bg-white/20"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {ORG_INFO.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="h-3.5 w-3.5 fill-[#F26522] text-[#F26522]" /> for Community
            Upliftment in Durgapur, West Bengal.
          </p>
        </div>
      </div>
    </footer>
  );
};
