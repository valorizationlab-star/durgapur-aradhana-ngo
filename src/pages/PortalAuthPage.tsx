import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Heart,
  KeyRound,
  LogIn,
  Shield,
  Sparkles,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { MembershipTier, usePortal } from '../context/PortalContext';

export const PortalAuthPage: React.FC = () => {
  const { login, registerProfile } = usePortal();
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  // Login state (supports username or email)
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Separate registration state
  const [regType, setRegType] = useState<'member' | 'donor'>('member');
  const [regTier, setRegTier] = useState<MembershipTier>('Associate Member');
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regBio, setRegBio] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(loginIdentifier, loginPassword);
    setFeedback(res);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const res = registerProfile({
      fullName: regName,
      username: regUsername,
      email: regEmail,
      password: regPassword,
      phone: regPhone,
      registrationType: regType,
      membershipTier: regType === 'member' ? regTier : 'None',
      bio: regBio,
    });
    setFeedback(res);
  };

  const quickFill = (identifier: string, password: string) => {
    setAuthTab('login');
    setLoginIdentifier(identifier);
    setLoginPassword(password);
    setFeedback(null);
  };

  return (
    <div className="pb-16">
      <section className="border-b border-[#E8E2D9] bg-gradient-to-b from-[#0F2942] to-[#173F63] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-wider text-sky-200 uppercase">
            <Shield className="h-3.5 w-3.5 text-[#FF8C4C]" />
            CMS, Members &amp; Donor Access
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
            Society Portal &amp; Content Management System
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-100 sm:text-base">
            Sign in using your Username or Email to manage website content, Advisory Board,
            transactions, member approvals, and profile credentials. New users can register
            separately as a New Member (pending approval) or directly as a Donor.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Auth Form Card */}
          <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
            <div className="inline-flex rounded-2xl bg-[#FAF8F5] p-1 ring-1 ring-[#E8E2D9]">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setFeedback(null);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                  authTab === 'login' ? 'bg-[#14213D] text-white' : 'text-slate-600'
                }`}
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('register');
                  setFeedback(null);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                  authTab === 'register' ? 'bg-[#E85D1A] text-white' : 'text-slate-600'
                }`}
              >
                <UserPlus className="h-4 w-4" />
                Register Separately
              </button>
            </div>

            {feedback && (
              <div
                className={`mt-5 flex items-start gap-2.5 rounded-2xl p-4 text-sm ${
                  feedback.ok
                    ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                    : 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
                }`}
              >
                {feedback.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            {authTab === 'login' ? (
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Username or Email Address
                  </label>
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="e.g. admin or admin@aradhana.org"
                    className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-4 py-3 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Password</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-4 py-3 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#14213D] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1B78B4]"
                >
                  <KeyRound className="h-4 w-4" />
                  <span>Login to Portal / CMS</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="mt-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Choose Registration Path
                  </label>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setRegType('member')}
                      className={`rounded-2xl border p-4 text-left transition ${
                        regType === 'member'
                          ? 'border-[#1B78B4] bg-[#EDF6FC]'
                          : 'border-[#E8E2D9] bg-[#FAF8F5]'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold text-[#14213D]">
                        <UserCheck className="h-4 w-4 text-[#1B78B4]" />
                        <span>New Member</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        Joins Members Directory after Admin approval in CMS.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRegType('donor')}
                      className={`rounded-2xl border p-4 text-left transition ${
                        regType === 'donor'
                          ? 'border-[#E85D1A] bg-[#FFF4ED]'
                          : 'border-[#E8E2D9] bg-[#FAF8F5]'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold text-[#14213D]">
                        <Heart className="h-4 w-4 text-[#E85D1A]" />
                        <span>Donor Only</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        Instant Donor profile access for receipts &amp; giving.
                      </p>
                    </button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Full Name</label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Username</label>
                    <input
                      type="text"
                      required
                      minLength={3}
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      placeholder="e.g. arup.roy"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Email</label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Phone</label>
                    <input
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Password</label>
                    <input
                      type="password"
                      required
                      minLength={4}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Min 4 chars"
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                </div>

                {regType === 'member' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Requested Membership Tier
                    </label>
                    <select
                      value={regTier}
                      onChange={(e) => setRegTier(e.target.value as MembershipTier)}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    >
                      <option value="Associate Member">Associate Member</option>
                      <option value="Life Member">Life Member</option>
                      <option value="Institutional">Institutional / Corporate Member</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Short Bio / Motivation
                  </label>
                  <textarea
                    rows={2}
                    value={regBio}
                    onChange={(e) => setRegBio(e.target.value)}
                    placeholder="Tell us how you'd like to contribute..."
                    className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#C8460C]"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>
                    {regType === 'member'
                      ? 'Submit Member Application (Pending Approval)'
                      : 'Create Donor Account'}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right Quick-Test Demo Accounts Column */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-[#CBE1F2] bg-[#EDF6FC] p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#1B78B4]" />
                <h2 className="font-display text-xl font-bold text-[#14213D]">
                  Demo Accounts (1-Click Fill)
                </h2>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Sign in with Username or Email to test Advisory Board CMS, user credential resets,
                member approvals, and the Paytm/UPI Transaction Ledger.
              </p>

              <div className="mt-4 space-y-2.5">
                {[
                  {
                    role: 'Admin (Full CMS, Users & Ledger)',
                    user: 'admin',
                    email: 'admin@aradhana.org',
                    pass: 'admin123',
                  },
                  {
                    role: 'Content Editor (Content Rights)',
                    user: 'editor',
                    email: 'editor@aradhana.org',
                    pass: 'editor123',
                  },
                  {
                    role: 'Approved Society Member',
                    user: 'member',
                    email: 'member@aradhana.org',
                    pass: 'member123',
                  },
                  {
                    role: 'Registered Donor',
                    user: 'donor',
                    email: 'donor@aradhana.org',
                    pass: 'donor123',
                  },
                ].map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => quickFill(acc.user, acc.pass)}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#CBE1F2] bg-white p-3.5 text-left transition hover:border-[#1B78B4] hover:shadow-xs"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#14213D]">{acc.role}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                        @{acc.user} ({acc.email}) / {acc.pass}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-[10px] font-bold text-[#1B78B4] ring-1 ring-[#E8E2D9]">
                      Use
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
