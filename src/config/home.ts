export const hero = {
  role: 'Full-Stack Software Engineer',
  greeting: 'Hi, I’m',
  highlight: 'Deepesh Rohilla.',
  text: 'With 5+ years in software engineering, I build full-stack web applications—from React and Next.js interfaces to NestJS APIs. I also build LLM-powered, RAG-based applications, working with PostgreSQL, MongoDB, and AWS.',
  primary: { label: 'View selected work', href: '/#work' },
  resume: { label: 'Download résumé', href: '/#resume' },
  contact: { label: 'Contact me' },
};

export const work = {
  eyebrow: 'Selected work',
  title: 'Selected projects',
  text: 'Full-stack web applications across AI knowledge platforms, home décor, and water delivery. Explore what each product does, my contributions, and the technologies behind it.',
  /** How many featured case studies the homepage shows. */
  limit: 4,
};

export const services = {
  eyebrow: 'WHAT I BUILD',
  title: 'Full-Stack Engineering for Real-World Products',
  items: [
    {
      icon: 'code-xml',
      title: 'Full-Stack Web Applications',
      text: 'Building responsive interfaces with React and Next.js, backed by services built with NestJS and Node.js.',
    },
    {
      icon: 'database',
      title: 'APIs & Data',
      text: 'Developing APIs, integrations, and data workflows with PostgreSQL and MongoDB.',
    },
    {
      icon: 'sparkles',
      title: 'LLM & RAG Applications',
      text: 'Building LLM-powered applications that retrieve relevant information from knowledge sources to provide grounded responses.',
    },
    {
      icon: 'cloud',
      title: 'AWS & Cloud',
      text: 'Working with AWS services to deploy and support web applications.',
    },
  ],
};

export const testimonials = {
  eyebrow: 'Kind words',
  title: 'What teams say',
  items: [
    {
      quote:
        'Deepesh Rohilla took a dashboard our users tolerated and made it the part of the product they open first, asking the questions nobody else on the team was asking.',
      name: 'Daniel Brooks',
      role: 'Head of Product, Nextpoint',
    },
    {
      quote:
        'Deepesh Rohilla has a rare way of making complicated systems feel calm. Our caseworkers stopped asking for training after the redesign shipped.',
      name: 'Priya Shah',
      role: 'Director of Operations, b.combs',
    },
    {
      quote:
        'Equal parts strategist and craftsperson. Every review with Deepesh Rohilla left us with fewer screens and a clearer product.',
      name: 'Lukas Weber',
      role: 'Founder, Nestara',
    },
  ],
};

export const closing = {
  eyebrow: 'Contact',
  title: 'Have a project or',
  highlight: 'opportunity in mind?',
  text: 'I’m open to discussing software engineering opportunities and projects that match my experience. Feel free to get in touch.',
};
