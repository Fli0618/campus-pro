import { ModuleType } from '@/types/resume';
import { ElementType } from 'react';
import {
  User,
  GraduationCap,
  Briefcase,
  FlaskConical,
  Trophy,
  Users,
  Zap,
  PlusSquare,
  School,
  BrainCircuit,
  Target,
  Wrench,
  Palette,
  FolderGit2
} from 'lucide-react';

export interface ModuleConfig {
  id: ModuleType;
  title: string;
  category: 'Personal' | 'Experience' | 'Impact' | 'Others';
  description: string;
  icon: ElementType;
}

export const RESUME_MODULES: ModuleConfig[] = [
  {
    id: 'personalInfo',
    title: '基本信息',
    category: 'Personal',
    description: '姓名、联系方式与证件照',
    icon: User
  },
  {
    id: 'summary',
    title: '自我评价',
    category: 'Personal',
    description: '核心优势、职业目标与总结',
    icon: Zap
  },
  {
    id: 'education',
    title: '教育背景',
    category: 'Personal',
    description: '学校、专业、绩点与相关课程',
    icon: GraduationCap
  },
  {
    id: 'academicAI',
    title: '学术/升学助手',
    category: 'Others',
    description: '针对申研、申博的 AI 策略建议',
    icon: BrainCircuit
  },
  {
    id: 'employment',
    title: '求职/就业助手',
    category: 'Others',
    description: 'JD 匹配分析与求职雷达',
    icon: Target
  },
  {
    id: 'internship',
    title: '实习经历',
    category: 'Experience',
    description: '专业相关的名企或机构实习',
    icon: Briefcase
  },
  {
    id: 'research',
    title: '科研经历',
    category: 'Experience',
    description: '实验室项目、论文发表与专利',
    icon: FlaskConical
  },
  {
    id: 'projects',
    title: '项目经历',
    category: 'Impact',
    description: '课外作品、竞赛项目与技术开发',
    icon: FolderGit2
  },
  {
    id: 'awards',
    title: '荣誉奖项',
    category: 'Impact',
    description: '奖学金、竞赛名次与荣誉称号',
    icon: Trophy
  },
  {
    id: 'clubs',
    title: '社团组织',
    category: 'Impact',
    description: '学生会、社团干事与公益活动',
    icon: Users
  },
  {
    id: 'campus',
    title: '校园经历',
    category: 'Impact',
    description: '校园活动、志愿者与干部经历',
    icon: School
  },
  {
    id: 'skills',
    title: '技能特长',
    category: 'Others',
    description: '技术栈、工具、语言与软技能',
    icon: Wrench
  },
  {
    id: 'custom',
    title: '自定义板块',
    category: 'Others',
    description: '添加任何您想展示的独特内容',
    icon: PlusSquare
  },
  {
    id: 'style',
    title: '全局样式',
    category: 'Others',
    description: '主题颜色、字体、间距与布局',
    icon: Palette
  },
];
