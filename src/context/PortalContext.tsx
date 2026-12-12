import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  HOME_CONTENT,
  MEDIA_PUBLICATIONS,
  MediaPublicationItem,
  SUPPORTERS_LIST,
  TESTIMONIALS,
  TestimonialItem,
  UPCOMING_EVENTS,
  UpcomingEventItem,
} from '../data/ngoData';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  isSupabaseConfigured,
  supabase,
  uploadDataUrlToSupabase,
} from '../lib/supabaseClient';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';
export type MembershipTier =
  | 'Executive'
  | 'Life Member'
  | 'Associate Member'
  | 'Institutional'
  | 'None';

export type PaymentGateway =
  | 'Paytm / Card & UPI'
  | 'UPI QR'
  | 'ICICI Bank NEFT'
  | 'Challan & Receipt'
  | 'In-Kind';
export type TransactionStatus = 'Completed' | 'Pending Verification' | 'Failed';
export type SupabaseSyncStatus = 'connected' | 'setup-needed' | 'local-only';

export interface TransactionRecord {
  id: string;
  receiptNo: string;
  challanNo?: string;
  gateway: PaymentGateway;
  paymentChannel?: string;
  gatewayRef: string;
  donorUserId?: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  mode: 'Monetary' | 'In-Kind' | 'Sponsorship' | 'Tribute';
  cause: string;
  amount: number;
  inKindDetails?: string;
  tributeName?: string;
  receiptFileName?: string;
  receiptDataUrl?: string;
  receiptUrl?: string;
  status: TransactionStatus;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  email: string;
  password: string;
  phone: string;
  registrationType: 'member' | 'donor';
  approvalStatus: ApprovalStatus;
  rights: {
    admin: boolean;
    content: boolean;
    member: boolean;
    donor: boolean;
  };
  membershipTier: MembershipTier;
  designation: string;
  memberCode?: string;
  bio: string;
  joinedAt: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  group: string;
  documentationTitle: string;
  documentRef: string;
  details: string;
  docFileName?: string;
  docDataUrl?: string;
}

export interface PartnerPillar {
  title: string;
  desc: string;
}

export interface BankSettings {
  accountName: string;
  bankName: string;
  branch: string;
  accountNumber: string;
  ifsc: string;
  upiId: string;
  upiMerchantName: string;
  customQrDataUrl?: string;
}

export interface OrgSettings {
  email: string;
  phone: string;
  address: string;
  mapsUrl: string;
  customLogoDataUrl?: string;
}

export interface RotatoryConfig {
  enabled: boolean;
  intervalSeconds: number;
  heading: string;
}

export interface SiteContentState {
  welcome: string;
  mission: string;
  vision: string;
  executiveCommittee: { role: string; name: string }[];
  advisoryBoard: { name: string; affiliation: string }[];
  upcomingEvents: UpcomingEventItem[];
  mediaPublications: MediaPublicationItem[];
  rotatoryConfig: RotatoryConfig;
  testimonials: TestimonialItem[];
  bank: BankSettings;
  orgSettings: OrgSettings;
  partnerIntro: string;
  partnerPillars: PartnerPillar[];
  partners: PartnerItem[];
}

interface PortalContextValue {
  profiles: UserProfile[];
  currentUser: UserProfile | null;
  siteContent: SiteContentState;
  transactions: TransactionRecord[];
  supabaseStatus: SupabaseSyncStatus;
  supabaseMessage: string;
  login: (identifier: string, password: string) => { ok: boolean; message: string };
  logout: () => void;
  registerProfile: (input: {
    fullName: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    registrationType: 'member' | 'donor';
    membershipTier?: MembershipTier;
    bio?: string;
  }) => { ok: boolean; message: string; profile?: UserProfile };
  updateProfileRights: (
    id: string,
    patch: Partial<
      Pick<
        UserProfile,
        'fullName' | 'approvalStatus' | 'rights' | 'membershipTier' | 'designation' | 'bio'
      >
    >
  ) => void;
  updateCredentials: (
    targetUserId: string,
    input: {
      fullName?: string;
      email?: string;
      username?: string;
      newPassword?: string;
    }
  ) => { ok: boolean; message: string };
  deleteProfile: (targetUserId: string) => { ok: boolean; message: string };
  updateOwnBio: (bio: string) => void;
  updateSiteContent: (patch: Partial<SiteContentState>) => void;
  resetSiteContent: () => void;
  addTransaction: (
    tx: Omit<TransactionRecord, 'id' | 'receiptNo' | 'createdAt'>
  ) => TransactionRecord;
  updateTransactionStatus: (id: string, status: TransactionStatus) => void;
}

