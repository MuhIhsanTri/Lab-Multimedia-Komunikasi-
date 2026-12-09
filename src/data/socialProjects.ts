export interface SocialProject {
  id: string;
  year: string;
  category: string;
  techTag: string;
  title: string;
  subtitle: string;
  lead: string;
  photos: { src: string; caption: string; alt: string }[];
  info: { label: string; value: string }[];
  modulesTitle: string;
  modules: { num: string; title: string; desc: string }[];
  impacts: { title: string; desc: string }[];
  background: string;
  externalLink?: { label: string; href: string };
}

export const socialProjects: SocialProject[] = [
  {
    id: 'vlab-sd-dumas',
    year: '2026',
    category: 'Community Service',
    techTag: 'Augmented Reality / EdTech',
    title: 'V-LAB DUMAS: AR-Based Virtual Laboratory',
    subtitle:
      'Inovasi Laboratorium Virtual Berbasis Augmented Reality dalam Mengatasi Keterbatasan Ruang Pembelajaran di SD Dumas Surabaya',
    lead: 'MCL members together with the Department of Electrical Engineering (Telecommunications Engineering) and DRPM ITS introduced V-LAB DUMAS at SD Dumas Surabaya — an interactive Augmented Reality (AR) virtual laboratory built to overcome classroom and laboratory space limitations in dense urban neighborhoods.',
    photos: [
      {
        src: '/images/pengmasdokumsekolah2.jpeg',
        caption: 'SD Dumas Surabaya',
        alt: 'V-LAB DUMAS – MCL Community Service at SD Dumas Surabaya',
      },
      {
        src: '/images/pengmasdokum2.jpeg',
        caption: 'AR Learning Session',
        alt: 'V-LAB DUMAS – Augmented Reality Flashcard Session',
      },
    ],
    info: [
      { label: 'Date', value: 'October 7, 2026' },
      { label: 'Location', value: 'SD Dumas, Jl. Dupak Masigit, Surabaya' },
      { label: 'Lead & Team', value: 'Prof. Dr. Ir. Titiek Suryani, M.T. & MCL Team' },
      { label: 'Focus Technology', value: 'Augmented Reality · Assemblr · AR Flashcards' },
    ],
    modulesTitle: 'Program Highlights',
    modules: [
      {
        num: '01',
        title: 'AR Flashcard & Tablet Exploration',
        desc: 'Students scan custom QR-coded science flashcards using tablets running the Assemblr AR platform, displaying interactive 3D scientific objects right in the classroom.',
      },
      {
        num: '02',
        title: '360° Interactive 3D Science Models',
        desc: 'Virtual models can be rotated 360 degrees and zoomed in detail, turning abstract textbook science topics into engaging hands-on visual exploration.',
      },
      {
        num: '03',
        title: 'Space-Efficient Laboratory Solution',
        desc: 'Provides practical laboratory experiences without requiring dedicated physical lab rooms, tailored for schools operating on compact urban footprints.',
      },
    ],
    impacts: [
      {
        title: 'Immersive Science Learning',
        desc: 'Transformed passive textbook and video lessons into interactive 3D visual experiments for elementary students.',
      },
      {
        title: 'Overcoming Space Constraints',
        desc: "Enabled full science lab exploration despite the school's compact 140 m² building footprint.",
      },
      {
        title: 'ITS Community Outreach',
        desc: 'Supported by DRPM ITS Thematic Abmas to bring practical educational technology directly to local Surabaya schools.',
      },
    ],
    background:
      "Standing on roughly 140 m² in a densely populated area of Surabaya, SD Dumas previously lacked a physical science laboratory and relied on textbooks and videos. Through V-LAB DUMAS, MCL and ITS brought a portable AR laboratory directly into students' hands.",
    externalLink: {
      label: 'Read ITS News coverage',
      href: 'https://www.its.ac.id/news/atasi-keterbatasan-ruang-its-kenalkan-laboratorium-virtual/',
    },
  },
  {
    id: 'iot-smk-pasirian',
    year: '2025',
    category: 'Community Service',
    techTag: 'IoT / Technology',
    title: 'IoT Training for SMK Negeri Pasirian',
    subtitle:
      'Pelatihan Internet of Things (IoT) dalam Rangka Pengembangan Kompetensi Teknologi TIK bagi Siswa SMK Negeri Pasirian',
    lead: 'MCL members conducted an applied IoT training program at SMK Negeri Pasirian, Lumajang, East Java — empowering students from the Computer Networking (TKJ) and Software Engineering (RPL) departments with hands-on ESP32 microcontroller and Internet of Things skills.',
    photos: [
      {
        src: '/images/pengmasdokum.jpeg',
        caption: 'Training Session',
        alt: 'IoT Training SMK Pasirian – Training Session',
      },
      {
        src: '/images/pengmasdokumsekolah.jpeg',
        caption: 'SMK Negeri Pasirian',
        alt: 'IoT Training SMK Pasirian – School Collaboration',
      },
    ],
    info: [
      { label: 'Year', value: '2025' },
      { label: 'Location', value: 'SMK Negeri Pasirian, Lumajang, East Java' },
      { label: 'Participants', value: 'Grade XI & XII Students (TKJ & RPL)' },
      { label: 'Focus Technology', value: 'ESP32 · Arduino IDE · Cloud IoT' },
    ],
    modulesTitle: 'Training Modules',
    modules: [
      {
        num: '01',
        title: 'ESP32 Programming with Arduino IDE',
        desc: 'Introduction to embedded systems programming — setting up the development environment and coding basic I/O operations on the ESP32 microcontroller.',
      },
      {
        num: '02',
        title: 'Environmental Monitoring Project',
        desc: 'Implementing a sensor-based project to measure and display real-time environmental data such as temperature, humidity, and air quality.',
      },
      {
        num: '03',
        title: 'Cloud Data Communication',
        desc: 'Introduction to IoT data communication — connecting ESP32 to cloud platforms to transmit and visualize sensor data remotely.',
      },
    ],
    impacts: [
      {
        title: 'Technical Upskilling',
        desc: 'Students gained practical embedded system and IoT competencies directly applicable to Industry 4.0 careers.',
      },
      {
        title: 'Confidence Building',
        desc: 'Hands-on project completion helped students develop confidence in solving real-world problems using technology.',
      },
      {
        title: 'University–Vocational Bridge',
        desc: 'Strengthened collaboration between ITS and SMK Negeri Pasirian, creating a sustainable tech ecosystem in Lumajang.',
      },
    ],
    background:
      'SMK Negeri Pasirian has strong potential in digital technology through its TKJ and RPL departments, yet students faced limited access to modern hardware and applied IoT training. This community service initiative by MCL addressed that gap — providing foundational skills for industry-ready graduates.',
  },
];
