export interface FacultyMember {
  name: string;
  role: string;
  bio?: string;
  email: string;
  photo: string;
  scholar: string;
  sinta: string;
  scopus: string;
}

export interface AssistantMember {
  name: string;
  role: string;
  tier: 'lead' | 'expert' | 'staff';
  photo: string;
  instagram?: string;
}

export interface AssistantDivision {
  slug: string;
  tab: string;
  title: string;
  members: AssistantMember[];
}

export interface AssistantBatch {
  id: string;
  statusLabel: string;
  periodLabel: string;
  divisions: AssistantDivision[];
}

export const headOfLab: FacultyMember = {
  name: 'Prof. Dr. Ir. Titiek Suryani, M.T.',
  role: 'Head of Laboratory',
  bio: 'Professor at the Department of Electrical Engineering, Institut Teknologi Sepuluh Nopember (ITS). Leading research in telecommunications, signal processing, and multimedia communication systems.',
  email: 'titieks@its.ac.id',
  photo: '/images/people/titiek-suryani.jpg',
  scholar: 'https://scholar.google.com/citations?hl=id&user=7UdYfKkAAAAJ',
  sinta: 'https://sinta.kemdiktisaintek.go.id/authors/profile/29086',
  scopus: 'https://www.scopus.com/authid/detail.uri?authorId=36554852200',
};

export const lecturers: FacultyMember[] = [
  {
    name: 'Prof. Dr. Ir. Suwadi, M.T.',
    role: 'Laboratory Lecturer',
    email: 'suwadi@its.ac.id',
    photo: '/images/people/suwadi.webp',
    scholar: 'https://scholar.google.com/citations?hl=id&user=bNJlFUkAAAAJ',
    sinta: 'https://sinta.kemdiktisaintek.go.id/authors/profile/5975950',
    scopus: 'https://www.scopus.com/authid/detail.uri?authorId=35975312300',
  },
  {
    name: 'Dr. Ir. Endroyono, DEA.',
    role: 'Laboratory Lecturer',
    email: 'endroyono@its.ac.id',
    photo: '/images/people/endroyono.jpg',
    scholar: 'https://scholar.google.com/citations?user=emnm-rAAAAAJ&hl=en',
    sinta: 'https://sinta.kemdiktisaintek.go.id/authors/profile/5984990',
    scopus: 'https://www.scopus.com/authid/detail.uri?authorId=52763147100',
  },
  {
    name: 'Ahmad Sirojuddin, S.T., M.S., Ph.D.',
    role: 'Laboratory Lecturer',
    email: 'sirojuddin@its.ac.id',
    photo: '/images/people/sirojuddin.jpg',
    scholar: 'https://scholar.google.com/citations?hl=id&user=6VoM1YEAAAAJ',
    sinta: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6933028',
    scopus: 'https://www.scopus.com/authid/detail.uri?authorId=57326501600',
  },
  {
    name: 'Dr. Ir. Wirawan, DEA',
    role: 'Laboratory Lecturer',
    email: 'wirawan@its.ac.id',
    photo: '/images/people/wirawan.webp',
    scholar: 'https://scholar.google.com/citations?hl=id&user=yEXczoIAAAAJ',
    sinta: 'https://sinta.kemdiktisaintek.go.id/authors/profile/5994090',
    scopus: 'https://www.scopus.com/authid/detail.uri?authorId=7409815140',
  },
  {
    name: 'Dr. Endang Widjiati, Ir., M.Eng.Sc',
    role: 'Laboratory Lecturer',
    email: 'endangw@its.ac.id',
    photo: '/images/people/endang-widjiati.webp',
    scholar: 'https://scholar.google.co.id/citations?user=jfLIDukAAAAJ&hl=en',
    sinta: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6079114',
    scopus: 'https://www.scopus.com/authid/detail.uri?authorId=55365203100',
  },
];

