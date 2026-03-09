import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ResumeData, ModuleType, PersonalInfo } from '@/types/resume';

interface ResumeState {
  resumeData: ResumeData;
  activeModuleId: ModuleType;
  setActiveModuleId: (id: ModuleType) => void;
  updateResumeData: (data: Partial<ResumeData>) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addSectionItem: <K extends keyof ResumeData>(section: K, item: ResumeData[K] extends (infer T)[] ? T : never) => void;
  updateSectionItem: <K extends keyof ResumeData>(section: K, index: number, item: Partial<ResumeData[K] extends (infer T)[] ? T : never>) => void;
  removeSectionItem: (section: keyof ResumeData, index: number) => void;
}

const initialData: ResumeData = {
  mode: 'internship',
  templateId: 'modern-1',
  style: {
    themeColor: '#007AFF',
    layout: 'classic',
    fontFamily: 'sans',
    sectionStyle: 'modern',
    hasSectionUnderline: true,
    spacing: 'normal',
    avatarShape: 'circle',
  },
  personalInfo: {
    name: '',
    phone: '',
    email: '',
    location: '',
  },
  education: [],
  internshipExperiences: [],
  researchExperiences: [],
  projectExperiences: [],
  clubActivities: [],
  campusExperiences: [],
  skills: [],
  awards: [],
  enabledModules: ['personalInfo', 'summary', 'education', 'internship', 'projects', 'skills', 'awards'],
  customSections: [],
};

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      resumeData: initialData,
      activeModuleId: 'personalInfo',
      
      setActiveModuleId: (id) => set({ activeModuleId: id }),
      
      updateResumeData: (data) => 
        set((state) => ({
          resumeData: { ...state.resumeData, ...data },
        })),

      updatePersonalInfo: (info) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personalInfo: { ...state.resumeData.personalInfo, ...info },
          },
        })),

      addSectionItem: (section, item) =>
        set((state) => {
          const currentSection = state.resumeData[section];
          if (!Array.isArray(currentSection)) return state;
          return {
            resumeData: {
              ...state.resumeData,
              [section]: [...currentSection, item],
            },
          };
        }),

      updateSectionItem: (section, index, item) =>
        set((state) => {
          const currentSection = state.resumeData[section];
          if (!Array.isArray(currentSection)) return state;
          const newSection = [...currentSection];
          newSection[index] = { ...newSection[index], ...item };
          return {
            resumeData: {
              ...state.resumeData,
              [section]: newSection,
            },
          };
        }),

      removeSectionItem: (section, index) =>
        set((state) => {
          const currentSection = state.resumeData[section];
          if (!Array.isArray(currentSection)) return state;
          return {
            resumeData: {
              ...state.resumeData,
              [section]: currentSection.filter((_, i) => i !== index),
            },
          };
        }),
    }),
    {
      name: 'campus-pro-resume-storage',
    }
  )
);
