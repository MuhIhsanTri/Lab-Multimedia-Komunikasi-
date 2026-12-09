export interface ProgramEvent {
  id: string;
  type: string;
  status: string;
  title: string;
  subtitle: string;
  lead: string;
  posters: { src: string; alt: string }[];
  info: { label: string; value: string }[];
  featuredIdea?: {
    label: string;
    title: string;
    subtitle: string;
    desc: string;
  };
  modulesTitle: string;
  modules: { num: string; title: string; date?: string }[];
  contacts?: { name: string; phone: string; href: string }[];
  ctaLink?: { label: string; href: string };
  note: string;
  docs: { src: string; alt: string }[];
}

export const programs: ProgramEvent[] = [
  {
    id: 'wavelogic',
    type: 'Training',
    status: 'Past Event',
    title: 'WaveLogic Training',
    subtitle: 'Communication System Design with MATLAB & Simulink',
    lead: 'Elevate your expertise in communication systems. WaveLogic Training offers an immersive two-day dive into signal analysis and system modeling using MATLAB & Simulink for interactive simulations.',
    posters: [
      { src: '/images/posters/Wavelogic Training 1.jpg', alt: 'WaveLogic Training Poster 1' },
      { src: '/images/posters/Wavelogic Training 2.jpg', alt: 'WaveLogic Training Poster 2' },
      { src: '/images/posters/Wavelogic Training 3.jpg', alt: 'WaveLogic Training Poster 3' },
      { src: '/images/posters/Wavelogic Training 4.jpg', alt: 'WaveLogic Training Poster 4' },
    ],
    info: [
      { label: 'Date', value: 'November 29–30, 2025' },
      { label: 'Location', value: 'MCL B304, ITS Surabaya' },
    ],
    modulesTitle: 'Two Modules',
    modules: [
      { num: '01', title: 'MATLAB Basics & Signal Generator Design', date: 'November 29th, 2025' },
      { num: '02', title: 'Modeling Communication Systems with Simulink', date: 'November 30th, 2025' },
    ],
    contacts: [
      { name: 'Ilham (+62 895-3670-68290)', phone: '6289536706829', href: 'https://wa.me/6289536706829' },
      { name: 'Sulthan (+62 895-3963-35624)', phone: '6289539633562', href: 'https://wa.me/6289539633562' },
    ],
    ctaLink: { label: 'Registration Link', href: 'https://its.id/m/WaveLogicTrainingMCL' },
    note: 'This event has concluded. Stay tuned for future training sessions.',
    docs: [
      { src: '/images/posters/wavelogicdokum.jpg', alt: 'WaveLogic Training Documentation 1' },
      { src: '/images/posters/wavelogicdokum2.jpg', alt: 'WaveLogic Training Documentation 2' },
    ],
  },
  {
    id: 'pkm',
    type: 'Research / PKM',
    status: 'Past Event',
    title: 'PKM Recruitment 2026',
    subtitle: 'Program Kreativitas Mahasiswa – Open Recruitment',
    lead: "Got an idea? Turn it into a PKM project. MCL opened recruitment for PKM 2026 — a chance to collaborate, develop research-backed innovations, and grow in a project-based lab environment.",
    posters: [
      { src: '/images/posters/MCL PKM 1.jpg', alt: 'PKM 2026 Poster 1' },
      { src: '/images/posters/MCL PKM 2.jpg', alt: 'PKM 2026 Poster 2' },
    ],
    info: [
      { label: 'Registration Period', value: '29 December 2025 – 5 January 2026' },
      { label: 'Target Participants', value: 'Active Students, Batch 2023–2025' },
    ],
    featuredIdea: {
      label: 'Developed PKM Idea',
      title: 'V-LAB DUMAS',
      subtitle: 'Augmented Reality-Based Virtual Laboratory',
      desc: 'Inovasi Laboratorium Virtual Berbasis Augmented Reality dalam Mengatasi Keterbatasan Ruang Pembelajaran di SD Dumas Surabaya — an AR-powered virtual lab solution addressing the lack of physical lab facilities in elementary schools.',
    },
    modulesTitle: 'Requirements & Info',
    modules: [
      { num: '01', title: 'Active students from any department (Batch 2023–2025)' },
      { num: '02', title: 'Prepare your CV and PKM concept' },
      { num: '03', title: 'Learn, create, and compete together with MCL' },
    ],
    ctaLink: { label: 'Registration Form', href: 'https://forms.gle/B8nH21UwTh5Cdjeq6' },
    note: 'Recruitment period has closed. New opportunities will be announced soon.',
    docs: [
      { src: '/images/posters/mclpkm.jpg', alt: 'PKM Documentation 1' },
      { src: '/images/posters/mclpkm2.jpg', alt: 'PKM Documentation 2' },
    ],
  },
  {
    id: 'openhouse',
    type: 'Open House',
    status: 'Past Event',
    title: 'Open House MCL',
    subtitle: 'Multimedia Communication Laboratory – Explore & Experience',
    lead: 'Multimedia Communication Laboratory invited students to explore the world of communication systems — an open event for anyone curious about telecommunications, signal processing, and multimedia communication technologies.',
    posters: [
      { src: '/images/posters/open house mcl 1.jpg', alt: 'Open House MCL Poster 1' },
      { src: '/images/posters/open house mcl 2.jpg', alt: 'Open House MCL Poster 2' },
    ],
    info: [
      { label: 'Date', value: '7–8 March 2026' },
      { label: 'Location', value: 'B-304 MCL, ITS' },
      { label: 'Entry', value: 'FREE — Limited Seats' },
    ],
    modulesTitle: 'Event Highlights',
    modules: [
      { num: '01', title: 'Introduction to Multimedia Communication Laboratory' },
      { num: '02', title: 'Demo MCL Tools' },
      { num: '03', title: 'Lab Tour & Equipment Showcase' },
      { num: '04', title: 'Sharing Session with Laboratory Members' },
      { num: '05', title: 'Information about Training & Research Opportunities' },
    ],
    contacts: [
      { name: 'Sulthan (0895396335624)', phone: '6289539633562', href: 'https://wa.me/6289539633562' },
      { name: 'Ilham (0895367068290)', phone: '6289536706829', href: 'https://wa.me/6289536706829' },
    ],
    note: 'This event has concluded. Thank you to all participants!',
    docs: [
      { src: '/images/posters/mclopenhouse.jpeg', alt: 'Open House MCL Documentation 1' },
      { src: '/images/posters/mclopenhouse2.jpeg', alt: 'Open House MCL Documentation 2' },
    ],
  },
];

export const oprecPosters = [
  { src: '/images/posters/join us/OPEN RECRUITMENT MCL ASSISTANT 2026 1.webp', alt: 'Open Recruitment MCL 2026 Poster 1' },
  { src: '/images/posters/join us/OPEN RECRUITMENT MCL ASSISTANT 2026 2.webp', alt: 'Open Recruitment MCL 2026 Poster 2' },
  { src: '/images/posters/join us/OPEN RECRUITMENT MCL ASSISTANT 2026 3.webp', alt: 'Open Recruitment MCL 2026 Poster 3' },
  { src: '/images/posters/join us/OPEN RECRUITMENT MCL ASSISTANT 2026 4.webp', alt: 'Open Recruitment MCL 2026 Poster 4' },
];
