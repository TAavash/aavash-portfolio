import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiLaravel,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiFlutter,
  SiDart,
  SiFigma,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { TbUxCircle } from 'react-icons/tb';
import { CanvaIcon } from '../components/CanvaIcon';
import futsalImg from '../assets/projects/futsal-booking-system.jpeg';
import nepazuruImg from '../assets/projects/nepazuru-game.jpeg';
import hotelImg from '../assets/projects/hotel-booking.jpeg';
import taxiImg from '../assets/projects/taxi-booking.jpeg';
import ageWellImg from '../assets/projects/agewell.jpeg';
import gardenSewaImg from '../assets/projects/garden-sewa.jpeg';
import sriyogApp from '../assets/projects/sriyog-app.png';
import libraryMng from '../assets/projects/library-management.png';
import branding from '../assets/projects/branding.png';

export const HERO_METRICS = [
  { value: "-30%", label: "Query Latency", sub: "Database optimization" },
  { value: "+25%", label: "Engagement", sub: "UX & accessibility lift" },
  { value: "2+ Yrs", label: "Experience", sub: "Development & design" },
];

export const TECH_GROUPS = [
  {
    title: "Frontend",
    items: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML5 / CSS3", icon: SiHtml5, color: "#E34F26" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "#CBD5E1" },
      { name: "Java", icon: FaJava, color: "#F89820" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    title: "Mobile & Design",
    items: [
      { name: "Flutter", icon: SiFlutter, color: "#02569B" },
      { name: "Dart", icon: SiDart, color: "#0175C2" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "UI/UX Design", icon: TbUxCircle, color: "#A855F7" },
      { name: "Canva", icon: CanvaIcon, color: "#07B9CE" },
    ],
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Web Dev",
  "App Dev",
  "UI/UX",
  "Graphic Design",
];

export const PROJECTS = [
  {
    id: "library-management",
    title: "Library Management System",
    category: "Web Dev",
    role: "Lead Developer",
    description:
      "Full-stack cataloging, checkout, and resource tracking platform with 30% faster database queries.",
    tech: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    image: libraryMng,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "futsal-bookiing",
    title: "Futsal Booking System",
    category: "Web Dev",
    role: "Developer",
    description:
      "Responsive futsal booking platform built with mobile-first discovery, area filtering, pricing cards, and court reservation flows.",
    tech: ["React", "Node", "MongoDB", "Tailwind CSS"],
    image: futsalImg,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "nepazuru-game",
    title: "NePazuru Game",
    category: "Web Dev",
    role: "Developer & QA Manager",
    description:
      "Online jigsaw puzzle web game built with responsive UI and full-stack backend.",
    tech: ["Next.js", "MongoDB", "Node.js", "Express"],
    image: nepazuruImg,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking System",
    category: "Web Dev",
    role: "Developer",
    description:
      "Web-based platform for searching rooms, checking availability, and managing reservations.",
    tech: ["Java", "MySQL"],
    image: hotelImg,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "taxi-booking",
    title: "Taxi Booking System",
    category: "Web Dev",
    role: "Developer",
    description:
      "Ride booking and management system enabling users to schedule taxis and track trips.",
    tech: ["Python", "MySQL"],
    image: taxiImg,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "age-well",
    title: "Age Well",
    category: "App Dev",
    role: "Mobile Developer",
    description:
      "Elder-focused mobile app with health tracking, voice commands, and service booking.",
    tech: ["Flutter", "Dart", "Firebase"],
    image: ageWellImg,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "garden-sewa",
    title: "Garden Sewa Mobile App",
    category: "UI/UX",
    role: "UI/UX Designer",
    description:
      "End-to-end mobile UX flows, navigation, onboarding, dashboards, and roadmaps.",
    tech: ["Figma", "Design System", "Wireframes"],
    image: gardenSewaImg,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "sriyog-redesign",
    title: "SRIYOG App Redesign",
    category: "UI/UX",
    role: "UI/UX Designer",
    description:
      "Rebranding and mobile app redesign covering catalog browsing and profile flows.",
    tech: ["Figma", "Prototyping", "UI/UX"],
    image: sriyogApp,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "brand-identity",
    title: "Brand Identity & Visual Kits",
    category: "Graphic Design",
    role: "Graphic Designer",
    description:
      "Logos, social media kits, posters, and brand identity assets crafted for digital products.",
    tech: ["Branding", "Logo Design", "Typography"],
    image: branding,
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const EXPERIENCES = [
  {
    period: "Jul 2025 – Nov 2025",
    role: "UI/UX Designer",
    company: "SRIYOG Consulting",
    location: "Kamalpokhari, Kathmandu",
    bullets: [
      "Designed and prototyped core UI components, navigation, onboarding, dashboards, and forms in Figma for Garden Sewa.",
      "Led mobile app redesign and rebranding across catalog browsing, profile management, and task flows.",
      "Authored design documentation, sitemaps, and mobile roadmaps alongside engineering teams.",
    ],
    tech: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
  },
  {
    period: "Jun 2024 – Aug 2024",
    role: "Junior Software Developer",
    company: "PCPS College",
    location: "Imadol, Lalitpur",
    bullets: [
      "Led full-stack development of the Library Management System, cutting DB query response times by 30%.",
      "Migrated the PCPS College website from WordPress to a secure custom build, improving engagement by over 25%.",
    ],
    tech: ["React.js", "Tailwind CSS", "Laravel", "MySQL"],
  },
];

export const EDUCATION = [
  {
    period: "Jan 2023 – Feb 2026",
    degree: "BSc (Hons) in Computer Science & Software Engineering",
    institution:
      "Patan College for Professional Studies (University of Bedfordshire)",
    location: "Kupondole, Lalitpur",
  },
];

export const CONTACT_INFO = {
  email: "aavashlopchan@gmail.com",
  phone: "+977 9812211534",
  location: "Imadol, Lalitpur, Nepal",
  linkedin: "https://www.linkedin.com/in/aavash-tamang-131a0a2b5/",
  github: "https://github.com/",
};

export const FREELANCE_CATEGORIES = [
  {
    id: 'software-dev',
    track: 'Software Development',
    badge: 'Engineering',
    accent: 'cyan',
    description:
      'End-to-end builds or targeted engineering contracts—from responsive UIs to APIs and data layers.',
    categories: [
      {
        name: 'Web Development',
        detail: 'Full-stack web apps, booking flows, dashboards, and production deployments.',
        examples: 'Portals, admin panels, SSR/SPA apps',
      },
      {
        name: 'Front End',
        detail: 'Component-driven interfaces, responsive layouts, state management, and accessibility.',
        examples: 'React, Next.js, Tailwind CSS',
      },
      {
        name: 'Backend',
        detail: 'REST APIs, authentication, business logic, third-party integrations, and server rules.',
        examples: 'Node/Express, Laravel, service endpoints',
      },
      {
        name: 'Database',
        detail: 'Schema design, indexing, query tuning, migrations, and backup-safe data modeling.',
        examples: 'MySQL, MongoDB, Firebase',
      },
      {
        name: 'Mobile Apps',
        detail: 'Cross-platform mobile screens, offline-friendly flows, and store-ready builds.',
        examples: 'Flutter, Dart',
      },
    ],
  },
  {
    id: 'ui-ux',
    track: 'UI/UX',
    badge: 'Product Design',
    accent: 'indigo',
    description:
      'Structured product design from early discovery to developer-ready Figma systems.',
    categories: [
      {
        name: 'Design',
        detail: 'Visual hierarchy, typography systems, dark/light palettes, and responsive UI screens.',
        examples: 'Web & mobile UI kits',
      },
      {
        name: 'User Flow',
        detail: 'Onboarding paths, conversion funnels, edge states, and task-completion mapping.',
        examples: 'Journey maps, state flows',
      },
      {
        name: 'Wireframing',
        detail: 'Low- and mid-fidelity layout blueprints to validate structure before visual polish.',
        examples: 'IA grids, content hierarchy',
      },
      {
        name: 'Prototyping',
        detail: 'Clickable flows, micro-interactions, and stakeholder review builds.',
        examples: 'Figma interactive prototypes',
      },
      {
        name: 'Design Systems',
        detail: 'Reusable tokens, variants, auto-layout components, and dev handoff specs.',
        examples: 'Component libraries, style guides',
      },
    ],
  },
  {
    id: 'canva-graphics',
    track: 'Canva & Graphics',
    badge: 'Visual Collateral',
    accent: 'purple',
    description:
      'Fast, editable brand and marketing assets built for repeatable team use as well as print.',
    categories: [
      {
        name: 'Graphics',
        detail: 'Social carousels, launch visuals, pitch decks, and cohesive campaign sets.',
        examples: 'Instagram/LinkedIn kits, decks',
      },
      {
        name: 'Logo',
        detail: 'Primary marks, submarks, monograms, and clean lockups for digital and print.',
        examples: 'Wordmarks, icon variations',
      },
      {
        name: 'Menus',
        detail: 'Dine-in layouts, QR mobile menus, specials boards, and combo highlights.',
        examples: 'Cafes, restaurants, print PDFs',
      },
      {
        name: 'Poster',
        detail: 'Event flyers, promo sheets, and bold typographic prints sized for campaigns.',
        examples: 'A3/A4 print, story crops',
      },
      {
        name: 'Banners & Brand Kits',
        detail: 'Web hero banners, ad sizes, and reusable Canva brand templates.',
        examples: 'Storefronts, promos, templates',
      },
    ],
  },
];