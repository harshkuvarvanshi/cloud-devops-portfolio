import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { Sidebar, NavTab } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { SkillsList } from './pages/SkillsList';
import { SkillCategoryEdit } from './pages/SkillCategoryEdit';
import { ProjectsList } from './pages/ProjectsList';
import { ProjectEdit } from './pages/ProjectEdit';
import { ProfileSettings } from './pages/ProfileSettings';
import { ExperienceList } from './pages/ExperienceList';
import { CertificationsList } from './pages/CertificationsList';
import { ResumeManager } from './pages/ResumeManager';
import { Settings } from './pages/Settings';
import { ToastContainer, ToastMessage } from './components/ui/Toast';
import { 
  ProfileInfo, 
  SkillCategory, 
  ProjectEntry, 
  CertificationEntry, 
  ExperienceEntry, 
  DashboardStats 
} from './types';

export const App: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [currentTab, setCurrentTab] = useState<NavTab>('dashboard');

  // Sub-view state for editing
  const [editingCategory, setEditingCategory] = useState<SkillCategory | null>(null);
  const [isCategoryEditOpen, setIsCategoryEditOpen] = useState(false);

  const [editingProject, setEditingProject] = useState<ProjectEntry | null>(null);
  const [isProjectEditOpen, setIsProjectEditOpen] = useState(false);

  // Central Datasets
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [profile, setProfile] = useState<ProfileInfo | null>(null);
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([]);
  const [projects, setProjects] = useState<ProjectEntry[]>([]);
  const [certifications, setCertifications] = useState<CertificationEntry[]>([]);
  const [experiences, setExperiences] = useState<ExperienceEntry[]>([]);

  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Fetch all central data
  const loadAllData = async () => {
    setLoading(true);
    try {
      const [statsRes, profRes, skillsRes, projRes, certsRes, expRes] = await Promise.all([
        fetch('/api/stats').then((r) => r.json()).catch(() => null),
        fetch('/api/profile').then((r) => r.json()).catch(() => null),
        fetch('/api/skills').then((r) => r.json()).catch(() => null),
        fetch('/api/projects').then((r) => r.json()).catch(() => null),
        fetch('/api/certifications').then((r) => r.json()).catch(() => null),
        fetch('/api/experience').then((r) => r.json()).catch(() => null),
      ]);

      if (statsRes) setStats(statsRes);
      if (profRes) setProfile(profRes);
      if (skillsRes && skillsRes.skillCategories) {
        setSkillCategories(skillsRes.skillCategories);
      }
      if (projRes) setProjects(projRes);
      if (certsRes) setCertifications(certsRes);
      if (expRes) setExperiences(expRes);
    } catch (err) {
      console.error('Failed to load portfolio data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  // Handle Tab navigation
  const handleSelectTab = (tab: NavTab, subAction?: string) => {
    setCurrentTab(tab);
    if (tab === 'skills') {
      if (subAction === 'add') {
        setEditingCategory(null);
        setIsCategoryEditOpen(true);
      } else {
        setIsCategoryEditOpen(false);
      }
    } else if (tab === 'projects') {
      if (subAction === 'add') {
        setEditingProject(null);
        setIsProjectEditOpen(true);
      } else {
        setIsProjectEditOpen(false);
      }
    }
  };

  // Profile Save
  const handleSaveProfile = async (updated: ProfileInfo) => {
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (res.ok) {
        setProfile(updated);
        showToast('Profile updated & synchronized successfully!');
        loadAllData();
      } else {
        showToast('Failed to save profile changes.', 'error');
      }
    } catch {
      showToast('Network error while saving profile.', 'error');
    }
  };

  // Skill Category Save
  const handleSaveCategory = async (cat: SkillCategory) => {
    try {
      const res = await fetch('/api/skills/category', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cat),
      });
      if (res.ok) {
        showToast(`Category "${cat.title || cat.shortTitle}" saved!`);
        setIsCategoryEditOpen(false);
        loadAllData();
      } else {
        showToast('Failed to save skill category.', 'error');
      }
    } catch {
      showToast('Network error while saving category.', 'error');
    }
  };

  // Skill Category Delete
  const handleDeleteCategory = async (catId: string) => {
    try {
      const res = await fetch(`/api/skills/category/${catId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        showToast('Skill category removed successfully.');
        loadAllData();
      } else {
        showToast('Failed to delete category.', 'error');
      }
    } catch {
      showToast('Network error.', 'error');
    }
  };

  // Project Save
  const handleSaveProject = async (proj: ProjectEntry) => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(proj),
      });
      if (res.ok) {
        showToast(`Project "${proj.title}" saved successfully!`);
        setIsProjectEditOpen(false);
        loadAllData();
      } else {
        showToast('Failed to save project.', 'error');
      }
    } catch {
      showToast('Network error saving project.', 'error');
    }
  };

  // Project Delete
  const handleDeleteProject = async (slug: string) => {
    try {
      const res = await fetch(`/api/projects/${slug}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        showToast('Project deleted successfully.');
        loadAllData();
      } else {
        showToast('Failed to delete project.', 'error');
      }
    } catch {
      showToast('Network error.', 'error');
    }
  };

  // Certifications Save
  const handleSaveCertifications = async (certs: CertificationEntry[]) => {
    try {
      const res = await fetch('/api/certifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(certs),
      });
      if (res.ok) {
        setCertifications(certs);
        showToast('Certifications updated successfully!');
        loadAllData();
      } else {
        showToast('Failed to update certifications.', 'error');
      }
    } catch {
      showToast('Network error.', 'error');
    }
  };

  // Experience Save
  const handleSaveExperience = async (exp: ExperienceEntry[]) => {
    try {
      const res = await fetch('/api/experience', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(exp),
      });
      if (res.ok) {
        setExperiences(exp);
        showToast('Work experience updated successfully!');
        loadAllData();
      } else {
        showToast('Failed to update experience.', 'error');
      }
    } catch {
      showToast('Network error.', 'error');
    }
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => loadAllData()} />;
  }

  const getPageInfo = () => {
    switch (currentTab) {
      case 'dashboard':
        return {
          title: 'Dashboard',
          subtitle: 'Manage your portfolio content from one place.',
        };
      case 'profile':
        return {
          title: 'Profile',
          subtitle: 'Update your personal and portfolio information.',
        };
      case 'skills':
        return {
          title: isCategoryEditOpen ? 'Edit Category' : 'Skills & Tools',
          subtitle: 'Manage your skill categories and tools.',
        };
      case 'projects':
        return {
          title: isProjectEditOpen ? 'Edit Project' : 'Projects',
          subtitle: 'Manage your portfolio projects and case studies.',
        };
      case 'experience':
        return {
          title: 'Experience',
          subtitle: 'Update work history and engineering responsibilities.',
        };
      case 'certifications':
        return {
          title: 'Certifications',
          subtitle: 'Manage your verified cloud credentials.',
        };
      case 'resume':
        return {
          title: 'Resume',
          subtitle: 'Upload a new resume (PDF) and sync download paths.',
        };
      case 'settings':
        return {
          title: 'Settings',
          subtitle: 'Page title, description, branding and system status.',
        };
      default:
        return { title: 'Admin', subtitle: 'Portfolio management workspace' };
    }
  };

  const pageInfo = getPageInfo();

  return (
    <div className="min-h-screen bg-[#080d16] text-slate-100 flex">
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Left Sidebar */}
      <Sidebar currentTab={currentTab} onSelectTab={handleSelectTab} />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
          onRefresh={loadAllData}
          isRefreshing={loading}
        />

        <main className="flex-1 p-8 overflow-y-auto">
          {/* Dashboard */}
          {currentTab === 'dashboard' && (
            <Dashboard
              stats={stats}
              loading={loading}
              onNavigate={handleSelectTab}
            />
          )}

          {/* Profile */}
          {currentTab === 'profile' && (
            <ProfileSettings
              profile={profile}
              onSave={handleSaveProfile}
            />
          )}

          {/* Skills & Tools */}
          {currentTab === 'skills' && (
            isCategoryEditOpen ? (
              <SkillCategoryEdit
                category={editingCategory}
                onBack={() => setIsCategoryEditOpen(false)}
                onSave={handleSaveCategory}
              />
            ) : (
              <SkillsList
                categories={skillCategories}
                onAddCategory={() => {
                  setEditingCategory(null);
                  setIsCategoryEditOpen(true);
                }}
                onEditCategory={(cat) => {
                  setEditingCategory(cat);
                  setIsCategoryEditOpen(true);
                }}
                onDeleteCategory={handleDeleteCategory}
              />
            )
          )}

          {/* Projects */}
          {currentTab === 'projects' && (
            isProjectEditOpen ? (
              <ProjectEdit
                project={editingProject}
                onBack={() => setIsProjectEditOpen(false)}
                onSave={handleSaveProject}
              />
            ) : (
              <ProjectsList
                projects={projects}
                onAddProject={() => {
                  setEditingProject(null);
                  setIsProjectEditOpen(true);
                }}
                onEditProject={(p) => {
                  setEditingProject(p);
                  setIsProjectEditOpen(true);
                }}
                onDeleteProject={handleDeleteProject}
              />
            )
          )}

          {/* Experience */}
          {currentTab === 'experience' && (
            <ExperienceList
              experiences={experiences}
              onSave={handleSaveExperience}
            />
          )}

          {/* Certifications */}
          {currentTab === 'certifications' && (
            <CertificationsList
              certifications={certifications}
              onSave={handleSaveCertifications}
            />
          )}

          {/* Resume */}
          {currentTab === 'resume' && (
            <ResumeManager
              resumePath={profile?.resumePath || '/resume.pdf'}
              onUploadSuccess={(url) => {
                if (profile) {
                  handleSaveProfile({ ...profile, resumePath: url });
                }
              }}
            />
          )}

          {/* Settings */}
          {currentTab === 'settings' && (
            <Settings stats={stats} onRefreshData={loadAllData} />
          )}
        </main>
      </div>
    </div>
  );
};