const STORAGE_PROFILES_KEY = 'dasws_portal_profiles_v2';
const STORAGE_SESSION_KEY = 'dasws_portal_session_v2';
const STORAGE_CONTENT_KEY = 'dasws_site_content_v2';
const STORAGE_TX_KEY = 'dasws_transactions_v2';

const DEFAULT_PARTNER_PILLARS: PartnerPillar[] = [
  {
    title: 'Corporate Sponsors',
    desc: 'Entities contributing to large-scale programs like the South Bengal Health, Education, and Cultural Fair, annual clothes drives, and free health camps.',
  },
  {
    title: 'Institutional Collaborators',
    desc: 'Medical institutions, educational bodies, cultural organizations, and PSUs partnering with us to deliver impactful community services.',
  },
  {
    title: 'Local Government & Civic Bodies',
    desc: 'Logistical and infrastructural support enabling efficient execution and wider community reach.',
  },
  {
    title: 'Philanthropists & Volunteers',
    desc: 'Every individual who has stood beside us with time, effort, or monetary support.',
  },
];

const DEFAULT_PARTNERS: PartnerItem[] = SUPPORTERS_LIST.map((s, idx) => ({
  id: `ptr-${idx + 1}`,
  name: s.name,
  group: s.group,
  documentationTitle: `${s.name} Collaboration Record`,
  documentRef: `MOU-DASWS-${String(2024 + (idx % 3))}-${String(idx + 101)}`,
  details: `${s.group} partner supporting Durgapur Aradhana Social Welfare Society across health camps, cultural heritage programs, and community welfare drives.`,
}));

const DEFAULT_SITE_CONTENT: SiteContentState = {
  welcome: HOME_CONTENT.welcome,
  mission: HOME_CONTENT.mission,
  vision: HOME_CONTENT.vision,
  executiveCommittee: SITE_CONFIG.leadership.executiveCommittee,
  advisoryBoard: SITE_CONFIG.leadership.advisoryBoard,
  upcomingEvents: UPCOMING_EVENTS,
  mediaPublications: MEDIA_PUBLICATIONS,
  rotatoryConfig: {
    enabled: true,
    intervalSeconds: 4,
    heading: 'Current Events & Community Highlights',
  },
  testimonials: TESTIMONIALS,
  bank: {
    accountName: SITE_CONFIG.bankAndUpi.accountName,
    bankName: SITE_CONFIG.bankAndUpi.bankName,
    branch: SITE_CONFIG.bankAndUpi.branch,
    accountNumber: SITE_CONFIG.bankAndUpi.accountNumber,
    ifsc: SITE_CONFIG.bankAndUpi.ifsc,
    upiId: SITE_CONFIG.bankAndUpi.upiId,
    upiMerchantName: SITE_CONFIG.bankAndUpi.upiMerchantName,
    customQrDataUrl: SITE_CONFIG.bankAndUpi.customQrPath,
  },
  orgSettings: {
    email: SITE_CONFIG.organization.email,
    phone: SITE_CONFIG.organization.phone,
    address: SITE_CONFIG.organization.address,
    mapsUrl: SITE_CONFIG.organization.mapsUrl,
    customLogoDataUrl: SITE_CONFIG.organization.customLogoPath,
  },
  partnerIntro:
    'At Durgapur Aradhana Social Welfare Society, we deeply value the support and trust placed in us by our sponsors, donors, public officials, and institutional partners.',
  partnerPillars: DEFAULT_PARTNER_PILLARS,
  partners: DEFAULT_PARTNERS,
};

