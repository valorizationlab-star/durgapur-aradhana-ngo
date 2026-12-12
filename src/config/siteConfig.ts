import { PageId } from '../data/ngoData';

export interface LegalDocumentConfig {
  id: string;
  title: string;
  referenceNo: string;
  status: 'Verified' | 'Revalidation Stage' | 'Pending Upload';
  /** Put the file in public/docs/ and enter '/docs/your-file.pdf', or leave '' until uploaded */
  filePath: string;
  notes: string;
}

export interface SiteSeoConfig {
  siteName: string;
  defaultTitle: string;
  description: string;
  keywords: string[];
  author: string;
  themeColor: string;
  locale: string;
  ogType: string;
  ogImage: string;
  canonicalUrl: string;
  pageTitles: Record<PageId, string>;
}

export interface SiteFaviconConfig {
  icon: string;
  shortcutIcon: string;
  appleTouchIcon: string;
  type: string;
}

export interface SiteConfig {
  seo: SiteSeoConfig;
  favicon: SiteFaviconConfig;
  organization: {
    name: string;
    shortName: string;
    email: string;
    phone: string;
    address: string;
    mapsUrl: string;
    facebookDisplay: string;
    facebookUrl: string;
    /** Put custom logo in public/images/ (e.g. '/images/logo.png') or leave '' for default SVG */
    customLogoPath: string;
  };
  legal: {
    regAct: string;
    regNumber: string;
    regDate: string;
    pan: string;
    darpan: string;
    cert12A80G: string;
    /** Enter paths to scanned certificates placed inside public/docs/ */
    documents: LegalDocumentConfig[];
  };
  leadership: {
    /** Replace 'To Be Updated' / '[Name]' manually below */
    executiveCommittee: { role: string; name: string }[];
    advisoryBoard: { name: string; affiliation: string }[];
  };
  bankAndUpi: {
    accountName: string;
    bankName: string;
    branch: string;
    accountNumber: string;
    ifsc: string;
    upiId: string;
    upiMerchantName: string;
    /** Optional: put custom QR image in public/images/ (e.g. '/images/icici-qr.jpg') or leave '' */
    customQrPath: string;
  };
}

/**
 * ============================================================================
 * MASTER MANUAL CONFIGURATION FILE — Durgapur Aradhana Social Welfare Society
 * ============================================================================
 * Edit any field below manually (SEO keywords, favicon, contact details,
 * Executive Committee / Advisory Board names, Bank/UPI QR, and scanned legal
 * document paths placed inside `public/docs/`).
 *
 * NOTE: Secret API keys (Paytm Merchant Key, Supabase keys) must NEVER be put
 * in this frontend config file — enter those in `.env` (see `.env.example`).
 */
