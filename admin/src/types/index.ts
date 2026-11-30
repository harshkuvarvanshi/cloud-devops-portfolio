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

export interface SkillTool {
  id: string;
  name: string;
  fullName: string;
  shortDesc: string;
  serviceRole: string;
  icon: string;
  overview: string;
  whatIveDone: string[];
  keyConcepts?: string[];
  matchKeys?: string[];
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
  stats?: {
    value: string;
    label: string;
  }[];
  groups: ServiceGroup[];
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
  status?: 'Published' | 'Draft';
  updatedAt?: string;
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

export interface ActivityItem {
  id: string;
  action: string;
  detail: string;
  timestamp: number;
  type: 'skills' | 'projects' | 'profile' | 'certifications' | 'experience' | 'upload';
}

export interface DashboardStats {
  categoriesCount: number;
  toolsCount: number;
  projectsCount: number;
  certificationsCount: number;
  experienceCount: number;
  lastUpdated: number;
  recentChanges: ActivityItem[];
}