const SEED_PROFILES: UserProfile[] = [
  {
    id: 'usr-admin-1',
    fullName: 'Anirban Chatterjee',
    username: 'admin',
    email: 'admin@aradhana.org',
    password: 'admin123',
    phone: '+91-8167334098',
    registrationType: 'member',
    approvalStatus: 'approved',
    rights: { admin: true, content: true, member: true, donor: true },
    membershipTier: 'Executive',
    designation: 'Society Administrator',
    memberCode: 'DASWS-MEM-001',
    bio: 'Overseeing governance, member approvals, CSR partnerships, and digital outreach since 2013.',
    joinedAt: '2013-12-10',
  },
  {
    id: 'usr-editor-2',
    fullName: 'Suhana Mukherjee',
    username: 'editor',
    email: 'editor@aradhana.org',
    password: 'editor123',
    phone: '+91-9832011223',
    registrationType: 'member',
    approvalStatus: 'approved',
    rights: { admin: false, content: true, member: true, donor: false },
    membershipTier: 'Life Member',
    designation: 'Content & Cultural Coordinator',
    memberCode: 'DASWS-MEM-014',
    bio: 'Managing event announcements, Dharmamangal cultural documentation, and quarterly newsletters.',
    joinedAt: '2018-04-15',
  },
  {
    id: 'usr-member-3',
    fullName: 'Dr. Subhashis Roy',
    username: 'member',
    email: 'member@aradhana.org',
    password: 'member123',
    phone: '+91-9434055678',
    registrationType: 'member',
    approvalStatus: 'approved',
    rights: { admin: false, content: false, member: true, donor: true },
    membershipTier: 'Life Member',
    designation: 'Medical Camp Lead',
    memberCode: 'DASWS-MEM-027',
    bio: 'Coordinating free health check-up camps and medicine distribution across Durgapur.',
    joinedAt: '2020-08-22',
  },
  {
    id: 'usr-member-4',
    fullName: 'Debolina Sen',
    username: 'debolina',
    email: 'debolina@aradhana.org',
    password: 'member123',
    phone: '+91-9800441190',
    registrationType: 'member',
    approvalStatus: 'approved',
    rights: { admin: false, content: false, member: true, donor: false },
    membershipTier: 'Associate Member',
    designation: 'Education & Youth Mentor',
    memberCode: 'DASWS-MEM-041',
    bio: 'Leading academic kit distributions and Sob Peyechir Asor student workshops.',
    joinedAt: '2022-01-19',
  },
  {
    id: 'usr-donor-5',
    fullName: 'Rakesh Agarwal',
    username: 'donor',
    email: 'donor@aradhana.org',
    password: 'donor123',
    phone: '+91-9831199887',
    registrationType: 'donor',
    approvalStatus: 'approved',
    rights: { admin: false, content: false, member: false, donor: true },
    membershipTier: 'None',
    designation: 'Registered Supporter & Donor',
    bio: 'Supporting annual clothes distribution and student scholarship sponsorships.',
    joinedAt: '2024-11-05',
  },
  {
    id: 'usr-pending-6',
    fullName: 'Priyanka Banerjee',
    username: 'priyanka.b',
    email: 'priyanka.applicant@example.com',
    password: 'user123',
    phone: '+91-9732104455',
    registrationType: 'member',
    approvalStatus: 'pending',
    rights: { admin: false, content: false, member: false, donor: true },
    membershipTier: 'Associate Member',
    designation: 'New Member Applicant',
    bio: 'Teacher based in A-Zone Durgapur keen to volunteer in weekend literacy drives.',
    joinedAt: '2026-12-10',
  },
];

