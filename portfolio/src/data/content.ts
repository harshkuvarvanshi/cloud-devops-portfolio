import profileData from './profile.json';
import skillsData from './skills.json';
import projectsData from './projects.json';
import certificationsData from './certifications.json';
import experienceData from './experience.json';

export interface ProfileInfo {
  brandName: string;
  initials: string;
  siteTitle: string;
  siteDescription: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  subheadline: string;
  bio: string[];
  stats: {
    value: string;
    label: string;
  }[];
  metaCards: {
    label: string;
    value: string;
  }[];
  pipelineFile: string;
  pipelineSteps: {
    name: string;
    status: string;
    duration: string;
  }[];
  resumePath: string;
  contact: {
    availabilityBadge: string;
    availabilityText: string;
    email: string;
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    linkedinHandle: string;
  };
  footerTagline: string;
}

export interface SocialLink {
  name: string;
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail';
}

export interface SkillTool {
  id: string;
  name: string;
  fullName: string;
  shortDesc: string;
  serviceRole: string;
  icon: string;
  overview: string;
  whatIveDone: string[];
  keyConcepts: string[];
  matchKeys: string[];
}

export interface ServiceGroup {
  id: string;
  title: string;
  filterLabel: string;
  subtitle: string;
  tools: SkillTool[];
}

export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  description: string;
  icon: string;
  projectCategoryFilter?: string;
  projectFilterLabel: string;
  stats: {
    value: string;
    label: string;
  }[];
  groups: ServiceGroup[];
}

export interface PopularToolLink {
  categoryId: string;
  toolId: string;
  label: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectSectionItem {
  label?: string;
  text: string;
}

export interface ProjectSection {
  heading: string;
  paragraphs?: string[];
  listStyle?: string;
  items?: ProjectSectionItem[];
}

export interface ProjectEntry {
  slug: string;
  title: string;
  summary: string;
  category: string[];
  tags: string[];
  tools: string[];
  featured: boolean;
  order: number;
  architectureImage?: string;
  repoUrl?: string;
  liveUrl?: string;
  metrics?: ProjectMetric[];
  sections: ProjectSection[];
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  code: string;
  status: string;
  credentialUrl?: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const profile: ProfileInfo = profileData;

export const socials: SocialLink[] = [
  {
    name: 'GitHub',
    label: 'GitHub',
    href: profile.contact.githubUrl,
    handle: profile.contact.githubHandle,
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    label: 'LinkedIn',
    href: profile.contact.linkedinUrl,
    handle: profile.contact.linkedinHandle,
    icon: 'linkedin',
  },
  {
    name: 'Email',
    label: 'Email',
    href: `mailto:${profile.contact.email}`,
    handle: profile.contact.email,
    icon: 'mail',
  },
];

export const skillCategories: SkillCategory[] = skillsData.skillCategories;
export const popularTools: PopularToolLink[] = skillsData.popularTools;

export const projects: ProjectEntry[] = [...projectsData].sort(
  (a, b) => (a.order ?? 99) - (b.order ?? 99)
);

export const certifications: CertificationEntry[] = certificationsData;
export const experiences: ExperienceEntry[] = experienceData;

export function getCategoryBySlug(slug: string): SkillCategory | undefined {
  return skillCategories.find((cat) => cat.id === slug);
}

export function getTotalToolCount(category: SkillCategory): number {
  return category.groups.reduce((sum, group) => sum + group.tools.length, 0);
}

export function getProjectFilterCategories(): string[] {
  const unique = new Set<string>();
  for (const project of projects) {
    for (const cat of project.category) {
      unique.add(cat);
    }
  }
  return ['All', ...Array.from(unique)];
}

export function splitInlineCode(text: string): { text: string; isCode: boolean }[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts
    .filter((part) => part.length > 0)
    .map((part) =>
      part.startsWith('`') && part.endsWith('`') && part.length > 2
        ? { text: part.slice(1, -1), isCode: true }
        : { text: part, isCode: false }
    );
}
