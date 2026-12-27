export const profile = {
  name: 'Zain Elabedeen Khaled',
  shortName: 'Zain',
  role: 'Frontend Developer & Web Designer',
  location: 'Tanta, Gharbia, Egypt',
  email: 'zkhald340@gmail.com',
  phone: '+20 120 556 9944',
  phoneHref: 'tel:+201205569944',
  github: 'https://github.com/ZainEl-abdeenKhaled',
  githubHandle: 'ZainEl-abdeenKhaled',
  linkedin: 'https://www.linkedin.com/in/zain-el-abedeen-khaled-39ba46326',
  cv: 'zainelabedeen-khaled-cv.pdf',
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const marqueeItems = [
  'HTML5',
  'CSS3',
  'JavaScript ES6+',
  'React',
  'JSX',
  'Responsive design',
  'Flexbox',
  'CSS Grid',
  'Git & GitHub',
  'Chrome DevTools',
]

export const facts = [
  { label: 'Based in', value: 'Tanta, Gharbia, Egypt' },
  { label: 'Looking for', value: 'Junior frontend / web design role' },
  { label: 'Education', value: 'BSc Computer Science, Benha University' },
  { label: 'Languages', value: 'Arabic (native), English (intermediate)' },
  { label: 'Focus', value: 'Responsive UI, React components' },
  { label: 'Training', value: 'NTI Digital Egypt Youth Program' },
]

export const projects = [
  {
    id: 'wholesale-trade',
    index: '01',
    title: 'Wholesale Trade Management System',
    year: '2026',
    type: 'Web app',
    summary:
      'An invoice and stock tool for a wholesale merchant: build an invoice line by line and get the price and quantity totals without reaching for a calculator.',
    points: [
      'Create, read, update and delete products from a single table view.',
      'Search by product name or category to find an item quickly.',
      'Totals calculate automatically from price and quantity.',
      'Data is kept in localStorage, so the invoice survives a refresh.',
    ],
    stack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'localStorage'],
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/ZainEl-abdeenKhaled/Wholesale-trade',
      },
    ],
    image: {
      webp: 'work/wholesale-trade.webp',
      jpg: 'work/wholesale-trade.jpg',
      width: 1198,
      height: 641,
      alt: 'The wholesale trade system showing a product table with quantity, discount, price and total columns.',
    },
    url: 'wholesale-trade',
  },
  {
    id: 'coffee-shop',
    index: '02',
    title: 'Coffee Shop Website',
    year: '2025',
    type: 'Website',
    summary:
      'A responsive site for a coffee brand, with a blog grid, product sections and a mobile layout that keeps the same hierarchy as the desktop one.',
    points: [
      'Layouts adapted for desktop, tablet and phone screen sizes.',
      'Blog cards with images, post metadata and read-more actions.',
      'Navigation, search and cart controls built with plain HTML and CSS.',
    ],
    stack: ['HTML5', 'CSS3', 'Flexbox', 'Media queries'],
    links: [
      { label: 'Live site', href: 'https://zainel-abdeenkhaled.github.io/coffee-shop/' },
      {
        label: 'Source code',
        href: 'https://github.com/ZainEl-abdeenKhaled/coffee-shop',
      },
    ],
    image: {
      webp: 'work/coffee-shop.webp',
      jpg: 'work/coffee-shop.jpg',
      width: 1280,
      height: 628,
      alt: 'The coffee shop blog page: three coffee photographs in a row above post titles and read-more buttons.',
    },
    url: 'zainel-abdeenkhaled.github.io/coffee-shop',
  },
  {
    id: 'golden-table',
    index: '03',
    title: 'Golden Table',
    year: '2024',
    type: 'NTI project',
    summary:
      'A restaurant landing page built during my NTI web design training: a full-bleed hero, sticky navigation, and menu, offers and gallery sections below.',
    points: [
      'Full-width hero image with a booking call to action.',
      'Sticky navigation across home, about, offers, menu, gallery and contact.',
      'Responsive layout built with media queries.',
    ],
    stack: ['HTML5', 'CSS3', 'Media queries', 'Responsive design'],
    links: [
      { label: 'Live site', href: 'https://zainel-abdeenkhaled.github.io/Golden-Table/' },
      {
        label: 'Source code',
        href: 'https://github.com/ZainEl-abdeenKhaled/Golden-Table',
      },
    ],
    image: {
      webp: 'work/golden-table.webp',
      jpg: 'work/golden-table.jpg',
      width: 1280,
      height: 636,
      alt: 'The Golden Table restaurant home page: a dark food photograph behind a welcome headline and a Book a Table button.',
    },
    url: 'zainel-abdeenkhaled.github.io/Golden-Table',
  },
]

export const skillGroups = [
  {
    label: 'Markup & styling',
    items: [
      'HTML5 semantics',
      'CSS3',
      'Flexbox',
      'CSS Grid',
      'CSS variables',
      'Media queries',
      'Transitions & animations',
    ],
  },
  {
    label: 'JavaScript',
    items: [
      'ES6+',
      'DOM manipulation',
      'Event handling',
      'Form validation',
      'Array methods',
      'Objects & arrays',
      'CRUD logic',
      'JSON',
      'localStorage & sessionStorage',
    ],
  },
  {
    label: 'React',
    items: ['Components & props', 'JSX', 'useState', 'useEffect', 'React Router'],
  },
  {
    label: 'Workflow',
    items: ['Git & GitHub', 'Chrome DevTools', 'Responsive debugging'],
  },
  {
    label: 'Also',
    items: ['Microsoft Word', 'Excel', 'PowerPoint'],
  },
]

export const experience = [
  {
    role: 'Wholesale business management',
    org: 'Self-employed',
    period: '2023 – Present',
    points: ['Manage day-to-day wholesale operations and oversee business activities.'],
  },
  {
    role: 'IT Support & Network Operations',
    org: 'Military Service',
    period: 'Jul 2023 – Sep 2024',
    points: [
      'Supported computers, printers and administrative equipment.',
      'Assisted with server-based systems and network operations, and handled routine IT troubleshooting.',
    ],
  },
]

export const education = [
  {
    title: 'BSc, Computers and Information',
    org: 'Benha University',
    detail: 'Faculty of Computers and Artificial Intelligence, Scientific Computing Department.',
    period: 'Graduated 2022',
  },
  {
    title: 'Web Designer, Digital Egypt Youth Program',
    org: 'NTI, National Telecommunication Institute',
    detail:
      '90 hours of technical training and 30 hours of freelancing training.',
    period: 'Nov 2024 – Jan 2025',
    badge: '92% final score',
  },
]