export const assistantBatches: AssistantBatch[] = [
  {
    id: 'batch2627',
    statusLabel: 'Active',
    periodLabel: 'Batch 2026 / 2027',
    divisions: [
      {
        slug: 'coordinator',
        tab: 'Coordinator',
        title: 'Coordinator',
        members: [
          {
            name: 'Muhammad Ilham Rahmawan',
            role: 'Coordinator',
            tier: 'lead',
            photo: '/images/people/asisten/ilham-2627.png',
            instagram: 'https://www.instagram.com/i1lham_/',
          },
          {
            name: 'Muhammad Hafizh Al Arifi',
            role: 'Vice Coordinator',
            tier: 'lead',
            photo: '/images/people/asisten/al-2627.png',
            instagram: 'https://www.instagram.com/hafizarifi_/',
          },
        ],
      },
      {
        slug: 'relation',
        tab: 'Relation',
        title: 'Relation Division',
        members: [
          {
            name: 'Sulthan Andra Pradipta',
            role: 'Head of Relation',
            tier: 'lead',
            photo: '/images/people/asisten/sulthan-2627.png',
            instagram: 'https://www.instagram.com/sulthanap_/',
          },
          {
            name: "Sabita Qurrata A'yunina",
            role: 'Expert Staff',
            tier: 'expert',
            photo: '/images/people/asisten/sabita-2627.png',
            instagram: 'https://www.instagram.com/sabitaqrt/',
          },
          {
            name: 'Nadya Cahya Dewi',
            role: 'Expert Staff',
            tier: 'expert',
            photo: '/images/people/asisten/cede-2627.png',
            instagram: 'https://www.instagram.com/ndyacd__/',
          },
          {
            name: 'Tabina Fayola Zalianty',
            role: 'Relation Staff',
            tier: 'staff',
            photo: '/images/people/asisten/fayola-2627.png',
            instagram: 'https://www.instagram.com/tabinaaz_/',
          },
          {
            name: 'Evelyne Devina Tasha',
            role: 'Relation Staff',
            tier: 'staff',
            photo: '/images/people/asisten/evelyne-2627.png',
            instagram: 'https://www.instagram.com/evelllyyne/',
          },
          {
            name: 'Nathan Pascalauren Koroy',
            role: 'Relation Staff',
            tier: 'staff',
            photo: '/images/people/asisten/nathan-2627.png',
            instagram: 'https://www.instagram.com/nathanpascaa/',
          },
        ],
      },
      {
        slug: 'medfo',
        tab: 'Media & Information',
        title: 'Media & Information Division',
        members: [
          {
            name: 'Salsabillah Putri Ardijatmono',
            role: 'Head of Media & Information',
            tier: 'lead',
            photo: '/images/people/asisten/bella-2627.png',
            instagram: 'https://www.instagram.com/salsptrardi_/',
          },
          {
            name: 'Belva Zahirah Amalia',
            role: 'Expert Staff',
            tier: 'expert',
            photo: '/images/people/asisten/belva-2627.png',
            instagram: 'https://www.instagram.com/belvamalia/',
          },
          {
            name: 'Amar Faiz Ramdhan',
            role: 'Expert Staff',
            tier: 'expert',
            photo: '/images/people/asisten/ammar-2627.png',
            instagram: 'https://www.instagram.com/amarfaiiz/',
          },
          {
            name: 'Muhammad Afif Shofwan Maulanda',
            role: 'Media & Information Staff',
            tier: 'staff',
            photo: '/images/people/asisten/apip-2627.png',
            instagram: 'https://www.instagram.com/afif_shofwan06/',
          },
          {
            name: 'Alya Wahyu Rudias',
            role: 'Media & Information Staff',
            tier: 'staff',
            photo: '/images/people/asisten/alya-2627.png',
            instagram: 'https://www.instagram.com/alyaawhyu/',
          },
        ],
      },
      {
        slug: 'snr',
        tab: 'Social & Research',
        title: 'Social & Research Division',
        members: [
          {
            name: 'Barrul Syamsa Al-Irsyad',
            role: 'Head of Social & Research',
            tier: 'lead',
            photo: '/images/people/asisten/barrul-2627.png',
            instagram: 'https://www.instagram.com/al.iirsyad/',
          },
          {
            name: 'Prandjani Kamilla Riyantory',
            role: 'Expert Staff',
            tier: 'expert',
            photo: '/images/people/asisten/milla-2627.png',
            instagram: 'https://www.instagram.com/prndnm/',
          },
          {
            name: 'Jacinda Safa Firjatillah',
            role: 'Expert Staff',
            tier: 'expert',
            photo: '/images/people/asisten/javinda-2627.png',
            instagram: 'https://www.instagram.com/safajasindaa_/',
          },
          {
            name: 'Davin De Chico Vashavyanka Ansori',
            role: 'Social & Research Staff',
            tier: 'staff',
            photo: '/images/people/asisten/davin-2627.png',
            instagram: 'https://www.instagram.com/dechicova/',
          },
          {
            name: 'Dinanda Liliana Putri',
            role: 'Social & Research Staff',
            tier: 'staff',
            photo: '/images/people/asisten/nada-2627.png',
            instagram: 'https://www.instagram.com/dinanda.lp/',
          },
          {
            name: 'Nadia Salfa Dwi Allicia',
            role: 'Social & Research Staff',
            tier: 'staff',
            photo: '/images/people/asisten/nadia-2627.png',
            instagram: 'https://www.instagram.com/nadiallc_/',
          },
        ],
      },
      {
        slug: 'academic',
        tab: 'Academic',
        title: 'Academic Division',
        members: [
          {
            name: 'Ahmad Zaky Zyada',
            role: 'Head of Academic',
            tier: 'lead',
            photo: '/images/people/asisten/zaky-2627.png',
            instagram: 'https://www.instagram.com/zaky.zyada/',
          },
          {
            name: 'Farrel Rahmadany Akbar',
            role: 'Expert Staff',
            tier: 'expert',
            photo: '/images/people/asisten/farrel-2627.png',
            instagram: 'https://www.instagram.com/farrelrahmadany/',
          },
          {
            name: 'Muhamad Ihsan Tricahyadi',
            role: 'Expert Staff',
            tier: 'expert',
            photo: '/images/people/asisten/ihsan-2627.png',
            instagram: 'https://www.instagram.com/_ihsan.tri/',
          },
          {
            name: 'Ahmad Daffa Muslihi',
            role: 'Academic Staff',
            tier: 'staff',
            photo: '/images/people/asisten/daffa-2627.png',
            instagram: 'https://www.instagram.com/ahmaaddaffa/',
          },
          {
            name: 'Sasqia Putri Salsabila',
            role: 'Academic Staff',
            tier: 'staff',
            photo: '/images/people/asisten/sasq-2627.png',
            instagram: 'https://www.instagram.com/sasqia.ps/',
          },
          {
            name: 'Moktika Orlin',
            role: 'Academic Staff',
            tier: 'staff',
            photo: '/images/people/asisten/orlin-2627.png',
            instagram: 'https://www.instagram.com/orlnnn__/',
          },
          {
            name: 'Lutfan Ibnu Farisy',
            role: 'Academic Staff',
            tier: 'staff',
            photo: '/images/people/asisten/lutfan-2627.png',
            instagram: 'https://www.instagram.com/lutfanibnu/',
          },
        ],
      },
    ],
  },
  {
    id: 'batch2526',
    statusLabel: 'Previous Batch',
    periodLabel: 'Batch 2025 / 2026',
    divisions: [
      {
        slug: 'coordinator',
        tab: 'Coordinator',
        title: 'Coordinator',
        members: [
          {
            name: 'Syahmi Fikri Alatas',
            role: 'Coordinator',
            tier: 'lead',
            photo: '/images/people/asisten/syahmi-fikri.webp',
          },
          {
            name: 'Achmad Rayhan Purnomo',
            role: 'Vice Coordinator',
            tier: 'lead',
            photo: '/images/people/asisten/achmad-rayhan.webp',
          },
        ],
      },
      {
        slug: 'internal',
        tab: 'Internal',
        title: 'Internal Division',
        members: [
          {
            name: 'Sukma Via Deaswa Rahmalia',
            role: 'Head of Internal',
            tier: 'lead',
            photo: '/images/people/asisten/ade.jpg',
          },
          {
            name: 'Muhammad Ilham Rahmawan',
            role: 'Internal Staff',
            tier: 'staff',
            photo: '/images/people/asisten/ilham.jpg',
          },
          {
            name: 'Sulthan Andra Pradipta',
            role: 'Internal Staff',
            tier: 'staff',
            photo: '/images/people/asisten/sulthan.jpg',
          },
          {
            name: "Sabita Qurrata A'yunina",
            role: 'Internal Staff',
            tier: 'staff',
            photo: '/images/people/asisten/sabita.jpg',
          },
        ],
      },
      {
        slug: 'external',
        tab: 'External',
        title: 'External Division',
        members: [
          {
            name: 'Kevin Kaiser',
            role: 'Head of External',
            tier: 'lead',
            photo: '/images/people/asisten/kevin.jpg',
          },
          {
            name: 'Muhammad Nabil Ulya',
            role: 'Vice Head of External',
            tier: 'lead',
            photo: '/images/people/asisten/nabil.jpg',
          },
          {
            name: 'Amar Faiz Ramdhan',
            role: 'External Staff',
            tier: 'staff',
            photo: '/images/people/asisten/amar.jpg',
          },
          {
            name: 'Belva Zahirah Amalia',
            role: 'External Staff',
            tier: 'staff',
            photo: '/images/people/asisten/belva.jpg',
          },
          {
            name: 'Salsabillah Putri Ardijatmono',
            role: 'External Staff',
            tier: 'staff',
            photo: '/images/people/asisten/salsabillah.jpg',
          },
          {
            name: 'Nadya Cahya Dewi',
            role: 'External Staff',
            tier: 'staff',
            photo: '/images/people/asisten/nadya.jpg',
          },
        ],
      },
      {
        slug: 'snr',
        tab: 'Social & Research',
        title: 'Social & Research Division',
        members: [
          {
            name: 'Jorgi Omar Razali',
            role: 'Head of Social & Research',
            tier: 'lead',
            photo: '/images/people/asisten/jorgi.jpg',
          },
          {
            name: 'Muhammad Firdaus Pramono',
            role: 'Vice Head of Social & Research',
            tier: 'lead',
            photo: '/images/people/asisten/ferry.jpg',
          },
          {
            name: 'Prandjani Kamilla Riyantory',
            role: 'Social & Research Staff',
            tier: 'staff',
            photo: '/images/people/asisten/milla.jpg',
          },
          {
            name: 'Rayhan Ermano Hanafiah',
            role: 'Social & Research Staff',
            tier: 'staff',
            photo: '/images/people/asisten/ermano.jpg',
          },
          {
            name: 'Barrul Syamsa Al-Irsyad',
            role: 'Social & Research Staff',
            tier: 'staff',
            photo: '/images/people/asisten/barrul.jpg',
          },
          {
            name: 'Jacinda Safa Firjatillah',
            role: 'Social & Research Staff',
            tier: 'staff',
            photo: '/images/people/asisten/jacinda.jpg',
          },
        ],
      },
      {
        slug: 'academic',
        tab: 'Academic',
        title: 'Academic Division',
        members: [
          {
            name: 'Muhammad Rusydi Akbar',
            role: 'Head of Academic',
            tier: 'lead',
            photo: '/images/people/asisten/rusydi.jpg',
          },
          {
            name: 'Ahmad Zaky Zyada',
            role: 'Academic Staff',
            tier: 'staff',
            photo: '/images/people/asisten/zaky.jpg',
          },
          {
            name: 'Muhammad Hafizh Al Arifi',
            role: 'Academic Staff',
            tier: 'staff',
            photo: '/images/people/asisten/al.jpg',
          },
          {
            name: 'Muhamad Ihsan Tricahyadi',
            role: 'Academic Staff',
            tier: 'staff',
            photo: '/images/people/asisten/ihsan.jpg',
          },
          {
            name: 'Farrel Rahmadany Akbar',
            role: 'Academic Staff',
            tier: 'staff',
            photo: '/images/people/asisten/farrel.jpg',
          },
        ],
      },
    ],
  },
];

export function countBatchMembers(batch: AssistantBatch): number {
  return batch.divisions.reduce((sum, div) => sum + div.members.length, 0);
}
