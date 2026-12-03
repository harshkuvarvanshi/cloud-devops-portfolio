import {
  ProfileInfo,
  SkillCategory,
  ProjectEntry,
  CertificationEntry,
  ExperienceEntry,
  DashboardStats,
} from '../types';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  const payload = (await response.json().catch(() => ({}))) as ApiEnvelope<T> & T;

  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.message || `Request failed (${response.status})`);
  }

  return payload.data !== undefined ? payload.data : (payload as T);
}

function jsonOptions(method: 'POST' | 'PUT', body: unknown): RequestInit {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  token: string;
  user: {
    name: string;
    email: string;
    role: string;
    avatar: string;
  };
}

export async function loginAdmin(email: string, password: string): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, jsonOptions('POST', { email, password }));
  const payload = (await response.json().catch(() => ({}))) as LoginResponse;

  if (!response.ok || !payload.success) {
    throw new Error(payload.message || 'Invalid email or password');
  }

  return payload;
}

export function getStats(): Promise<DashboardStats> {
  return request<DashboardStats>('/stats');
}

export function getProfile(): Promise<ProfileInfo> {
  return request<ProfileInfo>('/profile');
}

export function updateProfile(profileData: ProfileInfo): Promise<ProfileInfo> {
  return request<ProfileInfo>('/profile', jsonOptions('PUT', profileData));
}

export interface SkillsDataset {
  skillCategories: SkillCategory[];
  popularTools?: unknown[];
}

export function getSkills(): Promise<SkillsDataset> {
  return request<SkillsDataset>('/skills');
}

export function saveSkillCategory(category: SkillCategory): Promise<SkillsDataset> {
  return request<SkillsDataset>('/skills/category', jsonOptions('POST', category));
}

export function deleteSkillCategory(categoryId: string): Promise<SkillsDataset> {
  return request<SkillsDataset>(`/skills/category/${encodeURIComponent(categoryId)}`, {
    method: 'DELETE',
  });
}

export function getProjects(): Promise<ProjectEntry[]> {
  return request<ProjectEntry[]>('/projects');
}

export function saveProject(project: ProjectEntry): Promise<ProjectEntry> {
  return request<ProjectEntry>('/projects', jsonOptions('POST', project));
}

export function deleteProject(slug: string): Promise<ProjectEntry> {
  return request<ProjectEntry>(`/projects/${encodeURIComponent(slug)}`, {
    method: 'DELETE',
  });
}

export function getCertifications(): Promise<CertificationEntry[]> {
  return request<CertificationEntry[]>('/certifications');
}

export function updateCertifications(certs: CertificationEntry[]): Promise<CertificationEntry[]> {
  return request<CertificationEntry[]>('/certifications', jsonOptions('PUT', certs));
}

export function getExperience(): Promise<ExperienceEntry[]> {
  return request<ExperienceEntry[]>('/experience');
}

export function updateExperience(experience: ExperienceEntry[]): Promise<ExperienceEntry[]> {
  return request<ExperienceEntry[]>('/experience', jsonOptions('PUT', experience));
}

export interface UploadResponse {
  success: boolean;
  url: string;
  filename: string;
  message?: string;
}

export async function uploadFile(
  file: File,
  fieldName: 'file' | 'resume' = 'file'
): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append(fieldName, file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  });
  const payload = (await response.json().catch(() => ({}))) as UploadResponse;

  if (!response.ok || !payload.success) {
    throw new Error(payload.message || `Upload failed (${response.status})`);
  }

  return payload;
}
