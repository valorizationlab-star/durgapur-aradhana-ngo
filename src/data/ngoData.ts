export type PageId =
  | 'home'
  | 'about'
  | 'members'
  | 'initiatives'
  | 'events'
  | 'get-involved'
  | 'donate'
  | 'partners'
  | 'media'
  | 'contact'
  | 'portal';

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'events', label: 'Events' },
  { id: 'get-involved', label: 'Get Involved' },
  { id: 'partners', label: 'Partners' },
  { id: 'media', label: 'Media' },
  { id: 'contact', label: 'Contact' },
];

export const ORG_INFO = {
  name: 'Durgapur Aradhana Social Welfare Society',
  shortName: 'Aradhana Welfare Society',
  tagline: 'Serving Durgapur with Compassion, Culture & Community Care Since 2013',
  regAct: 'West Bengal Societies Registration Act, 1961',
  regNumber: 'SO212546',
  regDate: '10.12.2013',
  address: '18 Roomed Hostel, Room No-18E, Raja Rammohan Roy Avenue, A-Zone, Durgapur-713204',
  pan: 'AABAD9683L',
  darpan: 'AAR212S022',
  cert12A80G: 'Revalidation Stage',
  email: 'aradhanawelfaresociety@gmai.com',
  phone: '+91-8167334098',
  phoneRaw: '8167334098',
  mapsUrl: 'https://maps.app.goo.gl/sYkVCegio6seus4L8',
  facebookDisplay: 'www.facebook.com/Durgapur Aradhana Welfare Society',
  facebookUrl: 'https://www.facebook.com/search/top?q=Durgapur%20Aradhana%20Welfare%20Society',
  bank: {
    accountName: 'Durgapur Aradhana Social Welfare Society',
    bankName: 'ICICI Bank',
    branch: 'Durgapur',
    accountNumber: '018801008469',
    ifsc: 'ICIC0000188',
    upiId: 'MSDURGAPURARADHASOCIALWELFARESOCIETY.eazypay@icici',
    upiMerchantName: 'M/S.DURGAPUR ARADHANA SOCIAL WELFARE SOCIETY',
  },
};

export const HOME_CONTENT = {
  welcome:
    'Durgapur Aradhana Social Welfare Society is a non-profit, community-driven organization dedicated to empowering underprivileged sections of society through meaningful interventions in health, education, cultural enrichment, and social welfare. Based in Durgapur, the society brings together committed individuals who work selflessly to uplift those in need by organizing health camps, distributing essential resources, promoting education, sports, and preserving cultural heritage.',
  mission:
    'To serve underprivileged communities by improving access to healthcare, promoting educational opportunities, encouraging participation in sports, and nurturing cultural values for holistic development.',
  vision:
    'To create an inclusive and compassionate society where every individual, regardless of background, has access to basic healthcare, quality education, sports opportunities and fostering cultural values — empowering them to live with dignity, purpose, and self-reliance.',
};

export const FOCUS_AREAS = [
  {
    id: 'health',
    title: 'Health & Wellness',
    badge: 'Medical Outreach',
    accent: 'sky',
    points: [
      'Organizing free medical camps to provide basic healthcare to underprivileged communities.',
      'Conducting health awareness drives focusing on hygiene, nutrition, women’s health, and chronic disease prevention.',
      'Collaborating with local hospitals, clinics, and pharmaceutical partners for medicine distribution and health check-ups.',
      'Promoting mental health awareness through counseling and educational outreach.',
    ],
  },
  {
    id: 'education',
    title: 'Education Support',
    badge: 'Youth Empowerment',
    accent: 'saffron',
    points: [
      'Distributing school supplies, books, and learning materials to children from economically weaker sections.',
      'Running motivational and career-guidance programs to encourage school attendance and reduce dropout rates.',
      'Providing scholarship and coaching support where possible for meritorious but under-resourced students.',
      'Encouraging digital literacy through workshops and collaborations.',
    ],
  },
  {
    id: 'culture',
    title: 'Cultural Promotion',
    badge: 'Heritage & Arts',
    accent: 'amber',
    points: [
      'Preserving and promoting cultural heritage through drama, dance, music, and poetry events.',
      'Organizing landmark performances to instill pride in local traditions.',
      'Providing platforms for local talents to express creativity and engage in community-building.',
      'Celebrating national and regional festivals inclusively to promote unity in diversity.',
    ],
  },
  {
    id: 'welfare',
    title: 'Welfare Activities',
    badge: 'Direct Relief',
    accent: 'emerald',
    points: [
      'Annual distribution of clothes, blankets, and essential items to orphans, elderly, slum dwellers, and low-income families.',
      'Hosting community meals, seasonal donation drives, and relief efforts during natural calamities or pandemics.',
      'Promoting environmental sustainability through tree plantation, cleanliness drives, and eco-awareness campaigns.',
    ],
  },
  {
    id: 'sports',
    title: 'Sports & Physical Development',
    badge: 'Sob Peyechir Asor',
    accent: 'indigo',
    points: [
      'Organizing local sports competitions and physical training activities to promote health and teamwork among youth.',
      'Supporting underprivileged children with sports kits, training equipment, and opportunities to participate in district-level events.',
      'Promoting sportsmanship and leadership as tools for social change and personal growth.',
      'Collaborating with schools and clubs to integrate physical education into community development.',
      'Development of child mental and physical health through “Sob Peyechir Asor”.',
    ],
  },
];

