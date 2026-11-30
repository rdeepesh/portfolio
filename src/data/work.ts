import fyndecorCover from '@/assets/images/work/fyndecor/cover.jpg';
import imprimisrxCover from '@/assets/images/work/imprimisrx/cover.jpg';
import jaldharaCover from '@/assets/images/work/jaldharasupply/cover.jpg';

export interface ProjectData {
  title: string;
  client: string;
  summary?: string;
  year: number;
  services: string[];
  cover: string;
  coverAlt: string;
  tint: string;
  order: number;
  featured: boolean;
  draft?: boolean;
  url?: string;
}

export interface Project {
  id: string;
  data: ProjectData;
}

const allProjects: Project[] = [
  {
    id: 'fyndecor',
    data: {
      title: 'A full-stack website for customized home décor',
      client: 'FYNDECOR',
      summary:
        'I built the Fyndecor website end to end, creating a responsive experience where customers can explore customized curtains, blinds, stitching, and fitting services in Gurugram.',
      year: 2025,
      services: ['Next.js', 'React', 'Tailwind CSS', 'NestJS', 'MongoDB'],
      cover: fyndecorCover,
      coverAlt: 'FynDecor homepage showcasing curtain and blind stitching services in Delhi NCR',
      tint: '#ebd8f8',
      order: 1,
      featured: true,
      url: 'https://fyndecor.com/',
    },
  },
  {
    id: 'jaldharasupply',
    data: {
      title: 'A full-stack platform for scheduled water delivery',
      client: 'JAL DHARA SUPPLY',
      summary:
        'Jal Dhara Supply helps households and businesses manage water deliveries through jar and camper subscriptions. The platform supports flexible delivery schedules, while its dashboard helps manage orders, products, and users.',
      year: 2024,
      services: ['React', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'PhonePe'],
      cover: jaldharaCover,
      coverAlt: 'Jal Dhara Supply homepage showing water subscription app preview, delivery options, and mobile UI',
      tint: '#cce9f8',
      order: 2,
      featured: true,
      url: 'https://www.jaldharasupply.com/',
    },
  },
  {
    id: 'imprimisrx',
    data: {
      title: 'A web portal for prescribers and doctors',
      client: 'IMPRIMISRX PRESCRIBER PORTAL',
      summary:
        'The portal gives prescribers and doctors a place to access their accounts and manage online prescription workflows.',
      year: 2023,
      services: ['TypeScript', 'Next.js', 'React', 'Redux', 'MUI', 'Axios', 'React-Toastify'],
      cover: imprimisrxCover,
      coverAlt: 'ImprimisRx Prescriber Portal login screen for physicians and staff',
      tint: '#cde9ee',
      order: 3,
      featured: true,
      url: 'https://prescribe.imprimisrx.com/',
    },
  },
];

export function getProjects(): Project[] {
  return allProjects
    .filter((project) => !project.data.draft)
    .sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}
