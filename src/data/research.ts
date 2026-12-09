export interface ResearchTrack {
  num: string;
  title: string;
  desc: string;
  tags: string[];
}

export const researchTracks: ResearchTrack[] = [
  {
    num: '01',
    title: 'Basic & Advanced Communication Systems',
    desc: 'Research across air, terrestrial, and underwater channels — covering broadband MIMO COFDM, ad-hoc architectures, and cooperative communication systems.',
    tags: ['MIMO COFDM', 'Underwater', 'Cooperative'],
  },
  {
    num: '02',
    title: 'Wireless Sensor Networks',
    desc: 'Distributed sensor network design for disaster mitigation, smart city telemetry, and Intelligent Transportation Systems (ITS) smart mobility.',
    tags: ['WSN', 'IoT', 'Smart Mobility'],
  },
  {
    num: '03',
    title: 'Communication System Optimization',
    desc: 'Optimization spanning physical resources, medium access, routing networks, and application performance via conventional and cross-layer methods.',
    tags: ['Cross-Layer', 'Resource Allocation', 'QoS'],
  },
  {
    num: '04',
    title: 'Applied Communications',
    desc: 'Practical engineering research in broadcasting systems, aviation communications, radar/navigation links, and Intelligent Transportation Systems.',
    tags: ['Broadcasting', 'Aviation', 'ITS'],
  },
  {
    num: '05',
    title: 'Integrated Research',
    desc: 'Cross-disciplinary ICT research conducted in collaboration with fellow laboratories across Institut Teknologi Sepuluh Nopember (ITS).',
    tags: ['Cross-Lab', 'ICT', 'Collaboration'],
  },
];

export const labCapabilities = [
  { title: 'Telecommunication Systems', short: 'End-to-end TX/RX & channel modeling' },
  { title: 'Wireless Networks', short: 'Cellular, mobile & ad-hoc topologies' },
  { title: 'Digital Signal Processing', short: 'Source coding, modulation & mitigation' },
  { title: 'Satellite & Underwater', short: 'Multi-medium propagation research' },
  { title: 'Sensor Networks (IoT)', short: 'ESP32 telemetry & cloud integration' },
  { title: 'Smart Mobility / ITS', short: 'Connected intelligent transportation' },
];

export const fieldsOfStudySlides = [
  { src: '/images/posters/fields of study/Fields of Study 1.jpg', alt: 'Fields of Study 1' },
  { src: '/images/posters/fields of study/Fields of Study 2.jpg', alt: 'Fields of Study 2' },
  { src: '/images/posters/fields of study/Fields of Study 3.jpg', alt: 'Fields of Study 3' },
  { src: '/images/posters/fields of study/Fields of Study 4.jpg', alt: 'Fields of Study 4' },
  { src: '/images/posters/fields of study/Fields of Study 5.jpg', alt: 'Fields of Study 5' },
];