export const INITIATIVES_DETAIL = [
  {
    id: 'health-services',
    category: 'Healthcare',
    title: 'Health Services',
    image: '/images/health-camp.jpg',
    summary:
      'Ensuring access to basic healthcare is a cornerstone of our mission across underserved neighborhoods and rural belts of Durgapur.',
    highlights: [
      {
        heading: 'Free Health Camps',
        body: 'Regular medical camps are organized in slum areas, villages, and underserved urban neighborhoods providing free health check-ups, doctor consultations, and primary treatment.',
      },
      {
        heading: 'Health Awareness Drives',
        body: 'Programs focusing on sanitation, nutrition, communicable disease prevention (TB, malaria, COVID-19), maternal and child health, and mental well-being.',
      },
      {
        heading: 'Free Medicine Distribution',
        body: 'In partnership with hospitals and donors, we distribute essential medicines during health camps and emergency cases.',
      },
      {
        heading: 'Hospital Collaborations',
        body: 'Collaborations with local hospitals, including DSP Main Hospital and charitable clinics, ensure referrals, advanced care access, and low-cost treatment for critical cases.',
      },
    ],
  },
  {
    id: 'education-support',
    category: 'Education',
    title: 'Education Support',
    image: '/images/education-drive.jpg',
    summary:
      'Education is the key to empowerment. We provide sustained academic, material, and motivational support to children from economically weaker sections.',
    highlights: [
      {
        heading: 'Student Sponsorship',
        body: 'Financial assistance is given to deserving students to cover tuition, uniforms, and exam fees, thereby reducing dropouts.',
      },
      {
        heading: 'Educational Kits Distribution',
        body: 'We supply notebooks, school bags, stationery, geometry boxes, and other learning essentials at the beginning of every academic session.',
      },
      {
        heading: 'Motivational Workshops',
        body: 'Organized for schoolchildren and youth to inspire career awareness, promote confidence, and develop communication and leadership skills.',
      },
    ],
  },
  {
    id: 'cultural-programs',
    category: 'Culture',
    title: 'Cultural Programs',
    image: '/images/cultural-welfare.jpg',
    summary:
      'Cultural engagement preserves regional heritage, builds social harmony, and instills confidence in local youth.',
    highlights: [
      {
        heading: 'Traditional Performances',
        body: 'Stage dramas like Dharmamangal, rooted in regional folklore, are performed annually to highlight moral values and cultural pride.',
      },
      {
        heading: 'Street Plays & Social Awareness Skits',
        body: 'Short public performances educating citizens on organ donation, dowry eradication, child labor prevention, and environmental conservation.',
      },
      {
        heading: 'Talent Showcases',
        body: 'Music, dance, art, and drama competitions encouraging local children and youth to explore their creative potential.',
      },
    ],
  },
  {
    id: 'clothes-distribution',
    category: 'Relief & Dignity',
    title: 'Clothes Distribution',
    image: '/images/hero-community.jpg',
    summary:
      'Our signature annual clothes distribution drive brings warmth, comfort, and dignity to vulnerable families across Durgapur.',
    highlights: [
      {
        heading: 'Annual Donation Target (2,024+ Garments)',
        body: 'Targeted annual distribution of 2,024 pieces of clothing to orphans, slum residents, daily wage earners, and elderly individuals.',
      },
      {
        heading: 'Volunteer-Driven Campaign',
        body: 'Dedicated volunteers collect, sort, and distribute clothes and warm winter wear, especially during winter and festive seasons.',
      },
      {
        heading: 'Community Reach',
        body: 'Beneficiaries are carefully identified through field surveys and local contacts so aid reaches the most deserving households.',
      },
    ],
  },
  {
    id: 'orphan-elderly',
    category: 'Care & Inclusion',
    title: 'Support for Orphans & the Underprivileged',
    image: '/images/hero-community.jpg',
    summary:
      'Targeted welfare visits ensuring orphaned children and isolated senior citizens experience care, nutrition, and festive joy.',
    highlights: [
      {
        heading: 'Child Support',
        body: 'Regular orphanage visits providing books, food packets, clothes, toys, and joyful recreational activities.',
      },
      {
        heading: 'Elderly Care',
        body: 'Senior citizens in slum areas or living alone receive blankets, dry ration kits, and essential healthcare support.',
      },
      {
        heading: 'Festive Celebrations',
        body: 'Inclusive celebrations during Durga Puja, Diwali, and Eid to bring warmth and belonging to disadvantaged families.',
      },
    ],
  },
  {
    id: 'sports-development',
    category: 'Youth & Sports',
    title: 'Encouraging Sports & Physical Development',
    image: '/images/education-drive.jpg',
    summary:
      'Sports build discipline, teamwork, and confidence. Through Sob Peyechir Asor and local tournaments, we nurture young talent.',
    highlights: [
      {
        heading: 'Local Tournaments',
        body: 'Organizing kabaddi, cricket, and football matches in community fields and school playgrounds to foster healthy competition.',
      },
      {
        heading: 'Equipment Distribution',
        body: 'Footballs, cricket bats, carrom boards, and skipping ropes distributed across low-income neighborhoods.',
      },
      {
        heading: 'Youth Engagement & Sob Peyechir Asor',
        body: 'Interactive sessions with coaches and mentors alongside holistic mental and physical development for children.',
      },
    ],
  },
];

