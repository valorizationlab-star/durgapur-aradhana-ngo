import React, { useState } from 'react';
import { Award, BadgeCheck, Lock, Shield, Sparkles, UserCheck, Users } from 'lucide-react';
import { PageId } from '../data/ngoData';
import { MembershipTier, usePortal } from '../context/PortalContext';

interface MembersPageProps {
  onNavigate: (page: PageId) => void;
}

export const MembersPage: React.FC<MembersPageProps> = ({ onNavigate }) => {
  const { profiles, currentUser } = usePortal();
  const [tierFilter, setTierFilter] = useState<'All' | MembershipTier>('All');

  const approvedMembers = profiles.filter(
    (p) => p.rights.member && p.approvalStatus === 'approved'
  );

  const visibleMembers =
    tierFilter === 'All'
      ? approvedMembers
      : approvedMembers.filter((m) => m.membershipTier === tierFilter);

  const tiers: ('All' | MembershipTier)[] = [
    'All',
    'Executive',
    'Life Member',
    'Associate Member',
    'Institutional',
  ];

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#EDF6FC] to-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#1B78B4] uppercase">
                <Lock className="h-3.5 w-3.5" />
                About Us • Authorized Directory
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] sm:text-5xl">
                Society Members Directory
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Approved Executive, Life, Associate, and Institutional members powering Durgapur
                Aradhana Social Welfare Society. New member registrations appear here after Admin
                approval in the CMS Portal.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('portal')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#1B78B4]"
              >
                <Shield className="h-4 w-4 text-[#FF8C4C]" />
                <span>{currentUser ? 'Open CMS & Member Portal' : 'Member / CMS Login'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E8E2D9] bg-white px-5 py-3 text-sm font-semibold text-[#14213D] transition hover:bg-[#FAF8F5]"
              >
                <span>Back to About Us</span>
              </button>
            </div>
          </div>

          {/* Pending status notice if logged-in user is waiting for approval */}
          {currentUser && currentUser.approvalStatus === 'pending' && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm text-amber-900">
              <span>
                <strong>Membership Pending Approval:</strong> Your application (
                {currentUser.membershipTier}) is awaiting Admin review. Once approved in the CMS,
                your profile will appear below.
              </span>
              <button
                type="button"
                onClick={() => onNavigate('portal')}
                className="rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-bold text-white"
              >
                View My Status
              </button>
            </div>
          )}

          {/* Tier Filter */}
          <div className="mt-8 flex flex-wrap gap-2">
            {tiers.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  tierFilter === tier
                    ? 'bg-[#1B78B4] text-white'
                    : 'bg-white text-slate-700 ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Approved Members Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Users className="h-4 w-4 text-[#1B78B4]" />
            Showing {visibleMembers.length} approved member{visibleMembers.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMembers.map((member) => (
            <article
              key={member.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E8E2D9] bg-white p-6 shadow-2xs transition hover:border-[#1B78B4]/50 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F2942] to-[#1B78B4] font-display text-lg font-bold text-white">
                    {member.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF6FC] px-3 py-1 text-xs font-bold text-[#1B78B4]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {member.membershipTier}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-xl font-bold text-[#14213D]">
                  {member.fullName}
                </h2>
                <p className="text-xs font-bold text-[#E85D1A]">{member.designation}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </div>

              <div className="mt-5 space-y-3 border-t border-[#E8E2D9] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {member.rights.admin && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#14213D] px-2 py-0.5 text-[11px] font-bold text-white">
                      <Shield className="h-3 w-3 text-[#FF8C4C]" />
                      Admin
                    </span>
                  )}
                  {member.rights.content && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF4ED] px-2 py-0.5 text-[11px] font-bold text-[#C8460C] ring-1 ring-[#F5D6C3]">
                      <Sparkles className="h-3 w-3" />
                      Content Rights
                    </span>
                  )}
                  {member.rights.donor && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                      Donor
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#14213D]">
                    {member.memberCode ?? 'Verified Member'}
                  </span>
                  <span>Joined {member.joinedAt}</span>
                </div>

                {currentUser && currentUser.rights.member && (
                  <p className="rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs text-slate-600">
                    Member Contact: {member.phone} • {member.email}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Registration Callout */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#0F2942] p-8 text-white sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E85D1A] text-white">
              <UserCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold">
                Want to Join as a Society Member or Donor?
              </h3>
              <p className="mt-1 text-sm text-sky-100">
                Register separately through our Portal. New member applications go to the Admin CMS
                for approval, while Donor accounts activate immediately.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portal')}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#14213D] transition hover:bg-sky-50"
          >
            <Award className="h-4 w-4 text-[#E85D1A]" />
            <span>Register / Sign In</span>
          </button>
        </div>
      </section>
    </div>
  );
};
