export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'Deepesh Rohilla',
  title: 'Deepesh Rohilla - Full-Stack Software Engineer',
  description:
    'Deepesh Rohilla is a Full-Stack Software Engineer based in India. Building web applications across frontend, backend, APIs, and integrations.',
  siteUrl: 'https://maria.xocoweb.workers.dev',
  language: 'en',
  locale: 'en_US',
  dateLocale: 'en-US',
  socialImage: '/deepesh.jpg',

  author: {
    name: 'Deepesh Rohilla',
    role: 'Full-Stack Software Engineer',
    location: 'India',
    email: 'deepeshrohilla211@gmail.com',
  },

  /** The pill above the homepage headline. Set `enabled: false` to remove it. */
  availability: {
    enabled: true,
    label: 'Available for new projects.',
  },

  /** A PDF in `public/`, opened in the browser from resume buttons. */
  resumePdf: '/portfolio/deepesh-rohilla-resume.pdf',

  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/irdeepesh/' },
    { label: 'GitHub', href: 'https://github.com/rdeepesh' },
  ] satisfies NavLink[],
};

export const navigation: NavLink[] = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Resume', href: '/#resume' },
];