export const ABOUT_CONTENT = {
  history: [
    'Durgapur Aradhana Social Welfare Society was established with a vision to uplift marginalized and underprivileged communities in and around Durgapur. Founded on 10th December, 2013, the Society began as a grassroots initiative by a group of dedicated social workers, educators, and cultural enthusiasts driven by compassion, empathy, and the desire to make a tangible difference.',
    'What started as a small-scale effort in community outreach quickly grew into a formally organized and registered welfare society, owing to the consistent efforts of its founders and growing public support. Over the years, it has expanded its reach across health, education, cultural heritage, and welfare activities, impacting thousands of lives annually.',
  ],
  objectives: [
    'To provide healthcare access through free medical camps, awareness programs, and partnerships with healthcare providers.',
    'To support educational advancement for children from economically weaker sections by providing materials, guidance, and scholarships.',
    'To preserve and promote India’s rich cultural traditions through programs and local festivals.',
    'To assist disadvantaged individuals and families through the distribution of essential goods, clothing, and relief aid.',
    'To encourage holistic development through sports, environmental campaigns, and youth engagement initiatives.',
  ],
  values: [
    { name: 'Compassion', desc: 'Acting with empathy and kindness toward all individuals regardless of background.' },
    { name: 'Inclusivity', desc: 'Creating programs that serve all sections of society without discrimination.' },
    { name: 'Integrity', desc: 'Upholding transparency, accountability, and ethical practices in every initiative.' },
    { name: 'Empowerment', desc: 'Enabling individuals to become self-reliant through knowledge, health, and skill-building.' },
    { name: 'Cultural Pride', desc: 'Respecting and promoting our cultural roots while encouraging creative expression.' },
  ],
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
  volunteersNote:
    'Our society is powered by dedicated volunteers including students, professionals, doctors, teachers, and retired individuals who actively support field activities, logistics, and outreach programs.',
};

export interface MediaAttachment {
  id: string;
  kind: 'image' | 'video';
  url: string;
  caption?: string;
}

export interface UpcomingEventItem {
  id: string;
  title: string;
  dates: string;
  venue: string;
  tag: string;
  description: string;
  guidelines: string[];
  showInRotatory?: boolean;
  media?: MediaAttachment[];
}

export interface MediaPublicationItem {
  id: string;
  type: string;
  date: string;
  title: string;
  summary: string;
  readTime: string;
  highlights: string[];
  media?: MediaAttachment[];
}

