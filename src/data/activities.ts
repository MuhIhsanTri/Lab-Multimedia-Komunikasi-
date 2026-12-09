export interface ActivityItem {
  name: string;
  desc: string;
  date: string;
  tag: 'Social' | 'Internal' | 'Training' | 'Collaboration' | 'International' | 'Industry';
  images: string[];
}

export const activities: ActivityItem[] = [
  {
    name: 'Buka Bersama MCL',
    desc: 'Iftar gathering organized by MCL to foster togetherness among lab members during Ramadan. A warm moment of sharing and bonding across all batches of assistants and lecturers.',
    date: 'March 2026',
    tag: 'Social',
    images: ['/images/activities/bukabersama.jpeg', '/images/activities/bukabersamadosen.jpeg'],
  },
  {
    name: 'ENGOPI',
    desc: 'Elektro Ngobrolin Prestasi — a sharing session celebrating achievements and inspiring MCL members to grow further. Alumni and seniors share their journeys and insights.',
    date: '2025',
    tag: 'Internal',
    images: ['/images/activities/engopi.jpg'],
  },
  {
    name: 'ELING',
    desc: 'Electrical Training Laboratory Series — technical training sessions for lab assistants to sharpen practical skills in telecommunications, signal processing, and lab instrumentation.',
    date: '2025',
    tag: 'Training',
    images: ['/images/activities/eling.jpg', '/images/activities/eling2.jpg'],
  },
  {
    name: 'MCL Sehat',
    desc: 'A health & wellness activity for MCL members to promote a healthy and balanced lifestyle within the lab community through sports, games, and outdoor sessions.',
    date: '2025 / 2026',
    tag: 'Social',
    images: ['/images/activities/mcl sehat 2026.jpeg', '/images/activities/mcl sehat.jpg'],
  },
  {
    name: 'Welcome Party',
    desc: 'A welcoming event for new MCL lab assistants to get acquainted with the laboratory, its culture, and existing members — an evening of introductions and camaraderie.',
    date: '2025 / 2026',
    tag: 'Internal',
    images: ['/images/activities/welcomeparty(2025).jpeg', '/images/activities/welcome party 2026.jpg'],
  },
  {
    name: 'Internalisasi',
    desc: 'An orientation and internalization program to align MCL values, vision, and mission among all lab members through discussions, team-building, and annual planning.',
    date: '2025 / 2026',
    tag: 'Internal',
    images: ['/images/activities/internalisasi2026.jpeg', '/images/activities/internalisasi.jpg'],
  },
  {
    name: 'TECHFRONTIER BOOTCAMP',
    desc: 'IEEE ITS Student Branch × MCL — a collaborative technical bootcamp exploring cutting-edge topics in electrical engineering and modern communications technology.',
    date: '2025',
    tag: 'Collaboration',
    images: ['/images/activities/ieeexmcl.jpg', '/images/activities/ieeexmcl2.jpg'],
  },
  {
    name: 'Internal Training MCL',
    desc: 'In-house training sessions for MCL assistant members to deepen technical mastery in telecommunications and signal processing, led by senior assistants.',
    date: '2025 / 2026',
    tag: 'Training',
    images: ['/images/activities/pelatihaninternal.jpeg'],
  },
  {
    name: 'EE Short Programs with NSYSU',
    desc: 'Collaboration with National Sun Yat-sen University (NSYSU) — MCL assistants served as accompanying staff and facilitators for the international short program at ITS.',
    date: '2025 / 2026',
    tag: 'International',
    images: [
      '/images/activities/nsyuxee3.jpeg',
      '/images/activities/nsysuxee.jpeg',
      '/images/activities/nsysuxee2.jpeg',
    ],
  },
  {
    name: 'Company Visit',
    desc: 'Industrial visit by MCL assistants to airport operations and aviation telecommunications facilities to observe real-world communication networks, radar systems, and air navigation infrastructure.',
    date: '2026',
    tag: 'Industry',
    images: ['/images/activities/comvis1.jpeg', '/images/activities/comvis2.jpeg'],
  },
];
