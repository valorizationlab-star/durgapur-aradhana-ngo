import React, { useState } from 'react';
import { Award, Briefcase, CheckCircle2, FileDown, IdCard, Send, Users } from 'lucide-react';

type InvolvedTab = 'volunteer' | 'internship' | 'membership';

interface GetInvolvedPageProps {
  showAllTabs?: boolean;
}

export const GetInvolvedPage: React.FC<GetInvolvedPageProps> = ({ showAllTabs = false }) => {
  const [activeTab, setActiveTab] = useState<InvolvedTab>('volunteer');
  const [submittedType, setSubmittedType] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    interest: 'Health Camps & Medicine Distribution',
    membershipTier: 'Associate Member',
    duration: '1 Month',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedType(activeTab);
  };

  return (
    <div className="pb-16">
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#FFF4ED] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#E85D1A] uppercase">
            Be The Change
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
            Get Involved With Us
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Collective action leads to meaningful change. Whether you want to volunteer your time,
            pursue a social-sector internship, or register as an official society member, your
            support transforms lives.
          </p>

          {/* 3-Tab Switcher */}
          <div className="mt-8 inline-flex flex-wrap gap-2 rounded-2xl border border-[#E8E2D9] bg-white p-1.5 shadow-2xs">
            <button
              type="button"
              onClick={() => {
                setActiveTab('volunteer');
                setSubmittedType(null);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                activeTab === 'volunteer'
                  ? 'bg-[#E85D1A] text-white'
                  : 'text-slate-700 hover:bg-[#FAF8F5]'
              }`}
            >
              <Users className="h-4 w-4" />
              Volunteer Opportunities
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('internship');
                setSubmittedType(null);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                activeTab === 'internship'
                  ? 'bg-[#1B78B4] text-white'
                  : 'text-slate-700 hover:bg-[#FAF8F5]'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Internship Programs
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('membership');
                setSubmittedType(null);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                activeTab === 'membership'
                  ? 'bg-[#14213D] text-white'
                  : 'text-slate-700 hover:bg-[#FAF8F5]'
              }`}
            >
              <IdCard className="h-4 w-4" />
              Membership Registration
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Details Column */}
          <div className="space-y-6 lg:col-span-7">
            {(showAllTabs || activeTab === 'volunteer') && (
              <>
                <div className="rounded-3xl border border-[#E8E2D9] bg-white p-8 shadow-2xs">
                  <h2 className="font-display text-2xl font-bold text-[#14213D]">
                    Volunteer Opportunities
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Whether you can give a few hours a week or participate during flagship events,
                    your time and skills are deeply valued across these areas:
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {[
                      'Assisting in health camps: registration, crowd management & medicine distribution',
                      'Supporting educational programs: teaching, mentoring & learning activities',
                      'Helping in clothes donation drives: collecting, sorting, packaging & distribution',
                      'Coordinating cultural events, talent shows, drama logistics & documentation',
                      'Participating in street plays, rallies & awareness campaigns on hygiene & social issues',
                      'Engaging in youth sports coaching and tournament coordination',
                    ].map((area, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 rounded-2xl bg-[#FAF8F5] p-3.5 text-xs leading-relaxed text-slate-700 ring-1 ring-[#E8E2D9]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D1A]" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-[#CBE1F2] bg-[#EDF6FC] p-7">
                  <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#14213D]">
                    <Award className="h-5 w-5 text-[#1B78B4]" />
                    Volunteer Benefits
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    <li>• Official Certificate of Appreciation</li>
                    <li>• Opportunity to develop social leadership and organizational skills</li>
                    <li>• Lasting satisfaction of giving back directly to your community</li>
                  </ul>
                </div>
              </>
            )}

            {(showAllTabs || activeTab === 'internship') && (
              <>
                <div className="rounded-3xl border border-[#E8E2D9] bg-white p-8 shadow-2xs">
                  <h2 className="font-display text-2xl font-bold text-[#14213D]">
                    Structured Internship Programs
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Hands-on social sector experience available year-round, tailored to academic
                    requirements for college/university students (any stream) and fresh graduates.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#FAF8F5] p-4 ring-1 ring-[#E8E2D9]">
                      <p className="text-xs font-bold text-[#1B78B4] uppercase">Duration</p>
                      <p className="mt-1 text-sm font-semibold text-[#14213D]">
                        Flexible (2 weeks to 3 months) • Part-time &amp; Full-time options
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#FAF8F5] p-4 ring-1 ring-[#E8E2D9]">
                      <p className="text-xs font-bold text-[#1B78B4] uppercase">Eligibility</p>
                      <p className="mt-1 text-sm font-semibold text-[#14213D]">
                        College/university students &amp; fresh graduates
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-6 text-sm font-bold text-[#14213D] uppercase">
                    Internship Areas
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {[
                      'Community outreach and fieldwork (health, education, and welfare projects)',
                      'Content creation and social media for awareness campaigns',
                      'Event planning and coordination for large-scale social fairs',
                      'Fundraising and donor engagement',
                      'Research and reporting for impact assessment and proposal writing',
                    ].map((area, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B78B4]" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-[#F5D6C3] bg-[#FFF4ED] p-7">
                  <h3 className="font-display text-xl font-bold text-[#14213D]">Interns Receive</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    <li>• Official Certificate of Completion</li>
                    <li>• Letter of Recommendation (based on performance)</li>
                    <li>• Real-world exposure to grassroots community work</li>
                  </ul>
                </div>
              </>
            )}

            {(showAllTabs || activeTab === 'membership') && (
              <>
                <div className="rounded-3xl border border-[#E8E2D9] bg-white p-8 shadow-2xs">
                  <h2 className="font-display text-2xl font-bold text-[#14213D]">
                    Membership Registration
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Stay actively connected to ground initiatives. Membership is open to everyone
                    committed to service, equality, and community development.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {[
                      {
                        title: 'Associate Member',
                        desc: 'For individuals who want to support, volunteer, and stay updated.',
                      },
                      {
                        title: 'Life Member',
                        desc: 'For individuals or families making a lifelong commitment to our cause.',
                      },
                      {
                        title: 'Institutional / Corporate',
                        desc: 'For organizations interested in CSR, partnerships, and sponsorship.',
                      },
                    ].map((tier) => (
                      <div
                        key={tier.title}
                        className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4"
                      >
                        <h3 className="font-bold text-[#14213D]">{tier.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{tier.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#14213D] uppercase">Member Benefits</h3>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700">
                        <li>• Invitation to all society events and meetings</li>
                        <li>• Eligibility to participate in committees &amp; planning teams</li>
                        <li>• Regular newsletters and activity updates</li>
                        <li>• Recognition on website and annual reports</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#14213D] uppercase">How to Register</h3>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700">
                        <li>1. Submit online form or collect paper form at our A-Zone office</li>
                        <li>2. Complete verification with nominal membership fee</li>
                        <li>3. E-membership card issued upon verification</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setSubmittedType('membership-form-info')}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#1B78B4] bg-[#EDF6FC] px-4 py-2.5 text-xs font-bold text-[#1B78B4] transition hover:bg-[#1B78B4] hover:text-white"
                    >
                      <FileDown className="h-4 w-4" />
                      <span>Preview Printable Membership Form Summary</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Application UI Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-sm">
              {submittedType ? (
                <div className="space-y-4 py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#14213D]">
                    {submittedType === 'membership-form-info'
                      ? 'Membership Form Checklist Ready'
                      : 'Interest Recorded (UI Preview)'}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {submittedType === 'membership-form-info'
                      ? 'Bring ID proof and your chosen tier selection (Associate, Life, or Institutional) to 18 Roomed Hostel, Room No-18E, A-Zone, Durgapur-713204, or submit via the form.'
                      : `Thank you${
                          formState.fullName ? `, ${formState.fullName}` : ''
                        }! Your ${activeTab} application preview is ready. Once backend integration is connected, submissions will dispatch directly to aradhanawelfaresociety@gmai.com.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedType(null)}
                    className="rounded-xl bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    Submit Another Response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                      Online Registration UI
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#14213D]">
                      {activeTab === 'volunteer' && 'Apply as a Volunteer'}
                      {activeTab === 'internship' && 'Apply for Internship'}
                      {activeTab === 'membership' && 'Register for Membership'}
                    </h3>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formState.fullName}
                      onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">Phone</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXXXXXXX"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                      />
                    </div>
                  </div>

                  {activeTab === 'volunteer' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        Preferred Contribution Area
                      </label>
                      <select
                        value={formState.interest}
                        onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                      >
                        <option>Health Camps &amp; Medicine Distribution</option>
                        <option>Teaching &amp; Education Mentoring</option>
                        <option>Clothes Donation Drives</option>
                        <option>Cultural Events &amp; Documentation</option>
                        <option>Awareness Campaigns &amp; Street Plays</option>
                        <option>Sports Coaching &amp; Youth Programs</option>
                      </select>
                    </div>
                  )}

                  {(showAllTabs || activeTab === 'internship') && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600">
                          Internship Track
                        </label>
                        <select
                          value={formState.interest}
                          onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2.5 text-sm outline-none focus:border-[#1B78B4]"
                        >
                          <option>Community Outreach &amp; Fieldwork</option>
                          <option>Content &amp; Social Media</option>
                          <option>Event Planning &amp; Fairs</option>
                          <option>Fundraising &amp; Donor Engagement</option>
                          <option>Research &amp; Impact Reporting</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600">
                          Duration
                        </label>
                        <select
                          value={formState.duration}
                          onChange={(e) => setFormState({ ...formState, duration: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2.5 text-sm outline-none focus:border-[#1B78B4]"
                        >
                          <option>2 Weeks</option>
                          <option>1 Month</option>
                          <option>2 Months</option>
                          <option>3 Months</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {(showAllTabs || activeTab === 'membership') && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        Membership Category
                      </label>
                      <select
                        value={formState.membershipTier}
                        onChange={(e) =>
                          setFormState({ ...formState, membershipTier: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                      >
                        <option>Associate Member</option>
                        <option>Life Member</option>
                        <option>Institutional / Corporate Member</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Availability / Message
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share your skills, college/organization, or preferred schedule..."
                      value={formState.notes}
                      onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E85D1A] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#C8460C]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Application</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
