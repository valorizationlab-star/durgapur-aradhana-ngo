import React, { useEffect, useState } from 'react';
import { PageId } from './data/ngoData';
import { PortalProvider, usePortal } from './context/PortalContext';
import { applySeoAndFavicon } from './config/siteConfig';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MembersPage } from './pages/MembersPage';
import { InitiativesPage } from './pages/InitiativesPage';
import { EventsPage } from './pages/EventsPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { DonatePage } from './pages/DonatePage';
import { PartnersPage } from './pages/PartnersPage';
import { MediaPage } from './pages/MediaPage';
import { ContactPage } from './pages/ContactPage';
import { PortalAuthPage } from './pages/PortalAuthPage';
import { CmsPortalPage } from './pages/CmsPortalPage';

const AppShell: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('home');
  const { currentUser, siteContent } = usePortal();

  useEffect(() => {
    applySeoAndFavicon(activePage, siteContent.orgSettings?.customLogoDataUrl);
  }, [activePage, siteContent.orgSettings?.customLogoDataUrl]);

  const isPrintAll =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('print') === 'all';

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage onNavigate={setActivePage} />;
      case 'about':
        return <AboutPage onNavigate={setActivePage} />;
      case 'members':
        return <MembersPage onNavigate={setActivePage} />;
      case 'initiatives':
        return <InitiativesPage onNavigate={setActivePage} />;
      case 'events':
        return <EventsPage />;
      case 'get-involved':
        return <GetInvolvedPage />;
      case 'donate':
        return <DonatePage />;
      case 'partners':
        return <PartnersPage onNavigate={setActivePage} />;
      case 'media':
        return <MediaPage />;
      case 'contact':
        return <ContactPage />;
      case 'portal':
        return currentUser ? <CmsPortalPage onNavigate={setActivePage} /> : <PortalAuthPage />;
      default:
        return <HomePage onNavigate={setActivePage} />;
    }
  };

  if (isPrintAll) {
    const sections: { label: string; node: React.ReactNode }[] = [
      { label: '01 • Home Page', node: <HomePage onNavigate={setActivePage} /> },
      { label: '02 • About Us', node: <AboutPage onNavigate={setActivePage} /> },
      { label: '02B • Society Members (Under About Us)', node: <MembersPage onNavigate={setActivePage} /> },
      { label: '03 • Our Initiatives', node: <InitiativesPage onNavigate={setActivePage} /> },
      { label: '04 • Events & Gallery', node: <EventsPage /> },
      { label: '05 • Get Involved', node: <GetInvolvedPage showAllTabs /> },
      { label: '06 • Donate & CSR', node: <DonatePage /> },
      { label: '07 • Sponsors & Partners', node: <PartnersPage onNavigate={setActivePage} /> },
      { label: '08 • Media & Publications', node: <MediaPage /> },
      { label: '09 • Contact Us', node: <ContactPage /> },
      { label: '10 • Society Portal & CMS Login', node: <PortalAuthPage /> },
    ];

    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#14213D]">
        <Navbar activePage="home" onNavigate={setActivePage} />
        <div className="border-b border-[#E8E2D9] bg-[#0F2942] px-6 py-4 text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#FF8C4C] uppercase">
                UI Design Showcase • Client Review Deck
              </p>
              <h1 className="font-display text-xl font-bold">
                Durgapur Aradhana Social Welfare Society — Complete Website &amp; CMS UI
              </h1>
            </div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              Modern UI Preview
            </span>
          </div>
        </div>
        <main>
          {sections.map((sec, idx) => (
            <section key={sec.label} className={idx > 0 ? 'print-section-break' : ''}>
              <div className="border-y border-[#E8E2D9] bg-[#EDF6FC] px-6 py-2">
                <div className="mx-auto max-w-7xl text-xs font-bold tracking-wider text-[#1B78B4] uppercase">
                  {sec.label}
                </div>
              </div>
              {sec.node}
            </section>
          ))}
        </main>
        <Footer onNavigate={setActivePage} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#14213D]">
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={setActivePage} />
    </div>
  );
};

export function App() {
  return (
    <PortalProvider>
      <AppShell />
    </PortalProvider>
  );
}

export default App;
