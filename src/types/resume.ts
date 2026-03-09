export type ResumeMode = 'academic' | 'fresh_graduate' | 'internship';

/**
 * 个人信息数据结构
 */
export interface PersonalInfo {
  name: string;
  avatar?: string;
  birthDate?: string;
  showBirthDate?: boolean;
  age?: number;
  phone: string;
  studentId?: string;
  showStudentId?: boolean;
  email: string;
  nativePlace?: string;
  showNativePlace?: boolean;
  politicalStatus?: string;
  showPoliticalStatus?: boolean;
  infoOrder?: string[];
  customFields?: {
    id: string;
    label: string;
    value: string;
    show: boolean;
  }[];
  location?: string;
  expectedSalary?: string;
}

/**
 * 教育背景数据结构
 */
export interface Education {
  school: string;
  college?: string;
  major: string;
  studentId?: string;
  degree: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  gpaRanking?: string;
  englishLevel?: string;
  relevantCourses?: string[];
}

/**
 * 通用的经历项数据结构 (用于科研、项目、社团等)
 */
export interface ExperienceItem {
  id: string;
  name: string;
  role: string;
  subTitle?: string;
  keyFocus?: string;
  location?: string;
  startDate: string;
  endDate: string;
  description: string[];
  mode?: 'experimental' | 'algorithmic' | 'engineering' | 'data' | 'theoretical';
  star?: {
    situation: string;
    task?: string;
    action: string;
    result: string;
    narrativeType?: 'classic' | 'result_first' | 'action_driven';
    metric?: string;
  };
  highlights?: {
    topic: string;
    content?: string;
    coreValue?: string;
    action?: string;
    result?: string;
  }[];
}

/**
 * 技能项数据结构
 */
export interface SkillDetailItem {
  point: string;
  evidence?: string;
}

export interface SkillItem {
  name: string;
  level?: string;
  tags?: string[];
  description?: string;
  details?: SkillDetailItem[];
}

/**
 * 荣誉奖项数据结构
 */
export interface AwardItem {
  name: string;
  level?: string;
  date: string;
  description?: string;
}

/**
 * 样式配置接口
 */
export interface ResumeStyle {
  themeColor: string;
  layout: 'classic' | 'sidebar';
  fontFamily: 'sans' | 'serif' | 'mono';
  sectionStyle: 'none' | 'center-line' | 'block' | 'flag' | 'left-bar' | 'modern';
  titleWidth?: number;
  hasSectionUnderline: boolean;
  spacing: 'compact' | 'normal' | 'loose';
  avatarShape: 'circle' | 'square' | 'rounded' | 'none';
}

/**
 * 自定义板块数据结构
 */
export interface CustomSectionItem {
  id: string;
  title: string;
  date: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: CustomSectionItem[];
}

/**
 * 学术AI助手数据结构
 */
export interface AcademicAI {
  major: string;
  keywords: string[];
  targetUniversity: string;
  targetMajor: string;
  targetSupervisor?: string;
  customPrompt?: string;
  analysisResult?: {
    supervisorIntro: string;
    supervisorLink: string;
    recentPublications: string[];
    preferences: string[];
  };
}

/**
 * 就业助手数据结构
 */
export interface EmploymentAI {
  targetRole: string;
  targetCity: string;
  intentKeywords: string[];
  jdAnalysis?: {
    score: number;
    missingSkills: string[];
    advice: string;
    matchDetails: {
      skillMatch: number;
      expMatch: number;
      eduMatch: number;
    };
  } | null;
}

/**
 * 整个简历的根数据结构
 */
export interface ResumeData {
  mode: ResumeMode;
  templateId: string;
  style: ResumeStyle;
  personalInfo: PersonalInfo;
  summary?: string;
  academicAI?: AcademicAI;
  employmentAI?: EmploymentAI;
  education: Education[];
  internshipExperiences: ExperienceItem[];
  researchExperiences: ExperienceItem[];
  projectExperiences: ExperienceItem[];
  clubActivities: ExperienceItem[];
  campusExperiences: ExperienceItem[];
  skills: SkillItem[];
  awards: AwardItem[];
  enabledModules: ModuleType[];
  customSections: CustomSection[];
}

/**
 * 模块枚举，用于标识当前正在编辑哪一部分
 */
export type ModuleType =
  | 'personalInfo'
  | 'summary'
  | 'academicAI'
  | 'employment'
  | 'education'
  | 'internship'
  | 'research'
  | 'projects'
  | 'awards'
  | 'clubs'
  | 'campus'
  | 'skills'
  | 'custom'
  | 'style';