const SEED_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-1001',
    receiptNo: 'DASWS-2026-1001',
    gateway: 'Paytm / Card & UPI',
    paymentChannel: 'Paytm UPI (0% Fee)',
    gatewayRef: 'PTM20261209018842',
    donorUserId: 'usr-donor-5',
    donorName: 'Rakesh Agarwal',
    donorEmail: 'donor@aradhana.org',
    donorPhone: '+91-9831199887',
    mode: 'Monetary',
    cause: 'Annual Clothes & Winter Blanket Drive (2,024+ Target)',
    amount: 5000,
    status: 'Completed',
    createdAt: '2026-12-09 11:20 IST',
  },
  {
    id: 'tx-1002',
    receiptNo: 'DASWS-2026-1002',
    challanNo: 'CHL-DASWS-2026-082',
    gateway: 'Challan & Receipt',
    paymentChannel: 'UPI QR Scan + Receipt Uploaded',
    gatewayRef: 'UTR634491028812',
    donorUserId: 'usr-member-3',
    donorName: 'Dr. Subhashis Roy',
    donorEmail: 'member@aradhana.org',
    donorPhone: '+91-9434055678',
    mode: 'Monetary',
    cause: 'Free Health Camps & Medicines',
    amount: 2500,
    receiptFileName: 'upi-receipt-2500.png',
    status: 'Completed',
    createdAt: '2026-12-10 16:45 IST',
  },
  {
    id: 'tx-1003',
    receiptNo: 'DASWS-2026-1003',
    challanNo: 'CHL-DASWS-2026-089',
    gateway: 'ICICI Bank NEFT',
    paymentChannel: 'NEFT Bank Challan',
    gatewayRef: 'ICICN2634500912',
    donorName: 'Canara Bank CSR Desk',
    donorEmail: 'csr.dgp@canarabank.example.com',
    donorPhone: '+91-9830011220',
    mode: 'Sponsorship',
    cause: 'South Bengal Health, Education & Cultural Fair',
    amount: 25000,
    receiptFileName: 'neft-csr-slip.pdf',
    status: 'Pending Verification',
    createdAt: '2026-12-11 14:10 IST',
  },
  {
    id: 'tx-1004',
    receiptNo: 'DASWS-2026-1004',
    gateway: 'In-Kind',
    paymentChannel: 'Physical Donation',
    gatewayRef: 'INKIND-2026-44',
    donorName: 'Suhana Mukherjee',
    donorEmail: 'editor@aradhana.org',
    donorPhone: '+91-9832011223',
    mode: 'In-Kind',
    cause: 'Education Kits & Student Sponsorship',
    amount: 0,
    inKindDetails: '40 School Notebooks & 25 Geometry Boxes',
    status: 'Completed',
    createdAt: '2026-12-11 18:05 IST',
  },
];

function profileToRow(p: UserProfile) {
  return {
    id: p.id,
    full_name: p.fullName,
    username: p.username,
    email: p.email,
    password: p.password,
    phone: p.phone,
    registration_type: p.registrationType,
    approval_status: p.approvalStatus,
    is_admin: p.rights.admin,
    has_content_rights: p.rights.content,
    is_member: p.rights.member,
    is_donor: p.rights.donor,
    membership_tier: p.membershipTier,
    designation: p.designation,
    member_code: p.memberCode ?? null,
    bio: p.bio,
    joined_at: p.joinedAt,
  };
}

function rowToProfile(r: Record<string, unknown>): UserProfile {
  return {
    id: String(r.id),
    fullName: String(r.full_name ?? ''),
    username: String(r.username ?? ''),
    email: String(r.email ?? ''),
    password: String(r.password ?? ''),
    phone: String(r.phone ?? ''),
    registrationType: r.registration_type === 'donor' ? 'donor' : 'member',
    approvalStatus: (r.approval_status as ApprovalStatus) || 'pending',
    rights: {
      admin: Boolean(r.is_admin),
      content: Boolean(r.has_content_rights),
      member: Boolean(r.is_member),
      donor: Boolean(r.is_donor),
    },
    membershipTier: (r.membership_tier as MembershipTier) || 'None',
    designation: String(r.designation ?? ''),
    memberCode: r.member_code ? String(r.member_code) : undefined,
    bio: String(r.bio ?? ''),
    joinedAt: String(r.joined_at ?? ''),
  };
}

