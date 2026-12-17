import { status } from './status';

export const site = {
  name: 'Vinuga Kisath',
  wordmark: 'VINUGA',
  title: 'Vinuga Kisath — Cybersecurity & Networking',
  description:
    'I’m Vinuga, a cybersecurity and network intern studying Network Technology & Cyber Security in Sri Lanka.',
  url: 'https://www.vinugakisath.site/',
  location: 'Colombo, Sri Lanka',
} as const;

export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'notes', label: 'Notes' },
  { id: 'contact', label: 'Contact' },
] as const;

export const experience = status.currentRole;
export const education = status.education;

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  repo?: string;
  demo?: string;
}

export const projects: readonly ProjectItem[] = [
  {
    id: 'powernet-site',
    title: 'Powernet corporate website',
    category: 'Company website',
    description:
      'I built the company website with Astro and Keystatic, using Git-backed content and a staging workflow before publication.',
    technologies: ['Astro', 'Keystatic', 'TypeScript'],
    demo: 'https://powernet.lk',
  },
  {
    id: 'personal-site',
    title: 'This portfolio',
    category: 'Personal site',
    description:
      'A small Astro and TypeScript site for my work, interests, and current focus. Its public repository contains the implementation.',
    technologies: ['Astro', 'TypeScript', 'CSS'],
    repo: 'https://github.com/Vinuga530/personal_site',
  },
  {
    id: 'slt-usage-meter',
    title: 'SLT Usage Meter',
    category: 'Public fork',
    description:
      'A browser extension for viewing SLT Fiber usage from an existing MySLT session. This is my public fork of the project by Soap612.',
    technologies: ['JavaScript', 'Browser extension'],
    repo: 'https://github.com/Vinuga530/slt_usage_meter',
  },
] as const;

export const interestGroups = [
  {
    title: 'Networking & infrastructure',
    topics: ['Networks', 'Infrastructure'],
  },
  {
    title: 'Cybersecurity',
    topics: ['Network security', 'Security principles'],
  },
  {
    title: 'Linux & systems',
    topics: ['Linux', 'Operating systems'],
  },
  {
    title: 'Software & web development',
    topics: ['Programming', 'Web development'],
  },
] as const;

interface Contact {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export const contacts: readonly Contact[] = [
  {
    label: 'Email',
    value: 'vkisath2@gmail.com',
    href: 'mailto:vkisath2@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/Vinuga530',
    href: 'https://github.com/Vinuga530',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/vinugakisath',
    href: 'https://www.linkedin.com/in/vinugakisath/',
    external: true,
  },
] as const;
