import React, { useState } from 'react';
import {
  ChevronDown,
  Heart,
  Lock,
  Mail,
  Menu,
  Phone,
  Shield,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { NAV_ITEMS, ORG_INFO, PageId } from '../data/ngoData';
import { usePortal } from '../context/PortalContext';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const { currentUser, siteContent } = usePortal();
  const org = siteContent.orgSettings;
  const phoneHref = org.phone.replace(/[^+\d]/g, '');

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    setAboutMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Credibility & Contact Strip */}
      <div className="bg-[#0F2942] text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-sky-200">
              <ShieldCheck className="h-3.5 w-3.5 text-[#F26522]" />
              Reg. No: {ORG_INFO.regNumber}
            </span>
            <span className="hidden text-slate-400 sm:inline">|</span>
            <span className="hidden sm:inline text-slate-300">
              NGO DARPAN: <strong className="text-white">{ORG_INFO.darpan}</strong>
            </span>
            <span className="hidden text-slate-400 md:inline">|</span>
            <span className="hidden md:inline text-slate-300">Estd. 10 Dec 2013 • Durgapur, WB</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={`tel:${phoneHref}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#F26522]" />
              <span>{org.phone}</span>
            </a>
            <a
              href={`mailto:${org.email}`}
              className="hidden items-center gap-1.5 transition hover:text-white sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-[#F26522]" />
              <span>{org.email}</span>
            </a>

            <button
              type="button"
              onClick={() => handleNav('portal')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-sky-100 ring-1 ring-white/15 transition hover:bg-white/20 hover:text-white"
            >
              <Lock className="h-3 w-3 text-[#FF8C4C]" />
              <span>
                {currentUser
                  ? `${currentUser.fullName.split(' ')[0]} • ${
                      currentUser.rights.admin
                        ? 'Admin CMS'
                        : currentUser.rights.content
                        ? 'CMS Editor'
                        : currentUser.rights.member
                        ? 'Member'
                        : 'Donor'
                    }`
                  : 'CMS / Portal Login'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Glass Navbar */}
      <nav className="border-b border-[#E8E2D9] bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex items-center gap-3 text-left"
          >
            <BrandLogo
              size={46}
              className="shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <div>
              <span className="block font-display text-base font-bold leading-tight text-[#14213D] sm:text-lg">
                Durgapur Aradhana
              </span>
              <span className="block text-[11px] font-semibold tracking-wider text-[#1B78B4] uppercase">
                Social Welfare Society
              </span>
            </div>
          </button>

          {/* Desktop Navigation (Members Page tucked inside About Us dropdown) */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              if (item.id === 'about') {
                const isAboutGroup =
                  activePage === 'about' || activePage === 'members' || activePage === 'portal';
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setAboutMenuOpen(true)}
                    onMouseLeave={() => setAboutMenuOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setAboutMenuOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                        isAboutGroup
                          ? 'bg-[#EDF6FC] text-[#1B78B4]'
                          : 'text-slate-700 hover:bg-white hover:text-[#E85D1A]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>

                    {aboutMenuOpen && (
                      <div className="absolute top-full left-0 z-50 w-60 pt-1.5">
                        <div className="overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white p-1.5 shadow-xl">
                          <button
                            type="button"
                            onClick={() => handleNav('about')}
                            className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                              activePage === 'about'
                                ? 'bg-[#EDF6FC] text-[#1B78B4]'
                                : 'text-[#14213D] hover:bg-[#FAF8F5]'
                            }`}
                          >
                            <ShieldCheck className="h-4 w-4 text-[#1B78B4]" />
                            <div>
                              <span className="block">About the Society</span>
                              <span className="text-[10px] font-normal text-slate-500">
                                History, Board &amp; Legal Info
                              </span>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleNav('members')}
                            className={`mt-0.5 flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                              activePage === 'members'
                                ? 'bg-[#EDF6FC] text-[#1B78B4]'
                                : 'text-[#14213D] hover:bg-[#FAF8F5]'
                            }`}
                          >
                            <Users className="h-4 w-4 text-[#E85D1A]" />
                            <div>
                              <span className="block">Members Directory</span>
                              <span className="text-[10px] font-normal text-slate-500">
                                Approved Society Members
                              </span>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleNav('portal')}
                            className={`mt-0.5 flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                              activePage === 'portal'
                                ? 'bg-[#EDF6FC] text-[#1B78B4]'
                                : 'text-[#14213D] hover:bg-[#FAF8F5]'
                            }`}
                          >
                            <Shield className="h-4 w-4 text-[#14213D]" />
                            <div>
                              <span className="block">
                                {currentUser ? 'Open CMS Portal' : 'CMS & Member Login'}
                              </span>
                              <span className="text-[10px] font-normal text-slate-500">
                                Admin, Content &amp; Donor Portal
                              </span>
                            </div>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#EDF6FC] text-[#1B78B4]'
                      : 'text-slate-700 hover:bg-white hover:text-[#E85D1A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleNav('donate')}
              className="inline-flex items-center gap-2 rounded-full bg-[#E85D1A] px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-[#E85D1A]/25 transition hover:bg-[#C8460C] active:scale-[0.99]"
            >
              <Heart className="h-4 w-4 fill-current" />
              <span>Donate Now</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex items-center justify-center rounded-lg border border-[#E8E2D9] bg-white p-2 text-slate-700 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E8E2D9] bg-white px-4 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                      isActive
                        ? 'bg-[#EDF6FC] text-[#1B78B4]'
                        : 'bg-[#FAF8F5] text-slate-700 hover:bg-[#FFF4ED] hover:text-[#E85D1A]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav('members')}
                className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                  activePage === 'members'
                    ? 'bg-[#EDF6FC] text-[#1B78B4]'
                    : 'bg-[#FAF8F5] text-slate-700'
                }`}
              >
                Members (About Us)
              </button>
              <button
                type="button"
                onClick={() => handleNav('portal')}
                className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                  activePage === 'portal'
                    ? 'bg-[#EDF6FC] text-[#1B78B4]'
                    : 'bg-[#0F2942] text-white'
                }`}
              >
                {currentUser ? 'CMS Portal' : 'Portal Login'}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