function txToRow(t: TransactionRecord) {
  return {
    id: t.id,
    receipt_no: t.receiptNo,
    challan_no: t.challanNo ?? null,
    gateway: t.gateway,
    payment_channel: t.paymentChannel ?? null,
    gateway_ref: t.gatewayRef,
    donor_user_id: t.donorUserId ?? null,
    donor_name: t.donorName,
    donor_email: t.donorEmail,
    donor_phone: t.donorPhone,
    mode: t.mode,
    cause: t.cause,
    amount: t.amount,
    in_kind_details: t.inKindDetails ?? null,
    tribute_name: t.tributeName ?? null,
    receipt_file_name: t.receiptFileName ?? null,
    receipt_url: t.receiptUrl ?? null,
    status: t.status,
  };
}

function rowToTx(r: Record<string, unknown>): TransactionRecord {
  const rawDate = r.created_at ? new Date(String(r.created_at)) : new Date();
  return {
    id: String(r.id),
    receiptNo: String(r.receipt_no ?? ''),
    challanNo: r.challan_no ? String(r.challan_no) : undefined,
    gateway: (r.gateway as PaymentGateway) || 'Challan & Receipt',
    paymentChannel: r.payment_channel ? String(r.payment_channel) : undefined,
    gatewayRef: String(r.gateway_ref ?? ''),
    donorUserId: r.donor_user_id ? String(r.donor_user_id) : undefined,
    donorName: String(r.donor_name ?? ''),
    donorEmail: String(r.donor_email ?? ''),
    donorPhone: String(r.donor_phone ?? ''),
    mode: (r.mode as TransactionRecord['mode']) || 'Monetary',
    cause: String(r.cause ?? ''),
    amount: Number(r.amount) || 0,
    inKindDetails: r.in_kind_details ? String(r.in_kind_details) : undefined,
    tributeName: r.tribute_name ? String(r.tribute_name) : undefined,
    receiptFileName: r.receipt_file_name ? String(r.receipt_file_name) : undefined,
    receiptUrl: r.receipt_url ? String(r.receipt_url) : undefined,
    status: (r.status as TransactionStatus) || 'Pending Verification',
    createdAt: `${rawDate.toLocaleDateString('en-IN')} ${rawDate.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    })} IST`,
  };
}

