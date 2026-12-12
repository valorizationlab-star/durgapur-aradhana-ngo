import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Facebook, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ORG_INFO } from '../data/ngoData';
import { usePortal } from '../context/PortalContext';

export const ContactPage: React.FC = () => {
  const { siteContent } = usePortal();
  const org = siteContent.orgSettings;
  const phoneHref = org.phone.replace(/[^+\d]/g, '');
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pb-16">
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#EDF6FC] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#1B78B4] uppercase">
            Get In Touch
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Reach out to collaborate on health camps, donate in-kind supplies, inquire about CSR
            sponsorships, or visit our registered office in A-Zone, Durgapur.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details + Map Card */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4ED] text-[#E85D1A]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Registered Address
                  </h2>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-[#14213D]">
                    {org.address}
                  </p>
                  <a
                    href={org.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#1B78B4] hover:underline"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#E8E2D9] pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FC] text-[#1B78B4]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Email
                  </h2>
                  <a
                    href={`mailto:${org.email}`}
                    className="mt-1 block break-all text-sm font-bold text-[#14213D] hover:text-[#E85D1A]"
                  >
                    {org.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#E8E2D9] pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FC] text-[#1B78B4]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Phone
                  </h2>
                  <a
                    href={`tel:${phoneHref}`}
                    className="mt-1 block text-sm font-bold text-[#14213D] hover:text-[#E85D1A]"
                  >
                    {org.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#E8E2D9] pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#1D4ED8]">
                  <Facebook className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Social Media
                  </h2>
                  <a
                    href={ORG_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#1B78B4] hover:underline"
                  >
                    <span>{ORG_INFO.facebookDisplay}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Location Preview Card */}
            <div className="overflow-hidden rounded-3xl border border-[#CBE1F2] bg-gradient-to-br from-[#0F2942] to-[#1B78B4] p-6 text-white">
              <p className="text-xs font-bold tracking-wider text-sky-200 uppercase">
                Visit Our Durgapur Office
              </p>
              <h3 className="mt-1 font-display text-xl font-bold">A-Zone, Durgapur — 713204</h3>
              <p className="mt-2 text-xs leading-relaxed text-sky-100">{org.address}</p>
              <a
                href={org.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#14213D] transition hover:bg-sky-50"
              >
                <MapPin className="h-4 w-4 text-[#E85D1A]" />
                <span>Get Directions in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
            {sent ? (
              <div className="space-y-4 py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#14213D]">
                  Inquiry Preview Captured
                </h2>
                <p className="mx-auto max-w-md text-sm text-slate-600">
                  Thank you{form.name ? `, ${form.name}` : ''}! Your message regarding{' '}
                  <strong>{form.subject}</strong> is ready. For immediate assistance, call{' '}
                  <strong>{org.phone}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
                  }}
                  className="rounded-xl bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                    Inquiry Form
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#14213D]">
                    Send Us a Message
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Your Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full Name"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Topic</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    >
                      <option>General Inquiry</option>
                      <option>Volunteer / Internship Inquiry</option>
                      <option>CSR &amp; Sponsorship Collaboration</option>
                      <option>In-Kind Donation Drop-off</option>
                      <option>Health Camp Request</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we collaborate or assist?"
                    className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#C8460C]"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