export const SITE_CONFIG: SiteConfig = {
  // 1. SEO & METADATA
  seo: {
    siteName: 'Durgapur Aradhana Social Welfare Society',
    defaultTitle:
      'Durgapur Aradhana Social Welfare Society — Empowering Communities Since 2013',
    description:
      'Registered non-profit NGO in Durgapur, West Bengal (Reg. No: SO212546, NGO DARPAN: AAR212S022) empowering underprivileged communities through free health camps, education support, sports (Sob Peyechir Asor), cultural heritage, and welfare drives.',
    keywords: [
      'Durgapur Aradhana Social Welfare Society',
      'NGO in Durgapur',
      'Social Welfare Society West Bengal',
      'Free Medical Camp Durgapur',
      'Education Support NGO Durgapur',
      'Sob Peyechir Asor',
      'South Bengal Health Education and Cultural Fair',
      'Tilak Maidan Durgapur NGO Fair',
      'Dharmamangal Cultural Program',
      'Clothes Distribution Durgapur',
      'Orphan and Elderly Care NGO',
      'CSR Partner Durgapur',
      'NGO DARPAN AAR212S022',
      'Donate to Durgapur NGO',
      'Volunteer Internship Durgapur',
    ],
    author: 'Durgapur Aradhana Social Welfare Society',
    themeColor: '#0F2942',
    locale: 'en_IN',
    ogType: 'website',
    ogImage: '/images/hero-community.jpg',
    canonicalUrl: 'https://durgapuraradhana.org',
    pageTitles: {
      home: 'Durgapur Aradhana Social Welfare Society — Empowering Communities Since 2013',
      about: 'About Us | Durgapur Aradhana Social Welfare Society',
      members: 'Society Members Directory | Durgapur Aradhana Social Welfare Society',
      initiatives: 'Our Initiatives — Health, Education, Culture & Sports | Durgapur Aradhana',
      events: 'Events, Gallery & Testimonials | Durgapur Aradhana Social Welfare Society',
      'get-involved': 'Get Involved — Volunteer, Internships & Membership | Durgapur Aradhana',
      donate: 'Donate & CSR Partnerships | Durgapur Aradhana Social Welfare Society',
      partners: 'Sponsors, Partners & Documentation | Durgapur Aradhana',
      media: 'Media & Publications | Durgapur Aradhana Social Welfare Society',
      contact: 'Contact Us | Durgapur Aradhana Social Welfare Society',
      portal: 'CMS & Member Portal | Durgapur Aradhana Social Welfare Society',
    },
  },

  // 2. FAVICON
  favicon: {
    icon: '/favicon.svg',
    shortcutIcon: '/favicon.svg',
    appleTouchIcon: '/favicon.svg',
    type: 'image/svg+xml',
  },

  // 3. ORGANIZATION CONTACT, ADDRESS & LOGO
  organization: {
    name: 'Durgapur Aradhana Social Welfare Society',
    shortName: 'Aradhana Welfare Society',
    email: 'aradhanawelfaresociety@gmai.com',
    phone: '+91-8167334098',
    address: '18 Roomed Hostel, Room No-18E, Raja Rammohan Roy Avenue, A-Zone, Durgapur-713204',
    mapsUrl: 'https://maps.app.goo.gl/sYkVCegio6seus4L8',
    facebookDisplay: 'www.facebook.com/Durgapur Aradhana Welfare Society',
    facebookUrl: 'https://www.facebook.com/search/top?q=Durgapur%20Aradhana%20Welfare%20Society',
    customLogoPath: '',
  },

  // 4. REQUIRED LEGAL DOCUMENTS & CERTIFICATES (Drop files in `public/docs/` & set filePath)
  legal: {
    regAct: 'West Bengal Societies Registration Act, 1961',
    regNumber: 'SO212546',
    regDate: '10.12.2013',
    pan: 'AABAD9683L',
    darpan: 'AAR212S022',
    cert12A80G: 'Revalidation Stage',
    documents: [
      {
        id: 'doc-reg-cert',
        title: 'Society Registration Certificate (WB Act 1961)',
        referenceNo: 'SO212546 (10.12.2013)',
        status: 'Verified',
        filePath: '', // e.g. '/docs/society-registration-certificate.pdf'
        notes: 'Official West Bengal Societies Registration Certificate.',
      },
      {
        id: 'doc-pan-card',
        title: 'Society PAN Card',
        referenceNo: 'AABAD9683L',
        status: 'Verified',
        filePath: '', // e.g. '/docs/pan-card.pdf'
        notes: 'Required for ICICI Bank, Paytm KYC, and CSR compliance.',
      },
      {
        id: 'doc-darpan',
        title: 'NITI Aayog NGO DARPAN Certificate',
        referenceNo: 'AAR212S022',
        status: 'Verified',
        filePath: '', // e.g. '/docs/ngo-darpan-certificate.pdf'
        notes: 'Unique ID registered on NGO DARPAN portal.',
      },
      {
        id: 'doc-12a-80g',
        title: '12A & 80G Tax Exemption Certificates',
        referenceNo: 'Revalidation Stage',
        status: 'Revalidation Stage',
        filePath: '', // e.g. '/docs/12a-80g-certificate.pdf'
        notes: 'Upload renewed 12A/80G approval order once revalidation completes.',
      },
      {
        id: 'doc-bank-proof',
        title: 'ICICI Bank Cancelled Cheque / Passbook & UPI Standee',
        referenceNo: 'A/C 018801008469 • IFSC ICIC0000188',
        status: 'Pending Upload',
        filePath: '', // e.g. '/docs/icici-bank-proof.pdf'
        notes: 'Required when applying for Paytm Business / Razorpay live gateway KYC.',
      },
      {
        id: 'doc-membership-form',
        title: 'Printable Society Membership Form (PDF)',
        referenceNo: 'Associate / Life / Institutional',
        status: 'Pending Upload',
        filePath: '', // e.g. '/docs/membership-registration-form.pdf'
        notes: 'Downloadable offline membership form for applicants.',
      },
    ],
  },

  // 5. EXECUTIVE COMMITTEE & ADVISORY BOARD NAMES (Edit manually below)
  leadership: {
    executiveCommittee: [
      { role: 'President', name: 'To Be Updated' },
      { role: 'Vice President', name: 'To Be Updated' },
      { role: 'Honorary Secretary', name: 'To Be Updated' },
      { role: 'Treasurer', name: 'To Be Updated' },
      { role: 'Joint Secretary', name: 'To Be Updated' },
    ],
    advisoryBoard: [
      { name: 'Prof. [Name]', affiliation: 'NIT Durgapur' },
      { name: 'Dr. [Name]', affiliation: 'DSP Main Hospital' },
      { name: 'Mr./Ms. [Name]', affiliation: 'Educationist and Social Reformer' },
      { name: 'Dr. [Name]', affiliation: 'Local NGO Representative' },
    ],
  },

  // 6. BANK DETAILS & UPI QR
  bankAndUpi: {
    accountName: 'Durgapur Aradhana Social Welfare Society',
    bankName: 'ICICI Bank',
    branch: 'Durgapur',
    accountNumber: '018801008469',
    ifsc: 'ICIC0000188',
    upiId: 'MSDURGAPURARADHASOCIALWELFARESOCIETY.eazypay@icici',
    upiMerchantName: 'M/S.DURGAPUR ARADHANA SOCIAL WELFARE SOCIETY',
    customQrPath: '',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, type?: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
  if (type) el.setAttribute('type', type);
}

/**
 * Syncs document title, SEO meta tags, Open Graph metadata, and favicon links from SITE_CONFIG.
 */
export function applySeoAndFavicon(activePage: PageId = 'home', customLogoUrl?: string) {
  if (typeof document === 'undefined') return;

  const { seo, favicon, organization } = SITE_CONFIG;
  const pageTitle = seo.pageTitles[activePage] || seo.defaultTitle;

  document.title = pageTitle;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'keywords', seo.keywords.join(', '));
  upsertMeta('name', 'author', seo.author);
  upsertMeta('name', 'theme-color', seo.themeColor);

  upsertMeta('property', 'og:site_name', seo.siteName);
  upsertMeta('property', 'og:title', pageTitle);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('property', 'og:locale', seo.locale);

  const effectiveLogo = customLogoUrl || organization.customLogoPath;
  const activeFavicon = effectiveLogo || favicon.icon;
  const activeType = effectiveLogo ? undefined : favicon.type;
  upsertLink('icon', activeFavicon, activeType);
  upsertLink('shortcut icon', effectiveLogo || favicon.shortcutIcon, activeType);
  upsertLink('apple-touch-icon', effectiveLogo || favicon.appleTouchIcon);
}