export const UPCOMING_EVENTS: UpcomingEventItem[] = [
  {
    id: 'south-bengal-fair',
    title: 'South Bengal Health, Education and Cultural Fair',
    dates: '20 – 22 December (Annual Edition)',
    venue: 'Tilak Maidan, Durgapur',
    tag: 'Flagship Event',
    showInRotatory: true,
    description:
      'Three-day community confluence featuring free multi-specialty health checkup camps, student career & scholarship desks, heritage Dharmamangal performances, awareness stalls, and CSR partner showcases.',
    guidelines: [
      'Open entry for all citizens, students, and families from 10:00 AM to 8:30 PM.',
      'Carry previous medical prescriptions for specialist consultations at the health desk.',
      'School students participating in art, debate, or music contests must register 48 hours in advance.',
      'CSR & community stall inquiries welcome via official email or phone.',
    ],
    media: [
      {
        id: 'ev-m-1',
        kind: 'image',
        url: '/images/cultural-welfare.jpg',
        caption: 'South Bengal Fair — Cultural & Community Welfare Convergence',
      },
      {
        id: 'ev-m-2',
        kind: 'image',
        url: '/images/health-camp.jpg',
        caption: 'Free Specialist Health Check-Up & Medicine Desk',
      },
    ],
  },
  {
    id: 'winter-blanket-clothes',
    title: 'Annual Winter Blanket & 2,024+ Clothes Distribution Drive',
    dates: 'December – January',
    venue: 'A-Zone, Slum Clusters & Nearby Villages, Durgapur',
    tag: 'Welfare Drive',
    showInRotatory: true,
    description:
      'Volunteer-led field distribution of winter blankets, warm garments, and essential kits for elderly citizens, daily wage earners, and orphanages.',
    guidelines: [
      'Clean, sorted clothing and new winter blankets accepted at our A-Zone office.',
      'Volunteers meet at 8:30 AM at Registered Office for field team dispatch.',
    ],
    media: [
      {
        id: 'ev-m-3',
        kind: 'image',
        url: '/images/hero-community.jpg',
        caption: 'Volunteer Outreach & Clothes Distribution Drive',
      },
    ],
  },
  {
    id: 'sob-peyechir-asor',
    title: '“Sob Peyechir Asor” Youth Sports & Cultural Day',
    dates: 'January (Weekend Outreach)',
    venue: 'Community Playgrounds, Durgapur',
    tag: 'Youth & Sports',
    showInRotatory: true,
    description:
      'Kabaddi, football, cricket matches, drawing sessions, and mental wellness mentoring for children from underserved neighborhoods.',
    guidelines: [
      'Sports kits and refreshments provided free to all registered young participants.',
      'Coaches and physical education volunteers encouraged to join.',
    ],
    media: [
      {
        id: 'ev-m-4',
        kind: 'image',
        url: '/images/education-drive.jpg',
        caption: 'Youth Engagement & Learning Mentoring',
      },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Health',
    title: 'Community Medical & Medicine Camp',
    location: 'Durgapur Neighborhood Outreach',
    image: '/images/health-camp.jpg',
    caption: 'Free blood pressure, diabetes screening, doctor consultations, and free essential medicines.',
  },
  {
    id: 2,
    category: 'Education',
    title: 'Academic Session School Kit Distribution',
    location: 'A-Zone Learning Center',
    image: '/images/education-drive.jpg',
    caption: 'Distributing school bags, notebooks, geometry boxes, and inspiring young learners.',
  },
  {
    id: 3,
    category: 'Culture',
    title: 'Dharmamangal & Folk Heritage Evening',
    location: 'Tilak Maidan Stage',
    image: '/images/cultural-welfare.jpg',
    caption: 'Preserving Bengali folk theatre and uniting communities through cultural pride.',
  },
  {
    id: 4,
    category: 'Welfare',
    title: '2,024 Clothes & Winter Relief Campaign',
    location: 'Durgapur & Surrounding Blocks',
    image: '/images/hero-community.jpg',
    caption: 'Volunteers reaching marginalized households identified through grassroots field surveys.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  org: string;
  type: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Collaborating with Durgapur Aradhana Social Welfare Society has been a fulfilling experience. Their dedication toward community development aligns perfectly with our CSR vision.',
    author: 'CSR Manager',
    org: 'Canara Bank',
    type: 'Partner',
  },
  {
    id: 'test-2',
    quote:
      'We appreciate the professionalism and social commitment shown by the society in executing health camps and awareness programs in remote areas.',
    author: 'Medical Superintendent',
    org: 'DSP Main Hospital',
    type: 'Medical Partner',
  },
  {
    id: 'test-3',
    quote:
      'The cultural initiatives like Dharmamangal not only preserve heritage but inspire community unity. We’re proud to be associated.',
    author: 'Head',
    org: 'Local Cultural Association',
    type: 'Cultural Partner',
  },
  {
    id: 'test-4',
    quote:
      'Receiving school kits and exam fee support helped my daughter continue her secondary education without interruption. We are deeply grateful to the volunteers.',
    author: 'Parent & Community Beneficiary',
    org: 'Durgapur A-Zone',
    type: 'Beneficiary',
  },
];

export const SUPPORTERS_LIST = [
  { name: 'Chairman ADDA', group: 'Civic & Governance' },
  { name: 'DGM SAIL', group: 'Public Sector' },
  { name: 'GM DPL', group: 'Public Sector' },
  { name: 'GM ECL', group: 'Public Sector' },
  { name: 'Minister', group: 'Public Dignitary' },
  { name: 'Mayor', group: 'Civic Leadership' },
  { name: 'SDM', group: 'Administration' },
  { name: 'DM', group: 'District Administration' },
  { name: 'SBI Bank', group: 'Banking Partner' },
  { name: 'Canara Bank', group: 'Banking & CSR' },
  { name: 'IQ City Hospital', group: 'Healthcare Partner' },
  { name: 'Health World', group: 'Healthcare Partner' },
  { name: 'DSP Main Hospital', group: 'Medical Collaborator' },
  { name: 'Durgapur Steel Plant', group: 'Institutional Support' },
  { name: 'NIT Durgapur', group: 'Academic Advisory' },
];

export const MEDIA_PUBLICATIONS: MediaPublicationItem[] = [
  {
    id: 'fair-coverage',
    type: 'Press Coverage',
    date: 'December Edition',
    title: 'South Bengal Health, Education & Cultural Fair Draws Thousands at Tilak Maidan',
    summary:
      'Local dailies spotlighted the multi-day convergence of free specialist health camps, educational workshops, and folk performances led by Durgapur Aradhana Social Welfare Society.',
    readTime: '3 min read',
    highlights: [
      'Over 1,200 residents received free medical consultations and medicines.',
      'Cultural evenings showcased Dharmamangal folklore alongside youth talent competitions.',
      'Civic officials, hospital leadership, and banking partners visited awareness stalls.',
    ],
    media: [
      {
        id: 'pub-m-1',
        kind: 'image',
        url: '/images/cultural-welfare.jpg',
        caption: 'Cultural stage and community gathering highlights',
      },
    ],
  },
  {
    id: 'annual-impact',
    type: 'Annual Report',
    date: 'Dec 2013 – Present',
    title: 'Decade of Grassroots Action: Annual Welfare & Impact Compendium',
    summary:
      'A transparent overview of our registration milestones, field surveys, 2,024+ garment distribution goals, student sponsorships, and rural medical outreach.',
    readTime: '5 min read',
    highlights: [
      'Registered under West Bengal Societies Registration Act, 1961 (Reg. No: SO212546).',
      'Active NGO DARPAN profile (AAR212S022) and ongoing 12A & 80G revalidation.',
      'Partnerships across DSP Main Hospital, IQ City Hospital, Health World, SBI, and Canara Bank.',
    ],
  },
  {
    id: 'sob-peyechir-story',
    type: 'Impact Story',
    date: 'Community Story',
    title: 'How “Sob Peyechir Asor” Is Building Confidence Through Sports & Care',
    summary:
      'From neighborhood kabaddi and football kits to mentorship workshops, young students in underserved pockets of Durgapur are staying engaged in school and athletics.',
    readTime: '4 min read',
    highlights: [
      'Sports equipment distribution across low-income clusters and school playgrounds.',
      'Combined physical fitness, teamwork, and mental health counseling sessions.',
    ],
  },
  {
    id: 'winter-newsletter',
    type: 'Newsletter',
    date: 'Quarterly Dispatch',
    title: 'Volunteer Field Notes: Clothes Drive, Orphanage Visits & Elderly Care',
    summary:
      'Stories from our youth volunteers sorting garments, distributing dry rations to senior citizens living alone, and celebrating Durga Puja, Diwali, and Eid together.',
    readTime: '3 min read',
    highlights: [
      'Door-to-door survey method ensures aid reaches the most vulnerable families.',
      'Festive community meals and school supply kits distributed across 6+ zones.',
    ],
  },
];
