import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Heart,
  HeartHandshake,
  MapPin,
  Palette,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trophy,
  Users,
} from 'lucide-react';
import {
  FOCUS_AREAS,
  MediaAttachment,
  ORG_INFO,
  PageId,
  TESTIMONIALS,
} from '../data/ngoData';
import { usePortal } from '../context/PortalContext';
import { UpiQrCard } from '../components/UpiQrCard';
import { SingleMediaRenderer } from '../components/MediaViewer';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const focusIconMap: Record<string, React.ReactNode> = {
  health: <Stethoscope className="h-6 w-6" />,
  education: <BookOpen className="h-6 w-6" />,
  culture: <Palette className="h-6 w-6" />,
  welfare: <HeartHandshake className="h-6 w-6" />,
  sports: <Trophy className="h-6 w-6" />,
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { siteContent } = usePortal();
  const [selectedFocus, setSelectedFocus] = useState(FOCUS_AREAS[0].id);
  const activeFocus = FOCUS_AREAS.find((f) => f.id === selectedFocus) ?? FOCUS_AREAS[0];
  const flagshipEvent = siteContent.upcomingEvents[0];

  // Build rotatory slides from CMS-controlled Upcoming Events
  const rotatorySlides = useMemo(() => {
    const slides: {
      slideId: string;
      eventTitle: string;
      tag: string;
      dates: string;
      venue: string;
      description: string;
      media: MediaAttachment;
    }[] = [];

    siteContent.upcomingEvents
      .filter((ev) => ev.showInRotatory !== false)
      .forEach((ev) => {
        const mediaList =
          ev.media && ev.media.length > 0
            ? ev.media
            : [
                {
                  id: `${ev.id}-fallback`,
                  kind: 'image' as const,
                  url: '/images/hero-community.jpg',
                  caption: ev.title,
                },
              ];

        mediaList.forEach((m) => {
          slides.push({
            slideId: `${ev.id}-${m.id}`,
            eventTitle: ev.title,
            tag: ev.tag,
            dates: ev.dates,
            venue: ev.venue,
            description: ev.description,
            media: m,
          });
        });
      });

    return slides;
  }, [siteContent.upcomingEvents]);

  const [slideIdx, setSlideIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const safeSlideIdx = rotatorySlides.length > 0 ? slideIdx % rotatorySlides.length : 0;
  const currentSlide = rotatorySlides[safeSlideIdx];

  useEffect(() => {
    if (
      !siteContent.rotatoryConfig?.enabled ||
      !isAutoPlaying ||
      rotatorySlides.length <= 1 ||
      currentSlide?.media.kind === 'video'
    ) {
      return;
    }
    const ms = Math.max(2, siteContent.rotatoryConfig?.intervalSeconds || 4) * 1000;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % rotatorySlides.length);
    }, ms);
    return () => window.clearInterval(timer);
  }, [
    siteContent.rotatoryConfig?.enabled,
    siteContent.rotatoryConfig?.intervalSeconds,
    isAutoPlaying,
    rotatorySlides.length,
    currentSlide?.media.kind,
  ]);

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2942] via-[#13385A] to-[#1B5E8A] text-white">
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#E85D1A]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9D66]" />
              <span>Registered Non-Profit • Serving Durgapur Since 10 Dec 2013</span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              Empowering Lives Through{' '}
              <span className="text-[#FF8C4C]">Health, Education &amp; Culture</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {siteContent.welcome}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => go('donate')}
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D1A] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#E85D1A]/30 transition hover:bg-[#C8460C]"
              >
                <Heart className="h-4 w-4 fill-current" />
                <span>Support a Cause</span>
              </button>
              <button
                type="button"
                onClick={() => go('get-involved')}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Users className="h-4 w-4" />
                <span>Become a Volunteer</span>
              </button>
              <button
                type="button"
                onClick={() => go('initiatives')}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-sky-200 transition hover:text-white"
              >
                <span>Explore Initiatives</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-2xl">
              <img
                src="/images/hero-community.jpg"
                alt="Durgapur Aradhana Social Welfare Society community outreach"
                className="h-72 w-full rounded-2xl object-cover sm:h-88"
              />
              <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-[#0B1F33]/85 p-3.5 text-center">
                <div>
                  <p className="font-display text-xl font-bold text-[#FF8C4C]">12+ Yrs</p>
                  <p className="text-[11px] text-slate-300">Grassroots Service</p>
                </div>
                <div className="border-x border-white/10">
                  <p className="font-display text-xl font-bold text-sky-300">2,024+</p>
                  <p className="text-[11px] text-slate-300">Clothes Drive Goal</p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-emerald-300">5 Pillars</p>
                  <p className="text-[11px] text-slate-300">Holistic Welfare</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CMS-Controlled Current Events Image/Video Rotatory System */}
      {siteContent.rotatoryConfig?.enabled !== false && rotatorySlides.length > 0 && currentSlide && (
        <section className="border-b border-[#E8E2D9] bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#E85D1A] uppercase">
                  Live Event Showcase
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
                  {siteContent.rotatoryConfig?.heading || 'Current Events & Community Highlights'}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {rotatorySlides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsAutoPlaying((p) => !p)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2 text-xs font-bold text-[#14213D] hover:bg-[#EDF6FC]"
                    >
                      {isAutoPlaying ? (
                        <Pause className="h-3.5 w-3.5 text-[#E85D1A]" />
                      ) : (
                        <Play className="h-3.5 w-3.5 text-emerald-600" />
                      )}
                      <span>{isAutoPlaying ? 'Pause' : 'Auto-Rotate'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx(
                          (safeSlideIdx - 1 + rotatorySlides.length) % rotatorySlides.length
                        )
                      }
                      className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] p-2 text-[#14213D] hover:bg-[#EDF6FC]"
                      aria-label="Previous event slide"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((safeSlideIdx + 1) % rotatorySlides.length)}
                      className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] p-2 text-[#14213D] hover:bg-[#EDF6FC]"
                      aria-label="Next event slide"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 grid overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#FAF8F5] shadow-sm lg:grid-cols-12">
              <div className="relative bg-slate-950 lg:col-span-7">
                <SingleMediaRenderer
                  item={currentSlide.media}
                  altFallback={currentSlide.eventTitle}
                  className="h-72 w-full object-cover sm:h-96"
                />
                {currentSlide.media.caption && (
                  <div className="bg-[#0F2942]/90 px-4 py-2 text-xs font-medium text-sky-100">
                    {currentSlide.media.caption}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D1A]/10 px-3 py-1 text-xs font-bold text-[#E85D1A]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {currentSlide.tag}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      Slide {safeSlideIdx + 1} of {rotatorySlides.length}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#14213D]">
                    {currentSlide.eventTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {currentSlide.description}
                  </p>
                  <div className="mt-4 space-y-1.5 text-xs font-semibold text-[#1B78B4]">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {currentSlide.dates}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      {currentSlide.venue}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {rotatorySlides.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                      {rotatorySlides.map((s, i) => (
                        <button
                          key={s.slideId}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          className={`h-2 rounded-full transition-all ${
                            i === safeSlideIdx ? 'w-7 bg-[#E85D1A]' : 'w-2 bg-slate-300'
                          }`}
                          aria-label={`Show slide ${i + 1}`}
                        />
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => go('events')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1B78B4]"
                    >
                      <span>View All Events</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => go('donate')}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E85D1A] px-4 py-2.5 text-xs font-bold text-[#E85D1A] transition hover:bg-[#FFF4ED]"
                    >
                      <span>Support Event</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mission & Vision Split Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-[#F5D6C3] bg-gradient-to-br from-[#FFF6F0] to-white p-8 shadow-xs">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E85D1A]/15 text-[#E85D1A]">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#14213D]">Our Mission</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">{siteContent.mission}</p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#CBE1F2] bg-gradient-to-br from-[#F0F7FC] to-white p-8 shadow-xs">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B78B4]/15 text-[#1B78B4]">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#14213D]">Our Vision</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">{siteContent.vision}</p>
          </div>
        </div>
      </section>

      {/* Key Focus Areas Interactive Showcase */}
      <section className="bg-white py-16 border-y border-[#E8E2D9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#E85D1A] uppercase">
                What Drives Us
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#14213D] sm:text-4xl">
                Key Focus Areas
              </h2>
            </div>
            <button
              type="button"
              onClick={() => go('initiatives')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1B78B4] hover:text-[#0F2942]"
            >
              <span>View Full Initiatives Directory</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Interactive Pillar Tabs + Detail Card */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {FOCUS_AREAS.map((area) => {
                const isSelected = area.id === selectedFocus;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedFocus(area.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-[#1B78B4] bg-[#EDF6FC] shadow-xs'
                        : 'border-[#E8E2D9] bg-[#FAF8F5] hover:border-[#E85D1A]/40 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          isSelected
                            ? 'bg-[#1B78B4] text-white'
                            : 'bg-white text-[#E85D1A] ring-1 ring-[#E8E2D9]'
                        }`}
                      >
                        {focusIconMap[area.id]}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#14213D]">{area.title}</h3>
                        <p className="text-xs font-medium text-slate-500">{area.badge}</p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition ${
                        isSelected ? 'text-[#1B78B4] translate-x-0.5' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="rounded-3xl border border-[#E8E2D9] bg-[#FAF8F5] p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E85D1A]/10 px-3.5 py-1 text-xs font-bold text-[#E85D1A]">
                  {activeFocus.badge}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {activeFocus.points.length} Core Interventions
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#14213D] sm:text-3xl">
                {activeFocus.title}
              </h3>

              <ul className="mt-6 space-y-3.5">
                {activeFocus.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-2xs ring-1 ring-[#E8E2D9]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDF6FC] text-xs font-bold text-[#1B78B4]">
                      {idx + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-slate-700">{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => go('initiatives')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B78B4]"
                >
                  <span>Read Program Details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go('donate')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E85D1A] px-5 py-2.5 text-sm font-semibold text-[#E85D1A] transition hover:bg-[#FFF4ED]"
                >
                  <span>Fund This Pillar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Upcoming Event Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#14213D] via-[#1B3A5C] to-[#1B78B4] text-white shadow-xl">
          <div className="grid items-center gap-8 p-8 md:grid-cols-12 md:p-12">
            <div className="space-y-4 md:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D1A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <Calendar className="h-3.5 w-3.5" />
                {flagshipEvent.tag}
              </span>
              <h2 className="font-display text-2xl font-bold sm:text-4xl">{flagshipEvent.title}</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-sky-100 sm:text-base">
                {flagshipEvent.description}
              </p>
              <div className="flex flex-wrap gap-5 pt-1 text-sm font-semibold text-amber-200">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {flagshipEvent.dates}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {flagshipEvent.venue}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <button
                type="button"
                onClick={() => go('events')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#14213D] transition hover:bg-sky-50 md:w-auto"
              >
                <span>Guidelines &amp; Schedule</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go('donate')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20 md:w-auto"
              >
                <span>Sponsor Fair Stall / CSR</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Donate & Direct Bank / UPI Preview */}
      <section className="border-y border-[#E8E2D9] bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <span className="text-xs font-bold tracking-widest text-[#E85D1A] uppercase">
              Direct &amp; Transparent Giving
            </span>
            <h2 className="font-display text-3xl font-bold text-[#14213D] sm:text-4xl">
              Every Contribution Fuels Real Ground Impact
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Support free health check-up camps, student educational kits, winter blanket drives,
              and cultural heritage festivals. Donate directly via ICICI Bank transfer, UPI QR scan,
              or our interactive online donation receipt portal.
            </p>

            <div className="grid gap-3 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Bank &amp; Branch</p>
                <p className="mt-0.5 font-bold text-[#14213D]">
                  {siteContent.bank.bankName} — {siteContent.bank.branch}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Account Number</p>
                <p className="mt-0.5 font-mono font-bold text-[#14213D]">
                  {siteContent.bank.accountNumber}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">IFSC Code</p>
                <p className="mt-0.5 font-mono font-bold text-[#14213D]">{siteContent.bank.ifsc}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">PAN / DARPAN</p>
                <p className="mt-0.5 font-semibold text-[#14213D]">
                  {ORG_INFO.pan} • {ORG_INFO.darpan}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => go('donate')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#C8460C]"
              >
                <Heart className="h-4 w-4 fill-current" />
                <span>Open Donation Portal</span>
              </button>
              <button
                type="button"
                onClick={() => go('about')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E8E2D9] bg-white px-5 py-3 text-sm font-semibold text-[#14213D] transition hover:bg-[#FAF8F5]"
              >
                <ShieldCheck className="h-4 w-4 text-[#1B78B4]" />
                <span>View Legal Credentials</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <UpiQrCard />
          </div>
        </div>
      </section>

      {/* Supporters Marquee & Voices */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#1B78B4] uppercase">
              Trusted Across Durgapur &amp; South Bengal
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#14213D]">
              Our Institutional Partners &amp; Well-Wishers
            </h2>
          </div>
        </div>

        {/* Continuous Marquee */}
        <div className="mt-8 overflow-hidden border-y border-[#E8E2D9] bg-white py-5">
          <div className="animate-marquee gap-4 px-4">
            {[...siteContent.partners, ...siteContent.partners].map((supporter, i) => (
              <div
                key={i}
                className="flex shrink-0 items-center gap-2.5 rounded-full border border-[#E8E2D9] bg-[#FAF8F5] px-5 py-2.5"
              >
                <span className="h-2 w-2 rounded-full bg-[#E85D1A]" />
                <span className="text-sm font-bold text-[#14213D]">{supporter.name}</span>
                <span className="text-xs text-slate-500">({supporter.group})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        {(siteContent.testimonials ?? TESTIMONIALS).length > 0 && (
          <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            {(siteContent.testimonials ?? TESTIMONIALS).map((t, i) => (
              <div
                key={t.id || i}
                className="flex flex-col justify-between rounded-2xl border border-[#E8E2D9] bg-white p-6 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote className="h-7 w-7 text-[#E85D1A]/40" />
                    {t.type && (
                      <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[10px] font-bold text-[#E85D1A] ring-1 ring-[#E8E2D9]">
                        {t.type}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                </div>
                <div className="mt-5 border-t border-[#E8E2D9] pt-4">
                  <p className="text-sm font-bold text-[#14213D]">{t.author}</p>
                  <p className="text-xs font-medium text-[#1B78B4]">{t.org}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
