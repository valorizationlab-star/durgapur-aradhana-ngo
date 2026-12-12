import React, { useState } from 'react';
import {
  BadgeCheck,
  Building2,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileEdit,
  FileText,
  Heart,
  Image as ImageIcon,
  KeyRound,
  Landmark,
  LogOut,
  MapPin,
  Newspaper,
  Plus,
  QrCode,
  Quote,
  Receipt,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Shield,
  Sliders,
  Trash2,
  Upload,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  HOME_CONTENT,
  MediaAttachment,
  PageId,
  TESTIMONIALS,
} from '../data/ngoData';
import { SITE_CONFIG } from '../config/siteConfig';
import { MediaAttachmentsEditor } from '../components/MediaAttachmentsEditor';
import {
  BankSettings,
  MembershipTier,
  OrgSettings,
  PartnerItem,
  PaymentGateway,
  TransactionRecord,
  TransactionStatus,
  UserProfile,
  usePortal,
} from '../context/PortalContext';

interface CmsPortalPageProps {
  onNavigate: (page: PageId) => void;
}

type CmsTab = 'overview' | 'transactions' | 'users' | 'content';

export const CmsPortalPage: React.FC<CmsPortalPageProps> = ({ onNavigate }) => {
  const {
    currentUser,
    profiles,
    siteContent,
    transactions,
    supabaseStatus,
    supabaseMessage,
    logout,
    updateProfileRights,
    updateCredentials,
    deleteProfile,
    updateOwnBio,
    updateSiteContent,
    resetSiteContent,
    addTransaction,
    updateTransactionStatus,
  } = usePortal();

  const [activeTab, setActiveTab] = useState<CmsTab>('overview');

  // Own profile & credentials drafts
  const [bioDraft, setBioDraft] = useState(currentUser?.bio ?? '');
  const [bioSaved, setBioSaved] = useState(false);
  const [selfNameDraft, setSelfNameDraft] = useState(currentUser?.fullName ?? '');
  const [selfEmailDraft, setSelfEmailDraft] = useState(currentUser?.email ?? '');
  const [selfUsernameDraft, setSelfUsernameDraft] = useState(currentUser?.username ?? '');
  const [selfPasswordDraft, setSelfPasswordDraft] = useState('');
  const [selfCredFeedback, setSelfCredFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  // Admin per-user credential edit state
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [adminUserForm, setAdminUserForm] = useState({
    fullName: '',
    email: '',
    username: '',
    newPassword: '',
  });
  const [adminUserMsg, setAdminUserMsg] = useState<{ ok: boolean; message: string } | null>(null);
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState<string | null>(null);

  // Content Editor state drafts
  const [welcomeDraft, setWelcomeDraft] = useState(siteContent.welcome);
  const [missionDraft, setMissionDraft] = useState(siteContent.mission);
  const [visionDraft, setVisionDraft] = useState(siteContent.vision);
  const [execDraft, setExecDraft] = useState(siteContent.executiveCommittee);
  const [advisoryDraft, setAdvisoryDraft] = useState(siteContent.advisoryBoard);
  const [rotatoryDraft, setRotatoryDraft] = useState(siteContent.rotatoryConfig);
  const [bankDraft, setBankDraft] = useState<BankSettings>(siteContent.bank);
  const [orgDraft, setOrgDraft] = useState<OrgSettings>(siteContent.orgSettings);
  const [partnerIntroDraft, setPartnerIntroDraft] = useState(siteContent.partnerIntro);
  const [partnersDraft, setPartnersDraft] = useState<PartnerItem[]>(siteContent.partners);
  const [contentSavedMsg, setContentSavedMsg] = useState<string | null>(null);

  // New event draft
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDates, setNewEventDates] = useState('');
  const [newEventVenue, setNewEventVenue] = useState('');
  const [newEventDesc, setNewEventDesc] = useState('');
  const [newEventRotatory, setNewEventRotatory] = useState(true);
  const [newEventMedia, setNewEventMedia] = useState<MediaAttachment[]>([]);
  const [editingEventMediaId, setEditingEventMediaId] = useState<string | null>(null);

  // New publication draft
  const [newPubTitle, setNewPubTitle] = useState('');
  const [newPubType, setNewPubType] = useState('Press Coverage');
  const [newPubSummary, setNewPubSummary] = useState('');
  const [newPubMedia, setNewPubMedia] = useState<MediaAttachment[]>([]);
  const [editingPubMediaId, setEditingPubMediaId] = useState<string | null>(null);

  // New testimonial draft (Admin-only)
  const [newTestQuote, setNewTestQuote] = useState('');
  const [newTestAuthor, setNewTestAuthor] = useState('');
  const [newTestOrg, setNewTestOrg] = useState('');
  const [newTestType, setNewTestType] = useState('Partner');

  // Transactions filter & manual log state
  const [txSearch, setTxSearch] = useState('');
  const [txGatewayFilter, setTxGatewayFilter] = useState<'All' | PaymentGateway>('All');
  const [txStatusFilter, setTxStatusFilter] = useState<'All' | TransactionStatus>('All');
  const [viewingTxReceipt, setViewingTxReceipt] = useState<TransactionRecord | null>(null);
  const [manualTx, setManualTx] = useState({
    donorName: '',
    donorEmail: '',
    donorPhone: '',
    gateway: 'Paytm / Card & UPI' as PaymentGateway,
    gatewayRef: '',
    cause: 'Free Health Camps & Medicines',
    amount: '1000',
  });

  if (!currentUser) return null;

  const isAdmin = currentUser.rights.admin;
  const canEditContent = currentUser.rights.admin || currentUser.rights.content;
  const pendingApplicants = profiles.filter(
    (p) => p.registrationType === 'member' && p.approvalStatus === 'pending'
  );

  // Transactions visible to current user (all if Admin, own if Member/Donor)
  const scopedTransactions = isAdmin
    ? transactions
    : transactions.filter(
        (t) =>
          t.donorUserId === currentUser.id ||
          t.donorEmail.trim().toLowerCase() === currentUser.email.trim().toLowerCase()
      );

  const filteredTransactions = scopedTransactions.filter((t) => {
    const q = txSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      t.donorName.toLowerCase().includes(q) ||
      t.receiptNo.toLowerCase().includes(q) ||
      t.gatewayRef.toLowerCase().includes(q) ||
      t.cause.toLowerCase().includes(q);
    const matchesGw = txGatewayFilter === 'All' || t.gateway === txGatewayFilter;
    const matchesSt = txStatusFilter === 'All' || t.status === txStatusFilter;
    return matchesSearch && matchesGw && matchesSt;
  });

  const totalCompletedAmount = scopedTransactions
    .filter((t) => t.status === 'Completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const handleSaveBio = (e: React.FormEvent) => {
    e.preventDefault();
    updateOwnBio(bioDraft);
    setBioSaved(true);
    setTimeout(() => setBioSaved(false), 2000);
  };

  const handleSaveSelfCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    const res = updateCredentials(currentUser.id, {
      fullName: isAdmin ? selfNameDraft : undefined,
      email: isAdmin ? selfEmailDraft : undefined,
      username: selfUsernameDraft,
      newPassword: selfPasswordDraft.trim() ? selfPasswordDraft : undefined,
    });
    setSelfCredFeedback(res);
    if (res.ok) {
      setSelfPasswordDraft('');
    }
  };

  const startAdminEditUser = (prof: UserProfile) => {
    setEditingUserId(prof.id);
    setAdminUserForm({
      fullName: prof.fullName,
      email: prof.email,
      username: prof.username,
      newPassword: '',
    });
    setAdminUserMsg(null);
  };

  const handleAdminSaveUserCreds = (e: React.FormEvent, targetId: string) => {
    e.preventDefault();
    const res = updateCredentials(targetId, {
      fullName: adminUserForm.fullName,
      email: adminUserForm.email,
      username: adminUserForm.username,
      newPassword: adminUserForm.newPassword.trim() ? adminUserForm.newPassword : undefined,
    });
    setAdminUserMsg(res);
    if (res.ok) {
      setEditingUserId(null);
    }
  };

  const handleQuickResetPassword = (prof: UserProfile) => {
    const tempPass = 'aradhana123';
    const res = updateCredentials(prof.id, { newPassword: tempPass });
    setAdminUserMsg({
      ok: res.ok,
      message: res.ok
        ? `Password for ${prof.fullName} (@${prof.username}) reset to "${tempPass}".`
        : res.message,
    });
  };

  const handleSaveCoreContent = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteContent({
      welcome: welcomeDraft,
      mission: missionDraft,
      vision: visionDraft,
      executiveCommittee: execDraft,
      advisoryBoard: advisoryDraft.filter((a) => a.name.trim() || a.affiliation.trim()),
    });
    setContentSavedMsg(
      'Live website Home, Executive Committee & Advisory Board updated across the site!'
    );
    setTimeout(() => setContentSavedMsg(null), 3000);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;
    updateSiteContent({
      upcomingEvents: [
        {
          id: `ev-${Date.now()}`,
          title: newEventTitle.trim(),
          dates: newEventDates.trim() || 'Upcoming',
          venue: newEventVenue.trim() || 'Durgapur',
          tag: 'CMS Added',
          showInRotatory: newEventRotatory,
          description: newEventDesc.trim() || 'Community welfare event announced via CMS.',
          guidelines: ['Open community participation. Contact official desk for details.'],
          media: newEventMedia,
        },
        ...siteContent.upcomingEvents,
      ],
    });
    setNewEventTitle('');
    setNewEventDates('');
    setNewEventVenue('');
    setNewEventDesc('');
    setNewEventRotatory(true);
    setNewEventMedia([]);
    setContentSavedMsg('New event & media published to Events page and Home Rotatory!');
    setTimeout(() => setContentSavedMsg(null), 2500);
  };

  const handleAddPublication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPubTitle.trim()) return;
    updateSiteContent({
      mediaPublications: [
        {
          id: `pub-${Date.now()}`,
          type: newPubType,
          date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
          title: newPubTitle.trim(),
          summary: newPubSummary.trim(),
          readTime: '2 min read',
          highlights: ['Published directly via Durgapur Aradhana CMS Portal.'],
          media: newPubMedia,
        },
        ...siteContent.mediaPublications,
      ],
    });
    setNewPubTitle('');
    setNewPubSummary('');
    setNewPubMedia([]);
    setContentSavedMsg('New article & media published to Media & Publications!');
    setTimeout(() => setContentSavedMsg(null), 2500);
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !newTestQuote.trim() || !newTestAuthor.trim()) return;
    const currentList = siteContent.testimonials ?? TESTIMONIALS;
    updateSiteContent({
      testimonials: [
        {
          id: `test-${Date.now()}`,
          quote: newTestQuote.trim(),
          author: newTestAuthor.trim(),
          org: newTestOrg.trim() || 'Durgapur Community',
          type: newTestType.trim() || 'Supporter',
        },
        ...currentList,
      ],
    });
    setNewTestQuote('');
    setNewTestAuthor('');
    setNewTestOrg('');
    setNewTestType('Partner');
    setContentSavedMsg('Client / Partner testimonial added to Home Page!');
    setTimeout(() => setContentSavedMsg(null), 2500);
  };

  const handleDeleteTestimonial = (id: string) => {
    if (!isAdmin) return;
    const currentList = siteContent.testimonials ?? TESTIMONIALS;
    updateSiteContent({
      testimonials: currentList.filter((item) => item.id !== id),
    });
    setContentSavedMsg('Testimonial removed from Home Page.');
    setTimeout(() => setContentSavedMsg(null), 2500);
  };

  const handleLogManualTx = (e: React.FormEvent) => {
    e.preventDefault();
    addTransaction({
      gateway: manualTx.gateway,
      gatewayRef: manualTx.gatewayRef.trim() || `MANUAL-${Date.now().toString().slice(-6)}`,
      donorName: manualTx.donorName.trim(),
      donorEmail: manualTx.donorEmail.trim() || 'offline@aradhana.org',
      donorPhone: manualTx.donorPhone.trim() || '+91-8167334098',
      mode: manualTx.gateway === 'In-Kind' ? 'In-Kind' : 'Monetary',
      cause: manualTx.cause,
      amount: manualTx.gateway === 'In-Kind' ? 0 : Number(manualTx.amount) || 0,
      status: 'Completed',
    });
    setManualTx({
      donorName: '',
      donorEmail: '',
      donorPhone: '',
      gateway: 'Paytm / Card & UPI',
      gatewayRef: '',
      cause: 'Free Health Camps & Medicines',
      amount: '1000',
    });
  };

  const exportTransactionsCsv = () => {
    const header = [
      'ReceiptNo',
      'Date',
      'DonorName',
      'Email',
      'Phone',
      'Gateway',
      'GatewayRef',
      'Mode',
      'Cause',
      'AmountINR',
      'Status',
    ];
    const rows = filteredTransactions.map((t) =>
      [
        t.receiptNo,
        t.createdAt,
        `"${t.donorName.replace(/"/g, '""')}"`,
        t.donorEmail,
        t.donorPhone,
        t.gateway,
        t.gatewayRef,
        t.mode,
        `"${t.cause.replace(/"/g, '""')}"`,
        t.amount,
        t.status,
      ].join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `aradhana-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleRight = (profile: UserProfile, key: keyof UserProfile['rights']) => {
    const nextVal = !profile.rights[key];
    const nextRights = { ...profile.rights, [key]: nextVal };
    updateProfileRights(profile.id, {
      rights: nextRights,
      approvalStatus: nextRights.member ? 'approved' : profile.approvalStatus,
      membershipTier:
        nextRights.member && profile.membershipTier === 'None'
          ? 'Associate Member'
          : profile.membershipTier,
    });
  };

  const approveAsMember = (profile: UserProfile, alsoContent = false) => {
    updateProfileRights(profile.id, {
      approvalStatus: 'approved',
      rights: {
        ...profile.rights,
        member: true,
        content: alsoContent ? true : profile.rights.content,
      },
      membershipTier:
        profile.membershipTier === 'None' ? 'Associate Member' : profile.membershipTier,
      designation:
        profile.designation === 'Pending Member Approval' ||
        profile.designation === 'New Member Applicant'
          ? 'Approved Society Member'
          : profile.designation,
    });
  };

  const keepAsDonorOnly = (profile: UserProfile) => {
    updateProfileRights(profile.id, {
      approvalStatus: 'rejected',
      rights: { admin: false, content: false, member: false, donor: true },
      membershipTier: 'None',
      designation: 'Registered Donor',
    });
  };

  return (
    <div className="pb-16">
      {/* Portal Top Header */}
      <section className="border-b border-[#E8E2D9] bg-gradient-to-r from-[#0F2942] via-[#15395B] to-[#1B78B4] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-sky-100">
                <Shield className="h-3.5 w-3.5 text-[#FF8C4C]" />
                CMS &amp; Member Portal
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-sky-200">
                @{currentUser.username}
              </span>
              <span
                title={supabaseMessage}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  supabaseStatus === 'connected'
                    ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
                    : supabaseStatus === 'setup-needed'
                    ? 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/40'
                    : 'bg-white/10 text-slate-200'
                }`}
              >
                {supabaseStatus === 'connected'
                  ? '● Supabase Synced'
                  : supabaseStatus === 'setup-needed'
                  ? '● Supabase: Run Updated schema.sql'
                  : '● Local Browser Mode'}
              </span>
              {currentUser.approvalStatus === 'pending' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-[#14213D]">
                  <Clock className="h-3.5 w-3.5" />
                  Pending Admin Approval
                </span>
              )}
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold sm:text-4xl">
              Welcome, {currentUser.fullName}
            </h1>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
              {currentUser.rights.admin && (
                <span className="rounded-md bg-[#E85D1A] px-2.5 py-1 font-bold text-white">
                  Admin Rights
                </span>
              )}
              {currentUser.rights.content && (
                <span className="rounded-md bg-sky-500 px-2.5 py-1 font-bold text-white">
                  Content Rights
                </span>
              )}
              {currentUser.rights.member && (
                <span className="rounded-md bg-emerald-500 px-2.5 py-1 font-bold text-white">
                  Approved Member ({currentUser.membershipTier})
                </span>
              )}
              {currentUser.rights.donor && (
                <span className="rounded-md bg-white/20 px-2.5 py-1 font-bold text-white">
                  Donor Access
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('members')}
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/25"
            >
              <Users className="h-4 w-4" />
              <span>Members Directory</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#14213D] transition hover:bg-sky-50"
            >
              <LogOut className="h-4 w-4 text-[#E85D1A]" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Role-gated CMS Tabs */}
        <div className="mx-auto mt-8 flex max-w-7xl flex-wrap gap-2 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === 'overview'
                ? 'bg-white text-[#14213D]'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <BadgeCheck className="h-4 w-4" />
            <span>Profile &amp; Credentials</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('transactions')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === 'transactions'
                ? 'bg-white text-[#14213D]'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Receipt className="h-4 w-4" />
            <span>{isAdmin ? 'All Transactions Ledger' : 'My Donations & Receipts'}</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px]">
              {scopedTransactions.length}
            </span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                activeTab === 'users'
                  ? 'bg-white text-[#14213D]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Sliders className="h-4 w-4" />
              <span>Approvals, Names &amp; Rights</span>
              {pendingApplicants.length > 0 && (
                <span className="rounded-full bg-[#E85D1A] px-2 py-0.5 text-[11px] text-white">
                  {pendingApplicants.length}
                </span>
              )}
            </button>
          )}

          {canEditContent && (
            <button
              type="button"
              onClick={() => setActiveTab('content')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                activeTab === 'content'
                  ? 'bg-white text-[#14213D]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <FileEdit className="h-4 w-4" />
              <span>Website Content Manager (CMS)</span>
            </button>
          )}
        </div>
      </section>

      {/* Main Portal Body */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* TAB 1: PROFILE & CREDENTIALS */}
        {activeTab === 'overview' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {currentUser.approvalStatus === 'pending' && (
                <div className="rounded-3xl border border-amber-300 bg-amber-50 p-6 text-amber-950">
                  <h2 className="font-display text-xl font-bold">
                    Membership Request Pending Admin Approval
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed">
                    You registered for <strong>{currentUser.membershipTier}</strong>. An Admin can
                    approve your membership (or grant Content/Admin rights) under{' '}
                    <strong>Approvals, Names &amp; Rights</strong>. Until then, you already have
                    Donor access!
                  </p>
                </div>
              )}

              {/* Account Credentials & Name (Admin can edit own Name; ALL users can change Username & Password) */}
              <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs">
                <div className="flex items-center gap-2.5">
                  <KeyRound className="h-5 w-5 text-[#E85D1A]" />
                  <h2 className="font-display text-2xl font-bold text-[#14213D]">
                    Account Credentials &amp; Security
                  </h2>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  All users can update their username and password here. Admins can also update
                  their own and other users’ account names and email addresses.
                </p>

                {selfCredFeedback && (
                  <div
                    className={`mt-4 rounded-xl p-3 text-xs font-semibold ${
                      selfCredFeedback.ok
                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                        : 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
                    }`}
                  >
                    {selfCredFeedback.message}
                  </div>
                )}

                <form onSubmit={handleSaveSelfCredentials} className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        Account Name {isAdmin ? '(Editable by Admin)' : '(Admin-managed)'}
                      </label>
                      <input
                        type="text"
                        disabled={!isAdmin}
                        value={isAdmin ? selfNameDraft : currentUser.fullName}
                        onChange={(e) => setSelfNameDraft(e.target.value)}
                        className={`mt-1 w-full rounded-xl border border-[#E8E2D9] px-3.5 py-2.5 text-sm outline-none ${
                          isAdmin
                            ? 'bg-[#FAF8F5] focus:border-[#1B78B4] focus:bg-white'
                            : 'bg-slate-100 text-slate-500 cursor-not-allowed'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        Email {isAdmin ? '(Editable by Admin)' : '(Admin-managed)'}
                      </label>
                      <input
                        type="email"
                        required={isAdmin}
                        disabled={!isAdmin}
                        value={isAdmin ? selfEmailDraft : currentUser.email}
                        onChange={(e) => setSelfEmailDraft(e.target.value)}
                        className={`mt-1 w-full rounded-xl border border-[#E8E2D9] px-3.5 py-2.5 text-sm outline-none ${
                          isAdmin
                            ? 'bg-[#FAF8F5] focus:border-[#1B78B4] focus:bg-white'
                            : 'cursor-not-allowed bg-slate-100 text-slate-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">Username</label>
                      <input
                        type="text"
                        required
                        minLength={3}
                        value={selfUsernameDraft}
                        onChange={(e) => setSelfUsernameDraft(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        New Password (leave blank to keep current)
                      </label>
                      <input
                        type="password"
                        minLength={4}
                        value={selfPasswordDraft}
                        onChange={(e) => setSelfPasswordDraft(e.target.value)}
                        placeholder="Enter new password"
                        className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#C8460C]"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Account &amp; Credentials</span>
                  </button>
                </form>
              </div>

              {/* Bio Editor */}
              <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs">
                <h2 className="font-display text-xl font-bold text-[#14213D]">Public Bio</h2>
                <form onSubmit={handleSaveBio} className="mt-3 space-y-4">
                  <textarea
                    rows={3}
                    value={bioDraft}
                    onChange={(e) => setBioDraft(e.target.value)}
                    className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                  />
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1B78B4]"
                    >
                      <Save className="h-4 w-4" />
                      <span>Save Bio</span>
                    </button>
                    {bioSaved && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <Check className="h-4 w-4" /> Updated
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* Right Card: E-Membership Card OR Donor Card */}
            <div className="space-y-6 lg:col-span-5">
              {currentUser.rights.member ? (
                <div className="rounded-3xl bg-gradient-to-br from-[#0F2942] to-[#1B78B4] p-7 text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-sky-200 uppercase">
                      Official E-Membership Card
                    </span>
                    <BadgeCheck className="h-6 w-6 text-[#FF8C4C]" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold">{currentUser.fullName}</h3>
                  <p className="text-sm font-semibold text-[#FF8C4C]">{currentUser.designation}</p>
                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-white/10 p-4 text-xs">
                    <div>
                      <p className="text-sky-200">Member ID</p>
                      <p className="mt-0.5 font-mono font-bold">
                        {currentUser.memberCode ?? 'DASWS-MEM-NEW'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sky-200">Tier</p>
                      <p className="mt-0.5 font-bold">{currentUser.membershipTier}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl border border-[#F5D6C3] bg-[#FFF4ED] p-7">
                  <div className="flex items-center gap-2 text-[#E85D1A]">
                    <Heart className="h-6 w-6 fill-current" />
                    <span className="text-xs font-bold uppercase">Donor Account</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#14213D]">
                    {currentUser.fullName}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Your Donor profile is active. Donate via Paytm / UPI QR and view every
                    transaction receipt in your Donations Ledger.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('donate')}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <Heart className="h-4 w-4" />
                    <span>Donate via Paytm / UPI</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: ALL / MY TRANSACTIONS LEDGER */}
        {activeTab === 'transactions' && (
          <div className="space-y-8">
            {/* Summary Metrics */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E8E2D9] bg-white p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Completed Contributions
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-[#E85D1A]">
                  ₹{totalCompletedAmount.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E8E2D9] bg-white p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Total Transactions Logged
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-[#14213D]">
                  {scopedTransactions.length}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E8E2D9] bg-white p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Pending Verification
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-[#1B78B4]">
                  {scopedTransactions.filter((t) => t.status === 'Pending Verification').length}
                </p>
              </div>
            </div>

            {/* Filter & Export Bar */}
            <div className="rounded-3xl border border-[#E8E2D9] bg-white p-6 shadow-2xs">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#14213D]">
                    {isAdmin
                      ? 'Complete Payment & Transaction Ledger'
                      : 'My Payment History & Digital Receipts'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Tracks all Paytm Gateway, UPI QR, ICICI Bank NEFT, and In-Kind contributions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={exportTransactionsCsv}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1B78B4]"
                >
                  <Download className="h-4 w-4" />
                  <span>Export CSV Ledger</span>
                </button>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-4">
                <div className="relative sm:col-span-2">
                  <Search className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={txSearch}
                    onChange={(e) => setTxSearch(e.target.value)}
                    placeholder="Search donor, receipt #, gateway ref, cause..."
                    className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] py-2.5 pr-3.5 pl-9 text-xs outline-none focus:border-[#1B78B4] focus:bg-white"
                  />
                </div>
                <select
                  value={txGatewayFilter}
                  onChange={(e) => setTxGatewayFilter(e.target.value as 'All' | PaymentGateway)}
                  className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2.5 text-xs font-semibold"
                >
                  <option value="All">All Gateways</option>
                  <option value="Paytm / Card & UPI">Paytm / Card &amp; UPI</option>
                  <option value="UPI QR">UPI QR</option>
                  <option value="ICICI Bank NEFT">ICICI Bank NEFT</option>
                  <option value="Challan & Receipt">Challan &amp; Receipt</option>
                  <option value="In-Kind">In-Kind</option>
                </select>
                <select
                  value={txStatusFilter}
                  onChange={(e) => setTxStatusFilter(e.target.value as 'All' | TransactionStatus)}
                  className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2.5 text-xs font-semibold"
                >
                  <option value="All">All Statuses</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending Verification">Pending Verification</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>

              {/* Transactions List */}
              <div className="mt-6 space-y-3">
                {filteredTransactions.length === 0 ? (
                  <p className="rounded-2xl bg-[#FAF8F5] p-6 text-center text-sm text-slate-500">
                    No matching transactions found.
                  </p>
                ) : (
                  filteredTransactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4 lg:flex-row lg:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#1B78B4]">
                            {tx.receiptNo}
                          </span>
                          {tx.challanNo && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#EDF6FC] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1B78B4]">
                              <FileText className="h-3 w-3" />
                              {tx.challanNo}
                            </span>
                          )}
                          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-[#14213D] ring-1 ring-[#E8E2D9]">
                            {tx.paymentChannel || tx.gateway}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                              tx.status === 'Completed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : tx.status === 'Pending Verification'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {tx.status}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-[#14213D]">
                          {tx.donorName}{' '}
                          <span className="font-normal text-slate-500">• {tx.cause}</span>
                        </p>
                        <p className="text-xs text-slate-500">
                          Ref: <code className="font-semibold text-slate-700">{tx.gatewayRef}</code>{' '}
                          • {tx.createdAt}
                          {tx.inKindDetails ? ` • Items: ${tx.inKindDetails}` : ''}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display text-lg font-bold text-[#E85D1A]">
                          {tx.amount > 0 ? `₹${tx.amount.toLocaleString('en-IN')}` : 'In-Kind'}
                        </span>

                        {(tx.receiptDataUrl || tx.receiptUrl || tx.receiptFileName) && (
                          <button
                            type="button"
                            onClick={() => setViewingTxReceipt(tx)}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#1B78B4] bg-white px-3 py-1.5 text-xs font-bold text-[#1B78B4] hover:bg-[#EDF6FC]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Receipt
                          </button>
                        )}

                        {isAdmin && tx.status === 'Pending Verification' && (
                          <button
                            type="button"
                            onClick={() => updateTransactionStatus(tx.id, 'Completed')}
                            className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Verify &amp; Complete
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Admin Manual Transaction Entry */}
            {isAdmin && (
              <form
                onSubmit={handleLogManualTx}
                className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs space-y-4"
              >
                <h3 className="font-display text-xl font-bold text-[#14213D]">
                  Record Offline / Bank / Paytm Transaction (Admin)
                </h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={manualTx.donorName}
                    onChange={(e) => setManualTx({ ...manualTx, donorName: e.target.value })}
                    placeholder="Donor / Organization Name"
                    className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="email"
                    value={manualTx.donorEmail}
                    onChange={(e) => setManualTx({ ...manualTx, donorEmail: e.target.value })}
                    placeholder="Donor Email"
                    className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={manualTx.gatewayRef}
                    onChange={(e) => setManualTx({ ...manualTx, gatewayRef: e.target.value })}
                    placeholder="Paytm Txn ID / UTR / Ref"
                    className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <select
                    value={manualTx.gateway}
                    onChange={(e) =>
                      setManualTx({ ...manualTx, gateway: e.target.value as PaymentGateway })
                    }
                    className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  >
                    <option value="Paytm / Card & UPI">Paytm / Card &amp; UPI</option>
                    <option value="UPI QR">UPI QR</option>
                    <option value="ICICI Bank NEFT">ICICI Bank NEFT</option>
                    <option value="Challan & Receipt">Challan &amp; Receipt</option>
                    <option value="In-Kind">In-Kind</option>
                  </select>
                  <input
                    type="number"
                    min="0"
                    value={manualTx.amount}
                    onChange={(e) => setManualTx({ ...manualTx, amount: e.target.value })}
                    placeholder="Amount (INR)"
                    className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#E85D1A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C8460C]"
                  >
                    Log Transaction to Ledger
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 3: ADMIN APPROVALS, ACCOUNT NAMES, USERNAME/PASSWORD RESETS & RIGHTS */}
        {activeTab === 'users' && isAdmin && (
          <div className="space-y-8">
            {/* Pending Approvals Queue */}
            <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs">
              <h2 className="font-display text-2xl font-bold text-[#14213D]">
                Pending Member Approvals ({pendingApplicants.length})
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Separate member registrations wait here until approved. Approve them as Members,
                grant Content Rights, or keep them as Donor-only.
              </p>

              {pendingApplicants.length === 0 ? (
                <p className="mt-5 rounded-2xl bg-[#FAF8F5] p-4 text-sm text-slate-500">
                  No pending member applications right now.
                </p>
              ) : (
                <div className="mt-5 space-y-3">
                  {pendingApplicants.map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 lg:flex-row lg:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-[#14213D]">{app.fullName}</h3>
                          <span className="font-mono text-xs text-slate-500">@{app.username}</span>
                          <span className="rounded-full bg-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                            Requested: {app.membershipTier}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">
                          {app.email} • {app.phone} • Applied {app.joinedAt}
                        </p>
                        <p className="mt-1.5 text-xs text-slate-700">{app.bio}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => approveAsMember(app, false)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <UserCheck className="h-3.5 w-3.5" />
                          Approve as Member
                        </button>
                        <button
                          type="button"
                          onClick={() => approveAsMember(app, true)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B78B4] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#145B8A]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Approve + Content Rights
                        </button>
                        <button
                          type="button"
                          onClick={() => keepAsDonorOnly(app)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                        >
                          <XCircle className="h-3.5 w-3.5 text-rose-600" />
                          Keep Donor Only
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Full Role, Name & Credentials Matrix */}
            <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs">
              <h2 className="font-display text-2xl font-bold text-[#14213D]">
                All Profiles, Account Names, Credentials &amp; Rights
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Toggle <strong>Admin</strong>, <strong>Content Rights</strong>,{' '}
                <strong>Member</strong>, or <strong>Donor</strong> permissions, and edit or reset any
                user’s <strong>Name</strong>, <strong>Email</strong>, <strong>Username</strong>, and{' '}
                <strong>Password</strong>.
              </p>

              {adminUserMsg && (
                <div
                  className={`mt-4 rounded-xl p-3.5 text-xs font-bold ${
                    adminUserMsg.ok
                      ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                      : 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
                  }`}
                >
                  {adminUserMsg.message}
                </div>
              )}

              <div className="mt-6 space-y-4">
                {profiles.map((prof) => {
                  const isEditingThis = editingUserId === prof.id;
                  return (
                    <div
                      key={prof.id}
                      className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-5 space-y-4"
                    >
                      <div className="grid items-center gap-4 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-[#14213D]">{prof.fullName}</h3>
                            <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1B78B4] ring-1 ring-[#E8E2D9]">
                              @{prof.username}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                prof.approvalStatus === 'approved'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : prof.approvalStatus === 'pending'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {prof.approvalStatus}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {prof.email} •{' '}
                            {prof.registrationType === 'member' ? 'Member Reg' : 'Donor Reg'}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-5">
                          {(
                            [
                              ['admin', 'Admin'],
                              ['content', 'Content Rights'],
                              ['member', 'Member'],
                              ['donor', 'Donor'],
                            ] as const
                          ).map(([key, label]) => {
                            const enabled = prof.rights[key];
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() => toggleRight(prof, key)}
                                className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                                  enabled
                                    ? key === 'admin'
                                      ? 'bg-[#14213D] text-white'
                                      : key === 'content'
                                      ? 'bg-[#1B78B4] text-white'
                                      : key === 'member'
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-[#E85D1A] text-white'
                                    : 'bg-white text-slate-500 ring-1 ring-[#E8E2D9] hover:text-[#14213D]'
                                }`}
                              >
                                {enabled ? `✓ ${label}` : `+ ${label}`}
                              </button>
                            );
                          })}
                        </div>

                        <div className="grid gap-2 sm:grid-cols-2 lg:col-span-3">
                          <select
                            value={prof.membershipTier}
                            onChange={(e) =>
                              updateProfileRights(prof.id, {
                                membershipTier: e.target.value as MembershipTier,
                              })
                            }
                            className="rounded-xl border border-[#E8E2D9] bg-white px-2.5 py-2 text-xs font-semibold text-[#14213D]"
                          >
                            <option value="Executive">Executive</option>
                            <option value="Life Member">Life Member</option>
                            <option value="Associate Member">Associate Member</option>
                            <option value="Institutional">Institutional</option>
                            <option value="None">No Member Tier</option>
                          </select>
                          <input
                            type="text"
                            value={prof.designation}
                            onChange={(e) =>
                              updateProfileRights(prof.id, { designation: e.target.value })
                            }
                            placeholder="Designation"
                            className="rounded-xl border border-[#E8E2D9] bg-white px-2.5 py-2 text-xs font-semibold text-[#14213D]"
                          />
                        </div>
                      </div>

                      {/* Admin Actions Row: Edit Name / Username / Password + Delete Profile */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E2D9] pt-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              isEditingThis ? setEditingUserId(null) : startAdminEditUser(prof)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#14213D] ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]"
                          >
                            <KeyRound className="h-3.5 w-3.5 text-[#1B78B4]" />
                            {isEditingThis
                              ? 'Close Editor'
                              : 'Edit Name / Email / Username / Password'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickResetPassword(prof)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#E85D1A] ring-1 ring-[#E8E2D9] hover:bg-[#FFF4ED]"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            Quick Reset Password
                          </button>

                          {prof.id !== currentUser.id &&
                            (confirmDeleteUserId === prof.id ? (
                              <span className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const res = deleteProfile(prof.id);
                                    setAdminUserMsg(res);
                                    setConfirmDeleteUserId(null);
                                  }}
                                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                                >
                                  Confirm Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteUserId(null)}
                                  className="rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200"
                                >
                                  Cancel
                                </button>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteUserId(prof.id)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Delete Profile
                              </button>
                            ))}
                        </div>
                        <span className="text-[11px] text-slate-400">
                          Joined {prof.joinedAt}
                        </span>
                      </div>

                      {isEditingThis && (
                        <form
                          onSubmit={(e) => handleAdminSaveUserCreds(e, prof.id)}
                          className="grid gap-3 rounded-2xl border border-[#CBE1F2] bg-white p-4 sm:grid-cols-2 lg:grid-cols-5"
                        >
                          <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase">
                              Account Name
                            </label>
                            <input
                              type="text"
                              required
                              value={adminUserForm.fullName}
                              onChange={(e) =>
                                setAdminUserForm({ ...adminUserForm, fullName: e.target.value })
                              }
                              className="mt-1 w-full rounded-lg border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase">
                              Profile Email
                            </label>
                            <input
                              type="email"
                              required
                              value={adminUserForm.email}
                              onChange={(e) =>
                                setAdminUserForm({ ...adminUserForm, email: e.target.value })
                              }
                              className="mt-1 w-full rounded-lg border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase">
                              Username
                            </label>
                            <input
                              type="text"
                              required
                              minLength={3}
                              value={adminUserForm.username}
                              onChange={(e) =>
                                setAdminUserForm({ ...adminUserForm, username: e.target.value })
                              }
                              className="mt-1 w-full rounded-lg border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase">
                              New Password (optional)
                            </label>
                            <input
                              type="text"
                              minLength={4}
                              value={adminUserForm.newPassword}
                              onChange={(e) =>
                                setAdminUserForm({ ...adminUserForm, newPassword: e.target.value })
                              }
                              placeholder="Leave blank to keep"
                              className="mt-1 w-full rounded-lg border border-[#E8E2D9] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold"
                            />
                          </div>
                          <div className="flex items-end">
                            <button
                              type="submit"
                              className="w-full rounded-lg bg-[#14213D] px-4 py-2 text-xs font-bold text-white hover:bg-[#1B78B4]"
                            >
                              Save Changes
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Admin-Only: Client & Partner Testimonials Manager */}
            {isAdmin && (
              <div className="rounded-3xl border border-[#F5D6C3] bg-white p-7 shadow-2xs space-y-5">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                    Admin Content Permission
                  </span>
                  <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#14213D]">
                    <Quote className="h-5 w-5 text-[#E85D1A]" />
                    Client, Beneficiary &amp; Partner Testimonials
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add new client or partner testimonials or remove existing ones shown on the Home
                    Page.
                  </p>
                </div>

                <form
                  onSubmit={handleAddTestimonial}
                  className="space-y-3 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4"
                >
                  <p className="text-xs font-bold text-[#14213D] uppercase">
                    Add New Testimonial
                  </p>
                  <textarea
                    rows={2}
                    required
                    value={newTestQuote}
                    onChange={(e) => setNewTestQuote(e.target.value)}
                    placeholder="Testimonial quote..."
                    className="w-full rounded-xl border border-[#E8E2D9] bg-white px-3.5 py-2 text-sm"
                  />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={newTestAuthor}
                      onChange={(e) => setNewTestAuthor(e.target.value)}
                      placeholder="Author / Role (e.g. CSR Manager)"
                      className="w-full rounded-xl border border-[#E8E2D9] bg-white px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={newTestOrg}
                      onChange={(e) => setNewTestOrg(e.target.value)}
                      placeholder="Organization / City (e.g. Canara Bank)"
                      className="w-full rounded-xl border border-[#E8E2D9] bg-white px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={newTestType}
                      onChange={(e) => setNewTestType(e.target.value)}
                      placeholder="Category (e.g. Partner / Beneficiary)"
                      className="w-full rounded-xl border border-[#E8E2D9] bg-white px-3.5 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#E85D1A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C8460C]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Testimonial</span>
                  </button>
                </form>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-500 uppercase">
                    Live Testimonials ({(siteContent.testimonials ?? TESTIMONIALS).length})
                  </p>
                  {(siteContent.testimonials ?? TESTIMONIALS).length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#E8E2D9] p-4 text-xs text-slate-500">
                      No testimonials currently published. Add one above to display it on the Home
                      Page.
                    </p>
                  ) : (
                    <div className="grid gap-3 md:grid-cols-2">
                      {(siteContent.testimonials ?? TESTIMONIALS).map((t) => (
                        <div
                          key={t.id}
                          className="flex flex-col justify-between rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4 text-xs"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#E85D1A] ring-1 ring-[#E8E2D9]">
                                {t.type || 'Partner'}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleDeleteTestimonial(t.id)}
                                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50"
                                title="Delete testimonial"
                              >
                                <Trash2 className="h-3 w-3" />
                                Delete
                              </button>
                            </div>
                            <p className="mt-2.5 leading-relaxed text-slate-700">“{t.quote}”</p>
                          </div>
                          <div className="mt-3 border-t border-[#E8E2D9] pt-2">
                            <p className="font-bold text-[#14213D]">{t.author}</p>
                            <p className="text-[11px] font-medium text-[#1B78B4]">{t.org}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Admin-Only: Organization Contact, Address, Maps & Logo Manager */}
            {isAdmin && (
              <div className="rounded-3xl border border-[#F5D6C3] bg-white p-7 shadow-2xs space-y-5">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                    Admin Organization Settings
                  </span>
                  <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#14213D]">
                    <MapPin className="h-5 w-5 text-[#E85D1A]" />
                    Email, Phone, Address, Google Maps &amp; Logo
                  </h3>
                  <p className="text-xs text-slate-500">
                    Changes saved here update the Navbar, Footer, About Us, Donate CSR Desk, and
                    Contact Us page across the entire website.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={orgDraft.email}
                      onChange={(e) => setOrgDraft({ ...orgDraft, email: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Official Phone Number
                    </label>
                    <input
                      type="text"
                      value={orgDraft.phone}
                      onChange={(e) => setOrgDraft({ ...orgDraft, phone: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Registered Office Address
                    </label>
                    <input
                      type="text"
                      value={orgDraft.address}
                      onChange={(e) => setOrgDraft({ ...orgDraft, address: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Google Maps Link
                    </label>
                    <input
                      type="url"
                      value={orgDraft.mapsUrl}
                      onChange={(e) => setOrgDraft({ ...orgDraft, mapsUrl: e.target.value })}
                      placeholder="https://maps.app.goo.gl/..."
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4">
                  <label className="block text-xs font-semibold text-slate-600">
                    Society Logo (Upload PNG / JPG / SVG / WEBP)
                  </label>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    {orgDraft.customLogoDataUrl && (
                      <img
                        src={orgDraft.customLogoDataUrl}
                        alt="Custom Society Logo Preview"
                        className="h-12 w-12 rounded-xl border border-[#E8E2D9] bg-white object-contain p-1"
                      />
                    )}
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E85D1A] bg-white px-3.5 py-2 text-xs font-bold text-[#E85D1A] hover:bg-[#FFF4ED]">
                      <ImageIcon className="h-4 w-4" />
                      <span>Upload New Logo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const r = new FileReader();
                          r.onload = () => {
                            if (typeof r.result === 'string') {
                              setOrgDraft({ ...orgDraft, customLogoDataUrl: r.result });
                            }
                          };
                          r.readAsDataURL(f);
                        }}
                      />
                    </label>
                    {orgDraft.customLogoDataUrl && (
                      <button
                        type="button"
                        onClick={() => setOrgDraft({ ...orgDraft, customLogoDataUrl: '' })}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                      >
                        Restore Default Emblem Logo
                      </button>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    updateSiteContent({ orgSettings: orgDraft });
                    setContentSavedMsg(
                      'Organization email, phone, address, Google Maps link & logo updated!'
                    );
                    setTimeout(() => setContentSavedMsg(null), 2500);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3 text-sm font-bold text-white hover:bg-[#C8460C]"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Organization &amp; Logo Settings</span>
                </button>
              </div>
            )}

            {/* Admin-Only: Bank Details & UPI QR Code Manager */}
            {isAdmin && (
              <div className="rounded-3xl border border-[#CBE1F2] bg-white p-7 shadow-2xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#1B78B4] uppercase">
                      Admin Financial Settings
                    </span>
                    <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#14213D]">
                      <Landmark className="h-5 w-5 text-[#1B78B4]" />
                      Bank Details &amp; UPI QR Code Manager
                    </h3>
                    <p className="text-xs text-slate-500">
                      Update ICICI/Bank account details, UPI ID, or upload a custom QR standee image.
                      Updates apply immediately across Home, Donate, and Challans.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Account Name
                    </label>
                    <input
                      type="text"
                      value={bankDraft.accountName}
                      onChange={(e) =>
                        setBankDraft({ ...bankDraft, accountName: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Bank Name</label>
                    <input
                      type="text"
                      value={bankDraft.bankName}
                      onChange={(e) => setBankDraft({ ...bankDraft, bankName: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Branch</label>
                    <input
                      type="text"
                      value={bankDraft.branch}
                      onChange={(e) => setBankDraft({ ...bankDraft, branch: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Account Number
                    </label>
                    <input
                      type="text"
                      value={bankDraft.accountNumber}
                      onChange={(e) =>
                        setBankDraft({ ...bankDraft, accountNumber: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 font-mono text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">IFSC Code</label>
                    <input
                      type="text"
                      value={bankDraft.ifsc}
                      onChange={(e) => setBankDraft({ ...bankDraft, ifsc: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 font-mono text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Merchant Header on QR
                    </label>
                    <input
                      type="text"
                      value={bankDraft.upiMerchantName}
                      onChange={(e) =>
                        setBankDraft({ ...bankDraft, upiMerchantName: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Official UPI ID (used for dynamic QR &amp; UPI app link)
                    </label>
                    <input
                      type="text"
                      value={bankDraft.upiId}
                      onChange={(e) => setBankDraft({ ...bankDraft, upiId: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 font-mono text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Custom QR Image (Optional — overrides auto-generated QR)
                    </label>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#1B78B4] bg-[#EDF6FC] px-3.5 py-2 text-xs font-bold text-[#1B78B4] hover:bg-[#1B78B4] hover:text-white">
                        <QrCode className="h-4 w-4" />
                        <span>Upload QR Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const r = new FileReader();
                            r.onload = () => {
                              if (typeof r.result === 'string') {
                                setBankDraft({ ...bankDraft, customQrDataUrl: r.result });
                              }
                            };
                            r.readAsDataURL(f);
                          }}
                        />
                      </label>
                      {bankDraft.customQrDataUrl && (
                        <button
                          type="button"
                          onClick={() => setBankDraft({ ...bankDraft, customQrDataUrl: '' })}
                          className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700"
                        >
                          Use Auto-Generated UPI QR
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    updateSiteContent({ bank: bankDraft });
                    setContentSavedMsg('Bank details & UPI QR code updated across the website!');
                    setTimeout(() => setContentSavedMsg(null), 2500);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-6 py-3 text-sm font-bold text-white hover:bg-[#1B78B4]"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Bank Details &amp; QR Code</span>
                </button>
              </div>
            )}

            {/* Partners, Sponsors & Documentation Manager */}
            <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                    Partner Records &amp; MOUs
                  </span>
                  <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#14213D]">
                    <Building2 className="h-5 w-5 text-[#E85D1A]" />
                    Partners, Details &amp; Documentation Manager
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add, edit, or remove sponsors/partners, update collaboration details &amp; MOU
                    references, or attach documentation files.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setPartnersDraft([
                      {
                        id: `ptr-${Date.now()}`,
                        name: '',
                        group: 'Corporate Sponsor',
                        documentationTitle: 'CSR Collaboration Agreement',
                        documentRef: `MOU-DASWS-${new Date().getFullYear()}`,
                        details: '',
                      },
                      ...partnersDraft,
                    ])
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#EDF6FC] px-3.5 py-2 text-xs font-bold text-[#1B78B4] hover:bg-[#1B78B4] hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                  Add Partner
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase">
                  Partners Page Intro Statement
                </label>
                <textarea
                  rows={2}
                  value={partnerIntroDraft}
                  onChange={(e) => setPartnerIntroDraft(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm"
                />
              </div>

              <div className="max-h-[480px] space-y-3 overflow-y-auto pr-1">
                {partnersDraft.map((p, idx) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4 space-y-3"
                  >
                    <div className="grid gap-2.5 sm:grid-cols-4">
                      <input
                        type="text"
                        value={p.name}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, name: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="Partner Name"
                        className="rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={p.group}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, group: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="Category (e.g. Banking & CSR)"
                        className="rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={p.documentationTitle}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, documentationTitle: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="Documentation Title"
                        className="rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={p.documentRef}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, documentRef: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="MOU / Ref Code"
                        className="rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 font-mono text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        type="text"
                        value={p.details}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, details: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="Collaboration details / scope..."
                        className="flex-1 rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-xs"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#CBE1F2] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#1B78B4] hover:bg-[#EDF6FC]">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{p.docFileName ? p.docFileName : 'Attach Doc'}</span>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const r = new FileReader();
                            r.onload = () => {
                              if (typeof r.result === 'string') {
                                const next = [...partnersDraft];
                                next[idx] = {
                                  ...p,
                                  docFileName: f.name,
                                  docDataUrl: r.result,
                                };
                                setPartnersDraft(next);
                              }
                            };
                            r.readAsDataURL(f);
                          }}
                        />
                      </label>
                      {partnersDraft.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setPartnersDraft(partnersDraft.filter((item) => item.id !== p.id))
                          }
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                          title="Remove partner"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  updateSiteContent({
                    partnerIntro: partnerIntroDraft,
                    partners: partnersDraft.filter((p) => p.name.trim()),
                  });
                  setContentSavedMsg('Partners, details & documentation updated!');
                  setTimeout(() => setContentSavedMsg(null), 2500);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3 text-sm font-bold text-white hover:bg-[#C8460C]"
              >
                <Save className="h-4 w-4" />
                <span>Publish Partners &amp; Documentation</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: LIVE WEBSITE CONTENT MANAGER (HOME, EXEC COMMITTEE, ADVISORY BOARD, EVENTS, MEDIA) */}
        {activeTab === 'content' && canEditContent && (
          <div className="space-y-8">
            {contentSavedMsg && (
              <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-800 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-5 w-5" />
                <span>{contentSavedMsg}</span>
              </div>
            )}

            <form
              onSubmit={handleSaveCoreContent}
              className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#14213D]">
                    Edit Home, Executive Committee &amp; Advisory Board
                  </h2>
                  <p className="text-sm text-slate-600">
                    Changes saved here update the live Home Page and About Us page immediately.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    resetSiteContent();
                    setWelcomeDraft(HOME_CONTENT.welcome);
                    setMissionDraft(HOME_CONTENT.mission);
                    setVisionDraft(HOME_CONTENT.vision);
                    setExecDraft(SITE_CONFIG.leadership.executiveCommittee);
                    setAdvisoryDraft(SITE_CONFIG.leadership.advisoryBoard);
                    setContentSavedMsg('Restored default site content.');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E2D9] px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-[#FAF8F5]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Defaults
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase">
                    Home Welcome Message
                  </label>
                  <textarea
                    rows={3}
                    value={welcomeDraft}
                    onChange={(e) => setWelcomeDraft(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase">
                      Mission Statement
                    </label>
                    <textarea
                      rows={3}
                      value={missionDraft}
                      onChange={(e) => setMissionDraft(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase">
                      Vision Statement
                    </label>
                    <textarea
                      rows={3}
                      value={visionDraft}
                      onChange={(e) => setVisionDraft(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B78B4] focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Executive Committee */}
              <div>
                <h3 className="text-xs font-bold text-slate-600 uppercase">
                  Executive Committee Names (About Us)
                </h3>
                <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {execDraft.map((item, idx) => (
                    <div
                      key={item.role}
                      className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-3"
                    >
                      <label className="block text-[11px] font-bold text-[#1B78B4] uppercase">
                        {item.role}
                      </label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => {
                          const next = [...execDraft];
                          next[idx] = { ...item, name: e.target.value };
                          setExecDraft(next);
                        }}
                        className="mt-1 w-full rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-sm font-semibold text-[#14213D]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Advisory Board Editor */}
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xs font-bold text-slate-600 uppercase">
                    Advisory Board Members (About Us)
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setAdvisoryDraft([...advisoryDraft, { name: '', affiliation: '' }])
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#EDF6FC] px-3 py-1.5 text-xs font-bold text-[#1B78B4] hover:bg-[#1B78B4] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Advisor
                  </button>
                </div>

                <div className="mt-2 space-y-2.5">
                  {advisoryDraft.map((adv, idx) => (
                    <div
                      key={idx}
                      className="grid items-center gap-3 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-3 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-5">
                        <input
                          type="text"
                          value={adv.name}
                          onChange={(e) => {
                            const next = [...advisoryDraft];
                            next[idx] = { ...adv, name: e.target.value };
                            setAdvisoryDraft(next);
                          }}
                          placeholder="Advisor Name (e.g. Prof. S. Das)"
                          className="w-full rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-sm font-semibold text-[#14213D]"
                        />
                      </div>
                      <div className="sm:col-span-6">
                        <input
                          type="text"
                          value={adv.affiliation}
                          onChange={(e) => {
                            const next = [...advisoryDraft];
                            next[idx] = { ...adv, affiliation: e.target.value };
                            setAdvisoryDraft(next);
                          }}
                          placeholder="Affiliation (e.g. NIT Durgapur)"
                          className="w-full rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-sm text-slate-700"
                        />
                      </div>
                      <div className="flex justify-end sm:col-span-1">
                        {advisoryDraft.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setAdvisoryDraft(advisoryDraft.filter((_, i) => i !== idx))
                            }
                            className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                            title="Remove advisor"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#C8460C]"
              >
                <Save className="h-4 w-4" />
                <span>Publish Changes to Website</span>
              </button>
            </form>

            {/* Home Current Events Rotatory Carousel Control Panel */}
            <div className="rounded-3xl border border-[#CBE1F2] bg-white p-7 shadow-2xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#1B78B4] uppercase">
                    Home Page Rotatory System
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#14213D]">
                    Current Events Image / Video Carousel Settings
                  </h2>
                  <p className="text-xs text-slate-500">
                    Controls the auto-rotating Current Events showcase on the Home Page using
                    images and videos attached to Upcoming Events below.
                  </p>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#FAF8F5] px-4 py-2 text-xs font-bold text-[#14213D] ring-1 ring-[#E8E2D9]">
                  <input
                    type="checkbox"
                    checked={rotatoryDraft.enabled}
                    onChange={(e) =>
                      setRotatoryDraft({ ...rotatoryDraft, enabled: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#E85D1A]"
                  />
                  <span>Enable Home Rotatory Carousel</span>
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600">
                    Rotatory Section Heading
                  </label>
                  <input
                    type="text"
                    value={rotatoryDraft.heading}
                    onChange={(e) =>
                      setRotatoryDraft({ ...rotatoryDraft, heading: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Auto-Rotate Interval (Seconds)
                  </label>
                  <select
                    value={rotatoryDraft.intervalSeconds}
                    onChange={(e) =>
                      setRotatoryDraft({
                        ...rotatoryDraft,
                        intervalSeconds: Number(e.target.value) || 4,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                  >
                    <option value={3}>3 seconds</option>
                    <option value={4}>4 seconds</option>
                    <option value={6}>6 seconds</option>
                    <option value={8}>8 seconds</option>
                    <option value={10}>10 seconds</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  updateSiteContent({ rotatoryConfig: rotatoryDraft });
                  setContentSavedMsg('Home Event Rotatory settings updated!');
                  setTimeout(() => setContentSavedMsg(null), 2500);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1B78B4]"
              >
                <Save className="h-4 w-4" />
                <span>Save Rotatory Settings</span>
              </button>
            </div>

            {/* Events & Media Quick Publishers (with Multi-Image/Video Support) */}
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#14213D]">
                  <CalendarPlus className="h-5 w-5 text-[#E85D1A]" />
                  Publish Upcoming Event
                </h3>
                <form onSubmit={handleAddEvent} className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    placeholder="Event Title"
                    className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={newEventDates}
                      onChange={(e) => setNewEventDates(e.target.value)}
                      placeholder="Dates (e.g. 15 Feb 2027)"
                      className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={newEventVenue}
                      onChange={(e) => setNewEventVenue(e.target.value)}
                      placeholder="Venue (e.g. Tilak Maidan)"
                      className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={newEventDesc}
                    onChange={(e) => setNewEventDesc(e.target.value)}
                    placeholder="Event description..."
                    className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  />

                  <MediaAttachmentsEditor
                    items={newEventMedia}
                    onChange={setNewEventMedia}
                    label="Event Images / Videos (One or Multiple)"
                  />

                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={newEventRotatory}
                      onChange={(e) => setNewEventRotatory(e.target.checked)}
                      className="h-4 w-4 accent-[#E85D1A]"
                    />
                    <span>Show in Home Page Current Events Rotatory Carousel</span>
                  </label>

                  <button
                    type="submit"
                    className="rounded-xl bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1B78B4]"
                  >
                    Publish Event
                  </button>
                </form>

                <div className="mt-5 space-y-2.5 border-t border-[#E8E2D9] pt-4">
                  <p className="text-xs font-bold text-slate-500 uppercase">
                    Live Events ({siteContent.upcomingEvents.length})
                  </p>
                  {siteContent.upcomingEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] p-3 text-xs space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-bold text-[#14213D]">{ev.title}</span>
                          <span className="ml-2 text-[11px] text-slate-500">
                            ({ev.media?.length ?? 0} media)
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#1B78B4] ring-1 ring-[#E8E2D9]">
                            <input
                              type="checkbox"
                              checked={ev.showInRotatory !== false}
                              onChange={(e) =>
                                updateSiteContent({
                                  upcomingEvents: siteContent.upcomingEvents.map((item) =>
                                    item.id === ev.id
                                      ? { ...item, showInRotatory: e.target.checked }
                                      : item
                                  ),
                                })
                              }
                              className="h-3 w-3 accent-[#E85D1A]"
                            />
                            Home Rotatory
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingEventMediaId(editingEventMediaId === ev.id ? null : ev.id)
                            }
                            className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-bold text-[#14213D] ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]"
                          >
                            {editingEventMediaId === ev.id ? 'Close Media' : 'Edit Media'}
                          </button>
                          {siteContent.upcomingEvents.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                updateSiteContent({
                                  upcomingEvents: siteContent.upcomingEvents.filter(
                                    (item) => item.id !== ev.id
                                  ),
                                })
                              }
                              className="text-rose-600 hover:text-rose-800"
                              title="Remove event"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {editingEventMediaId === ev.id && (
                        <MediaAttachmentsEditor
                          items={ev.media || []}
                          onChange={(nextMedia) =>
                            updateSiteContent({
                              upcomingEvents: siteContent.upcomingEvents.map((item) =>
                                item.id === ev.id ? { ...item, media: nextMedia } : item
                              ),
                            })
                          }
                          label="Event Photos & Videos"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#14213D]">
                  <Newspaper className="h-5 w-5 text-[#1B78B4]" />
                  Publish Media / Report
                </h3>
                <form onSubmit={handleAddPublication} className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={newPubTitle}
                    onChange={(e) => setNewPubTitle(e.target.value)}
                    placeholder="Headline"
                    className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  />
                  <select
                    value={newPubType}
                    onChange={(e) => setNewPubType(e.target.value)}
                    className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  >
                    <option>Press Coverage</option>
                    <option>Annual Report</option>
                    <option>Newsletter</option>
                    <option>Impact Story</option>
                  </select>
                  <textarea
                    rows={2}
                    required
                    value={newPubSummary}
                    onChange={(e) => setNewPubSummary(e.target.value)}
                    placeholder="Summary..."
                    className="w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                  />

                  <MediaAttachmentsEditor
                    items={newPubMedia}
                    onChange={setNewPubMedia}
                    label="Report / Story Images or Videos (One or Multiple)"
                  />

                  <button
                    type="submit"
                    className="rounded-xl bg-[#1B78B4] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#145B8A]"
                  >
                    Publish Article
                  </button>
                </form>

                <div className="mt-5 space-y-2.5 border-t border-[#E8E2D9] pt-4">
                  <p className="text-xs font-bold text-slate-500 uppercase">
                    Live Publications ({siteContent.mediaPublications.length})
                  </p>
                  {siteContent.mediaPublications.map((pub) => (
                    <div
                      key={pub.id}
                      className="rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] p-3 text-xs space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-bold text-[#14213D]">{pub.title}</span>
                          <span className="ml-2 text-[11px] text-slate-500">
                            ({pub.media?.length ?? 0} media)
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingPubMediaId(editingPubMediaId === pub.id ? null : pub.id)
                            }
                            className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-bold text-[#14213D] ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]"
                          >
                            {editingPubMediaId === pub.id ? 'Close Media' : 'Edit Media'}
                          </button>
                          {siteContent.mediaPublications.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                updateSiteContent({
                                  mediaPublications: siteContent.mediaPublications.filter(
                                    (item) => item.id !== pub.id
                                  ),
                                })
                              }
                              className="text-rose-600 hover:text-rose-800"
                              title="Remove publication"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {editingPubMediaId === pub.id && (
                        <MediaAttachmentsEditor
                          items={pub.media || []}
                          onChange={(nextMedia) =>
                            updateSiteContent({
                              mediaPublications: siteContent.mediaPublications.map((item) =>
                                item.id === pub.id ? { ...item, media: nextMedia } : item
                              ),
                            })
                          }
                          label="Publication Photos & Videos"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Admin-Only: Client & Partner Testimonials Manager */}
            {isAdmin && (
              <div className="rounded-3xl border border-[#F5D6C3] bg-white p-7 shadow-2xs space-y-5">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                    Admin Content Permission
                  </span>
                  <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#14213D]">
                    <Quote className="h-5 w-5 text-[#E85D1A]" />
                    Client, Beneficiary &amp; Partner Testimonials
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add new client or partner testimonials or remove existing ones shown on the Home
                    Page.
                  </p>
                </div>

                <form
                  onSubmit={handleAddTestimonial}
                  className="space-y-3 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4"
                >
                  <p className="text-xs font-bold text-[#14213D] uppercase">
                    Add New Testimonial
                  </p>
                  <textarea
                    rows={2}
                    required
                    value={newTestQuote}
                    onChange={(e) => setNewTestQuote(e.target.value)}
                    placeholder="Testimonial quote..."
                    className="w-full rounded-xl border border-[#E8E2D9] bg-white px-3.5 py-2 text-sm"
                  />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={newTestAuthor}
                      onChange={(e) => setNewTestAuthor(e.target.value)}
                      placeholder="Author / Role (e.g. CSR Manager)"
                      className="w-full rounded-xl border border-[#E8E2D9] bg-white px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={newTestOrg}
                      onChange={(e) => setNewTestOrg(e.target.value)}
                      placeholder="Organization / City (e.g. Canara Bank)"
                      className="w-full rounded-xl border border-[#E8E2D9] bg-white px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={newTestType}
                      onChange={(e) => setNewTestType(e.target.value)}
                      placeholder="Category (e.g. Partner / Beneficiary)"
                      className="w-full rounded-xl border border-[#E8E2D9] bg-white px-3.5 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#E85D1A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C8460C]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Testimonial</span>
                  </button>
                </form>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-500 uppercase">
                    Live Testimonials ({(siteContent.testimonials ?? TESTIMONIALS).length})
                  </p>
                  {(siteContent.testimonials ?? TESTIMONIALS).length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#E8E2D9] p-4 text-xs text-slate-500">
                      No testimonials currently published. Add one above to display it on the Home
                      Page.
                    </p>
                  ) : (
                    <div className="grid gap-3 md:grid-cols-2">
                      {(siteContent.testimonials ?? TESTIMONIALS).map((t) => (
                        <div
                          key={t.id}
                          className="flex flex-col justify-between rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4 text-xs"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#E85D1A] ring-1 ring-[#E8E2D9]">
                                {t.type || 'Partner'}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleDeleteTestimonial(t.id)}
                                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50"
                                title="Delete testimonial"
                              >
                                <Trash2 className="h-3 w-3" />
                                Delete
                              </button>
                            </div>
                            <p className="mt-2.5 leading-relaxed text-slate-700">“{t.quote}”</p>
                          </div>
                          <div className="mt-3 border-t border-[#E8E2D9] pt-2">
                            <p className="font-bold text-[#14213D]">{t.author}</p>
                            <p className="text-[11px] font-medium text-[#1B78B4]">{t.org}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Admin-Only: Organization Contact, Address, Maps & Logo Manager */}
            {isAdmin && (
              <div className="rounded-3xl border border-[#F5D6C3] bg-white p-7 shadow-2xs space-y-5">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                    Admin Organization Settings
                  </span>
                  <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#14213D]">
                    <MapPin className="h-5 w-5 text-[#E85D1A]" />
                    Email, Phone, Address, Google Maps &amp; Logo
                  </h3>
                  <p className="text-xs text-slate-500">
                    Changes saved here update the Navbar, Footer, About Us, Donate CSR Desk, and
                    Contact Us page across the entire website.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={orgDraft.email}
                      onChange={(e) => setOrgDraft({ ...orgDraft, email: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Official Phone Number
                    </label>
                    <input
                      type="text"
                      value={orgDraft.phone}
                      onChange={(e) => setOrgDraft({ ...orgDraft, phone: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Registered Office Address
                    </label>
                    <input
                      type="text"
                      value={orgDraft.address}
                      onChange={(e) => setOrgDraft({ ...orgDraft, address: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Google Maps Link
                    </label>
                    <input
                      type="url"
                      value={orgDraft.mapsUrl}
                      onChange={(e) => setOrgDraft({ ...orgDraft, mapsUrl: e.target.value })}
                      placeholder="https://maps.app.goo.gl/..."
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4">
                  <label className="block text-xs font-semibold text-slate-600">
                    Society Logo (Upload PNG / JPG / SVG / WEBP)
                  </label>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    {orgDraft.customLogoDataUrl && (
                      <img
                        src={orgDraft.customLogoDataUrl}
                        alt="Custom Society Logo Preview"
                        className="h-12 w-12 rounded-xl border border-[#E8E2D9] bg-white object-contain p-1"
                      />
                    )}
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E85D1A] bg-white px-3.5 py-2 text-xs font-bold text-[#E85D1A] hover:bg-[#FFF4ED]">
                      <ImageIcon className="h-4 w-4" />
                      <span>Upload New Logo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const r = new FileReader();
                          r.onload = () => {
                            if (typeof r.result === 'string') {
                              setOrgDraft({ ...orgDraft, customLogoDataUrl: r.result });
                            }
                          };
                          r.readAsDataURL(f);
                        }}
                      />
                    </label>
                    {orgDraft.customLogoDataUrl && (
                      <button
                        type="button"
                        onClick={() => setOrgDraft({ ...orgDraft, customLogoDataUrl: '' })}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                      >
                        Restore Default Emblem Logo
                      </button>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    updateSiteContent({ orgSettings: orgDraft });
                    setContentSavedMsg(
                      'Organization email, phone, address, Google Maps link & logo updated!'
                    );
                    setTimeout(() => setContentSavedMsg(null), 2500);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3 text-sm font-bold text-white hover:bg-[#C8460C]"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Organization &amp; Logo Settings</span>
                </button>
              </div>
            )}

            {/* Admin-Only: Bank Details & UPI QR Code Manager */}
            {isAdmin && (
              <div className="rounded-3xl border border-[#CBE1F2] bg-white p-7 shadow-2xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#1B78B4] uppercase">
                      Admin Financial Settings
                    </span>
                    <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#14213D]">
                      <Landmark className="h-5 w-5 text-[#1B78B4]" />
                      Bank Details &amp; UPI QR Code Manager
                    </h3>
                    <p className="text-xs text-slate-500">
                      Update ICICI/Bank account details, UPI ID, or upload a custom QR standee image.
                      Updates apply immediately across Home, Donate, and Challans.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Account Name
                    </label>
                    <input
                      type="text"
                      value={bankDraft.accountName}
                      onChange={(e) =>
                        setBankDraft({ ...bankDraft, accountName: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Bank Name</label>
                    <input
                      type="text"
                      value={bankDraft.bankName}
                      onChange={(e) => setBankDraft({ ...bankDraft, bankName: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Branch</label>
                    <input
                      type="text"
                      value={bankDraft.branch}
                      onChange={(e) => setBankDraft({ ...bankDraft, branch: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Account Number
                    </label>
                    <input
                      type="text"
                      value={bankDraft.accountNumber}
                      onChange={(e) =>
                        setBankDraft({ ...bankDraft, accountNumber: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 font-mono text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">IFSC Code</label>
                    <input
                      type="text"
                      value={bankDraft.ifsc}
                      onChange={(e) => setBankDraft({ ...bankDraft, ifsc: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 font-mono text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Merchant Header on QR
                    </label>
                    <input
                      type="text"
                      value={bankDraft.upiMerchantName}
                      onChange={(e) =>
                        setBankDraft({ ...bankDraft, upiMerchantName: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Official UPI ID (used for dynamic QR &amp; UPI app link)
                    </label>
                    <input
                      type="text"
                      value={bankDraft.upiId}
                      onChange={(e) => setBankDraft({ ...bankDraft, upiId: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2.5 font-mono text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Custom QR Image (Optional — overrides auto-generated QR)
                    </label>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#1B78B4] bg-[#EDF6FC] px-3.5 py-2 text-xs font-bold text-[#1B78B4] hover:bg-[#1B78B4] hover:text-white">
                        <QrCode className="h-4 w-4" />
                        <span>Upload QR Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const r = new FileReader();
                            r.onload = () => {
                              if (typeof r.result === 'string') {
                                setBankDraft({ ...bankDraft, customQrDataUrl: r.result });
                              }
                            };
                            r.readAsDataURL(f);
                          }}
                        />
                      </label>
                      {bankDraft.customQrDataUrl && (
                        <button
                          type="button"
                          onClick={() => setBankDraft({ ...bankDraft, customQrDataUrl: '' })}
                          className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700"
                        >
                          Use Auto-Generated UPI QR
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    updateSiteContent({ bank: bankDraft });
                    setContentSavedMsg('Bank details & UPI QR code updated across the website!');
                    setTimeout(() => setContentSavedMsg(null), 2500);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-6 py-3 text-sm font-bold text-white hover:bg-[#1B78B4]"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Bank Details &amp; QR Code</span>
                </button>
              </div>
            )}

            {/* Partners, Sponsors & Documentation Manager */}
            <div className="rounded-3xl border border-[#E8E2D9] bg-white p-7 shadow-2xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                    Partner Records &amp; MOUs
                  </span>
                  <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#14213D]">
                    <Building2 className="h-5 w-5 text-[#E85D1A]" />
                    Partners, Details &amp; Documentation Manager
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add, edit, or remove sponsors/partners, update collaboration details &amp; MOU
                    references, or attach documentation files.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setPartnersDraft([
                      {
                        id: `ptr-${Date.now()}`,
                        name: '',
                        group: 'Corporate Sponsor',
                        documentationTitle: 'CSR Collaboration Agreement',
                        documentRef: `MOU-DASWS-${new Date().getFullYear()}`,
                        details: '',
                      },
                      ...partnersDraft,
                    ])
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#EDF6FC] px-3.5 py-2 text-xs font-bold text-[#1B78B4] hover:bg-[#1B78B4] hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                  Add Partner
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase">
                  Partners Page Intro Statement
                </label>
                <textarea
                  rows={2}
                  value={partnerIntroDraft}
                  onChange={(e) => setPartnerIntroDraft(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm"
                />
              </div>

              <div className="max-h-[480px] space-y-3 overflow-y-auto pr-1">
                {partnersDraft.map((p, idx) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4 space-y-3"
                  >
                    <div className="grid gap-2.5 sm:grid-cols-4">
                      <input
                        type="text"
                        value={p.name}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, name: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="Partner Name"
                        className="rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={p.group}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, group: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="Category (e.g. Banking & CSR)"
                        className="rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={p.documentationTitle}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, documentationTitle: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="Documentation Title"
                        className="rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={p.documentRef}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, documentRef: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="MOU / Ref Code"
                        className="rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 font-mono text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        type="text"
                        value={p.details}
                        onChange={(e) => {
                          const next = [...partnersDraft];
                          next[idx] = { ...p, details: e.target.value };
                          setPartnersDraft(next);
                        }}
                        placeholder="Collaboration details / scope..."
                        className="flex-1 rounded-lg border border-[#E8E2D9] bg-white px-3 py-1.5 text-xs"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#CBE1F2] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#1B78B4] hover:bg-[#EDF6FC]">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{p.docFileName ? p.docFileName : 'Attach Doc'}</span>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const r = new FileReader();
                            r.onload = () => {
                              if (typeof r.result === 'string') {
                                const next = [...partnersDraft];
                                next[idx] = {
                                  ...p,
                                  docFileName: f.name,
                                  docDataUrl: r.result,
                                };
                                setPartnersDraft(next);
                              }
                            };
                            r.readAsDataURL(f);
                          }}
                        />
                      </label>
                      {partnersDraft.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setPartnersDraft(partnersDraft.filter((item) => item.id !== p.id))
                          }
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                          title="Remove partner"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  updateSiteContent({
                    partnerIntro: partnerIntroDraft,
                    partners: partnersDraft.filter((p) => p.name.trim()),
                  });
                  setContentSavedMsg('Partners, details & documentation updated!');
                  setTimeout(() => setContentSavedMsg(null), 2500);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E85D1A] px-6 py-3 text-sm font-bold text-white hover:bg-[#C8460C]"
              >
                <Save className="h-4 w-4" />
                <span>Publish Partners &amp; Documentation</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Uploaded Challan & Receipt Inspection Modal */}
      {viewingTxReceipt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setViewingTxReceipt(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewingTxReceipt(null)}
              className="absolute top-4 right-4 rounded-full bg-[#FAF8F5] p-2 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-bold text-[#1B78B4] uppercase">
              Uploaded Receipt &amp; Challan Proof
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-[#14213D]">
              {viewingTxReceipt.donorName} • ₹{viewingTxReceipt.amount.toLocaleString('en-IN')}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Receipt: {viewingTxReceipt.receiptNo}
              {viewingTxReceipt.challanNo ? ` • Challan: ${viewingTxReceipt.challanNo}` : ''} • Ref:{' '}
              {viewingTxReceipt.gatewayRef}
            </p>

            <div className="mt-4 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-4">
              {viewingTxReceipt.receiptDataUrl?.startsWith('data:image') ||
              viewingTxReceipt.receiptUrl?.match(/\.(png|jpg|jpeg|webp)$/i) ? (
                <img
                  src={viewingTxReceipt.receiptDataUrl || viewingTxReceipt.receiptUrl}
                  alt="Donor uploaded payment receipt"
                  className="max-h-80 w-full rounded-xl object-contain"
                />
              ) : (
                <div className="py-6 text-center text-sm text-slate-600">
                  <FileText className="mx-auto h-8 w-8 text-[#1B78B4]" />
                  <p className="mt-2 font-bold">
                    {viewingTxReceipt.receiptFileName || 'Attached Receipt Document'}
                  </p>
                  {viewingTxReceipt.receiptUrl && (
                    <a
                      href={viewingTxReceipt.receiptUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-xs font-bold text-[#1B78B4] underline"
                    >
                      Open Uploaded File
                    </a>
                  )}
                </div>
              )}
            </div>

            {isAdmin && viewingTxReceipt.status === 'Pending Verification' && (
              <button
                type="button"
                onClick={() => {
                  updateTransactionStatus(viewingTxReceipt.id, 'Completed');
                  setViewingTxReceipt(null);
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Verify Receipt &amp; Mark Completed</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