const PortalContext = createContext<PortalContextValue | null>(null);

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profiles, setProfiles] = useState<UserProfile[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILES_KEY);
      return raw ? JSON.parse(raw) : SEED_PROFILES;
    } catch {
      return SEED_PROFILES;
    }
  });

  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_SESSION_KEY);
    } catch {
      return null;
    }
  });

  const [siteContent, setSiteContent] = useState<SiteContentState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CONTENT_KEY);
      return raw ? { ...DEFAULT_SITE_CONTENT, ...JSON.parse(raw) } : DEFAULT_SITE_CONTENT;
    } catch {
      return DEFAULT_SITE_CONTENT;
    }
  });

  const [transactions, setTransactions] = useState<TransactionRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_TX_KEY);
      return raw ? JSON.parse(raw) : SEED_TRANSACTIONS;
    } catch {
      return SEED_TRANSACTIONS;
    }
  });

  const [supabaseStatus, setSupabaseStatus] = useState<SupabaseSyncStatus>(
    isSupabaseConfigured ? 'setup-needed' : 'local-only'
  );
  const [supabaseMessage, setSupabaseMessage] = useState<string>(
    isSupabaseConfigured ? 'Connecting to Supabase...' : 'Using local browser storage.'
  );

  // Initial Supabase Hydration & First-Time Auto-Seed
  useEffect(() => {
    const sb = supabase;
    if (!sb) return;
    let cancelled = false;

    const hydrateFromSupabase = async () => {
      const { data: profRows, error: profErr } = await sb.from('profiles').select('*');

      if (profErr) {
        if (!cancelled) {
          setSupabaseStatus('setup-needed');
          setSupabaseMessage(
            `Supabase permission/schema needed: run updated supabase/schema.sql in SQL Editor (${profErr.message}).`
          );
        }
        return;
      }

      let seededFresh = false;
      if (profRows && profRows.length === 0) {
        seededFresh = true;
        await sb.from('profiles').insert(SEED_PROFILES.map(profileToRow));
        if (!cancelled) setProfiles(SEED_PROFILES);
      } else if (profRows && profRows.length > 0 && !cancelled) {
        setProfiles(profRows.map(rowToProfile));
      }

      const { data: contentRow, error: contentErr } = await sb
        .from('site_content')
        .select('payload')
        .eq('id', 'default')
        .maybeSingle();

      if (!contentErr) {
        if (!contentRow) {
          await sb
            .from('site_content')
            .upsert({ id: 'default', payload: DEFAULT_SITE_CONTENT });
        } else if (contentRow.payload && !cancelled) {
          setSiteContent({ ...DEFAULT_SITE_CONTENT, ...contentRow.payload });
        }
      }

      const { data: txRows, error: txErr } = await sb
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false });

      if (!txErr && txRows) {
        if (txRows.length === 0 && seededFresh) {
          await sb.from('transactions').insert(SEED_TRANSACTIONS.map(txToRow));
          if (!cancelled) setTransactions(SEED_TRANSACTIONS);
        } else if (txRows.length > 0 && !cancelled) {
          setTransactions(txRows.map(rowToTx));
        }
      }

      if (!cancelled) {
        setSupabaseStatus('connected');
        setSupabaseMessage('Synced live with Supabase Cloud Database & Storage.');
      }
    };

    hydrateFromSupabase().catch((err) => {
      if (!cancelled) {
        setSupabaseStatus('setup-needed');
        setSupabaseMessage(String(err));
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
    } catch {
      // ignore
    }
  }, [profiles]);

  useEffect(() => {
    try {
      if (currentUserId) {
        localStorage.setItem(STORAGE_SESSION_KEY, currentUserId);
      } else {
        localStorage.removeItem(STORAGE_SESSION_KEY);
      }
    } catch {
      // ignore
    }
  }, [currentUserId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONTENT_KEY, JSON.stringify(siteContent));
    } catch {
      // ignore
    }
  }, [siteContent]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TX_KEY, JSON.stringify(transactions));
    } catch {
      // ignore
    }
  }, [transactions]);

  const currentUser = profiles.find((p) => p.id === currentUserId) ?? null;

  const login = (identifier: string, password: string) => {
    const normalized = identifier.trim().toLowerCase();
    const found = profiles.find(
      (p) =>
        (p.email.trim().toLowerCase() === normalized ||
          p.username.trim().toLowerCase() === normalized) &&
        p.password === password
    );
    if (!found) {
      return {
        ok: false,
        message: 'Invalid username/email or password. Try one of the demo accounts below.',
      };
    }
    setCurrentUserId(found.id);
    return { ok: true, message: `Welcome back, ${found.fullName}!` };
  };

  const logout = () => {
    setCurrentUserId(null);
  };

  const registerProfile: PortalContextValue['registerProfile'] = (input) => {
    const emailNorm = input.email.trim().toLowerCase();
    const userNorm = input.username.trim().toLowerCase();

    if (profiles.some((p) => p.email.trim().toLowerCase() === emailNorm)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    if (profiles.some((p) => p.username.trim().toLowerCase() === userNorm)) {
      return { ok: false, message: 'This username is already taken. Please pick another.' };
    }

    const isMemberRequest = input.registrationType === 'member';
    const newProfile: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName: input.fullName.trim(),
      username: input.username.trim(),
      email: input.email.trim(),
      password: input.password,
      phone: input.phone.trim(),
      registrationType: input.registrationType,
      approvalStatus: isMemberRequest ? 'pending' : 'approved',
      rights: {
        admin: false,
        content: false,
        member: false,
        donor: true,
      },
      membershipTier: isMemberRequest ? input.membershipTier ?? 'Associate Member' : 'None',
      designation: isMemberRequest ? 'Pending Member Approval' : 'Registered Donor',
      bio:
        input.bio?.trim() ||
        (isMemberRequest
          ? 'Applied for Society Membership.'
          : 'Supporting community initiatives as a donor.'),
      joinedAt: new Date().toISOString().slice(0, 10),
    };

    setProfiles((prev) => [newProfile, ...prev]);
    setCurrentUserId(newProfile.id);

    if (supabase) {
      supabase.from('profiles').insert(profileToRow(newProfile)).then();
    }

    return {
      ok: true,
      profile: newProfile,
      message: isMemberRequest
        ? 'Member registration submitted! Pending Admin approval (active as Donor until approved).'
        : 'Donor account created! You now have immediate access to your Donor portal.',
    };
  };

  const updateProfileRights: PortalContextValue['updateProfileRights'] = (id, patch) => {
    setProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextApproval = patch.approvalStatus ?? p.approvalStatus;
        const nextRights = patch.rights ? { ...p.rights, ...patch.rights } : { ...p.rights };

        const nextMemberCode =
          nextRights.member && !p.memberCode
            ? `DASWS-MEM-${String(Math.floor(100 + Math.random() * 899))}`
            : p.memberCode;

        const updated: UserProfile = {
          ...p,
          ...patch,
          approvalStatus: nextApproval,
          rights: nextRights,
          memberCode: nextMemberCode,
        };

        if (supabase) {
          supabase.from('profiles').upsert(profileToRow(updated)).then();
        }
        return updated;
      })
    );
  };

  const updateCredentials: PortalContextValue['updateCredentials'] = (targetUserId, input) => {
    if (!currentUser) {
      return { ok: false, message: 'You must be logged in to update credentials.' };
    }
    const isSelf = currentUser.id === targetUserId;
    const isAdmin = currentUser.rights.admin;

    if (!isSelf && !isAdmin) {
      return { ok: false, message: 'Only Admins can edit other users’ account credentials.' };
    }

    if (input.fullName !== undefined && !isAdmin) {
      return { ok: false, message: 'Only Admins can change account holder names.' };
    }

    if (input.email !== undefined) {
      if (!isAdmin) {
        return { ok: false, message: 'Only Admins can change profile email addresses.' };
      }
      const nextEmail = input.email.trim().toLowerCase();
      if (!nextEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
        return { ok: false, message: 'Please enter a valid email address.' };
      }
      const emailConflict = profiles.some(
        (p) => p.id !== targetUserId && p.email.trim().toLowerCase() === nextEmail
      );
      if (emailConflict) {
        return { ok: false, message: 'Email address is already in use by another profile.' };
      }
    }

    if (input.username !== undefined) {
      const nextUsername = input.username.trim();
      if (nextUsername.length < 3) {
        return { ok: false, message: 'Username must be at least 3 characters.' };
      }
      const conflict = profiles.some(
        (p) => p.id !== targetUserId && p.username.trim().toLowerCase() === nextUsername.toLowerCase()
      );
      if (conflict) {
        return { ok: false, message: 'Username already in use by another profile.' };
      }
    }

    if (input.newPassword !== undefined && input.newPassword.length < 4) {
      return { ok: false, message: 'Password must be at least 4 characters.' };
    }

    setProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== targetUserId) return p;
        const updated: UserProfile = {
          ...p,
          fullName: input.fullName !== undefined ? input.fullName.trim() : p.fullName,
          email: input.email !== undefined ? input.email.trim() : p.email,
          username: input.username !== undefined ? input.username.trim() : p.username,
          password: input.newPassword !== undefined ? input.newPassword : p.password,
        };
        if (supabase) {
          supabase.from('profiles').upsert(profileToRow(updated)).then();
        }
        return updated;
      })
    );

    return { ok: true, message: 'Account details & credentials updated successfully.' };
  };

  const updateOwnBio = (bio: string) => {
    if (!currentUserId) return;
    setProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== currentUserId) return p;
        const updated = { ...p, bio };
        if (supabase) {
          supabase.from('profiles').update({ bio }).eq('id', currentUserId).then();
        }
        return updated;
      })
    );
  };

  const deleteProfile = (targetUserId: string) => {
    if (!currentUser?.rights.admin) {
      return { ok: false, message: 'Only Admins can delete user profiles.' };
    }
    if (targetUserId === currentUser.id) {
      return { ok: false, message: 'You cannot delete your own active Admin account.' };
    }
    const target = profiles.find((p) => p.id === targetUserId);
    if (!target) {
      return { ok: false, message: 'Profile not found.' };
    }

    setProfiles((prev) => prev.filter((p) => p.id !== targetUserId));
    if (supabase) {
      supabase.from('profiles').delete().eq('id', targetUserId).then();
    }
    return {
      ok: true,
      message: `Deleted profile "${target.fullName}" (@${target.username}).`,
    };
  };

  const updateSiteContent = (patch: Partial<SiteContentState>) => {
    setSiteContent((prev) => {
      const next = { ...prev, ...patch };
      if (supabase) {
        supabase
          .from('site_content')
          .upsert({ id: 'default', payload: next, updated_at: new Date().toISOString() })
          .then();
      }
      return next;
    });
  };

  const resetSiteContent = () => {
    setSiteContent(DEFAULT_SITE_CONTENT);
    if (supabase) {
      supabase
        .from('site_content')
        .upsert({
          id: 'default',
          payload: DEFAULT_SITE_CONTENT,
          updated_at: new Date().toISOString(),
        })
        .then();
    }
  };

  const addTransaction: PortalContextValue['addTransaction'] = (tx) => {
    const seq = 1005 + transactions.length;
    const now = new Date();
    const record: TransactionRecord = {
      ...tx,
      id: `tx-${Date.now()}`,
      receiptNo: `DASWS-${now.getFullYear()}-${seq}`,
      createdAt: `${now.toLocaleDateString('en-IN')} ${now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      })} IST`,
    };
    setTransactions((prev) => [record, ...prev]);

    const sb = supabase;
    if (sb) {
      (async () => {
        let publicReceiptUrl = record.receiptUrl;
        if (record.receiptDataUrl && record.receiptFileName) {
          const uploaded = await uploadDataUrlToSupabase(
            'receipts',
            record.receiptFileName,
            record.receiptDataUrl
          );
          if (uploaded) {
            publicReceiptUrl = uploaded;
            setTransactions((prev) =>
              prev.map((item) =>
                item.id === record.id ? { ...item, receiptUrl: uploaded } : item
              )
            );
          }
        }
        await sb
          .from('transactions')
          .insert(txToRow({ ...record, receiptUrl: publicReceiptUrl }));
      })();
    }

    return record;
  };

  const updateTransactionStatus = (id: string, status: TransactionStatus) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    if (supabase) {
      supabase.from('transactions').update({ status }).eq('id', id).then();
    }
    fetch(`/api/transactions/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }).catch(() => {
      // ignore when local Express server is not running
    });
  };

  return (
    <PortalContext.Provider
      value={{
        profiles,
        currentUser,
        siteContent,
        transactions,
        supabaseStatus,
        supabaseMessage,
        login,
        logout,
        registerProfile,
        updateProfileRights,
        updateCredentials,
        deleteProfile,
        updateOwnBio,
        updateSiteContent,
        resetSiteContent,
        addTransaction,
        updateTransactionStatus,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export const usePortal = () => {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
};
