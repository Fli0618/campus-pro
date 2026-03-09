"use client";

import React, { useState, useEffect } from "react";
import { useResumeStore } from "@/store/use-resume-store";
import { RESUME_MODULES } from "@/config/resume-modules";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  ArrowLeft,
  Send,
  Wand2,
  ChevronRight,
  Eye,
  History,
  RotateCcw,
  RotateCw,
  Save,
  Stethoscope,
  PenTool,
  MessageSquareText,
  X,
  FileDown,
  Settings
} from "lucide-react";
import Link from "next/link";

import { PersonalInfoForm } from "@/features/editor/components/PersonalInfoForm";
import { ExperienceForm } from "@/features/editor/components/ExperienceForm";
import { EducationForm } from "@/features/editor/components/EducationForm";
import { SkillsForm } from "@/features/editor/components/SkillsForm";
import { SummaryForm } from "@/features/editor/components/SummaryForm";
import { AwardsForm } from "@/features/editor/components/AwardsForm";
import { useSyncResume } from "@/features/editor/hooks/use-sync-resume";
import { Button } from "@/components/ui/button";
import { ExperienceItem } from "@/types/resume";

export default function EditorPage() {
  const { activeModuleId, resumeData } = useResumeStore();
  const [aiMessage, setAiMessage] = useState("");
  const [showAiPanel, setShowAiPanel] = useState(true);
  const [scale, setScale] = useState(0.8);

  // 智能缩放逻辑：确保 A4 纸完美契合视口
  useEffect(() => {
    const calculateScale = () => {
      const vh = window.innerHeight;
      const headerHeight = 56; 
      const padding = 64; 
      const availableHeight = vh - headerHeight - padding;
      const a4Height = 1122; 
      const newScale = Math.min(Math.max(availableHeight / a4Height, 0.4), 1.1);
      setScale(newScale);
    };

    calculateScale();
    window.addEventListener("resize", calculateScale);
    return () => window.removeEventListener("resize", calculateScale);
  }, []);

  useSyncResume();

  const activeModule = RESUME_MODULES.find((m) => m.id === activeModuleId);

  const renderActiveForm = () => {
    switch (activeModuleId) {
      case "personalInfo": return <PersonalInfoForm />;
      case "summary": return <SummaryForm />;
      case "education": return <EducationForm />;
      case "skills": return <SkillsForm />;
      case "internship": return <ExperienceForm type="internship" title="实习经历" />;
      case "research": return <ExperienceForm type="research" title="科研经历" />;
      case "projects": return <ExperienceForm type="projects" title="项目经历" />;
      case "awards": return <AwardsForm />;
      case "clubs": return <ExperienceForm type="clubs" title="社团组织" />;
      case "campus": return <ExperienceForm type="campus" title="校园经历" />;
      default: return null;
    }
  };

  const quickActions = [
    { label: "全篇诊断", icon: Stethoscope, color: "text-[#007AFF]", bg: "bg-[#007AFF]/5", desc: "精准定位简历弱点" },
    { label: "AI 润色", icon: PenTool, color: "text-[#34C759]", bg: "bg-[#34C759]/5", desc: "提升表达专业度" },
    { label: "一键生成", icon: Wand2, color: "text-[#AF52DE]", bg: "bg-[#AF52DE]/5", desc: "基于背景填充内容" },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F7F6F2]">
      {/* 1. 顶部导航栏 - 高级毛玻璃 */}
      <header className="absolute top-0 left-0 right-0 h-14 bg-white/70 backdrop-blur-xl border-b border-black/[0.03] flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-[#1D1D1F] flex items-center justify-center shadow-lg shadow-black/10">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-sm font-black tracking-tighter text-[#1D1D1F]">Campus AI</span>
          </div>
          <div className="h-4 w-px bg-black/[0.05]" />
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black uppercase bg-black/[0.03] px-2 py-1 rounded text-gray-500">
              {resumeData.personalInfo.name || "未命名简历"}
            </span>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400">
              <div className="h-1.5 w-1.5 rounded-full bg-[#34C759] animate-pulse" />
              云端实时同步
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-black/[0.03] rounded-xl p-1 mr-4">
            <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg transition-all text-gray-400 hover:text-[#1D1D1F]"><RotateCcw className="h-4 w-4" /></button>
            <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg transition-all text-gray-400 hover:text-[#1D1D1F]"><RotateCw className="h-4 w-4" /></button>
            <div className="w-px h-3 bg-black/[0.05] mx-1" />
            <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg transition-all text-gray-400 hover:text-[#1D1D1F]"><History className="h-4 w-4" /></button>
          </div>
          <Button variant="ghost" size="sm" className="font-black text-[11px] gap-2 text-gray-600 active:scale-[0.98]">
            <FileDown className="h-4 w-4" /> 导出 PDF
          </Button>
          <Button size="sm" className="bg-[#1D1D1F] hover:bg-black text-white font-black text-[11px] gap-2 shadow-xl rounded-xl px-5 active:scale-[0.98]">
            <Save className="h-4 w-4" /> 保存
          </Button>
        </div>
      </header>

      {/* 2. 左侧：编辑区 */}
      <aside className="w-[400px] mt-14 border-r border-black/[0.03] bg-white flex flex-col shadow-sm z-20 overflow-hidden text-left">
        <div className="flex border-b border-black/[0.02] bg-gray-50/50 p-1.5">
          <button className="flex-1 py-2 text-[10px] font-black rounded-xl transition-all bg-white shadow-sm text-[#1D1D1F] uppercase tracking-widest">内容编辑</button>
          <button className="flex-1 py-2 text-[10px] font-bold rounded-xl transition-all text-gray-400 hover:text-gray-600 uppercase tracking-widest">排版设计</button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="mb-10 flex items-center justify-between">
            <Link href="/" className="p-2 hover:bg-gray-50 rounded-xl transition-colors group">
              <ArrowLeft className="h-4 w-4 text-gray-300 group-hover:text-gray-900" />
            </Link>
            <div className="px-3 py-1.5 rounded-full bg-black/[0.03] text-gray-500 text-[9px] font-black tracking-widest uppercase">
              Section: {activeModule?.title}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="h-10 w-10 rounded-2xl bg-black/[0.03] flex items-center justify-center">
                {activeModule && <activeModule.icon className="h-5 w-5 text-[#1D1D1F]" />}
              </div>
              <div>
                <h2 className="text-sm font-black text-[#1D1D1F] tracking-tight">{activeModule?.title}</h2>
                <p className="text-[10px] text-gray-400 font-bold mt-0.5">{activeModule?.description}</p>
              </div>
            </div>
            <div className="h-px bg-black/[0.02]" />
            {renderActiveForm()}
          </div>
        </div>
      </aside>

      {/* 3. 中间：A4 画布 - 锁定视口 */}
      <main className="flex-1 mt-14 flex flex-col min-w-0 bg-[#F7F6F2] relative overflow-hidden">
        <div className="flex-1 overflow-hidden p-8 flex flex-col items-center justify-start">
          <motion.div 
            animate={{ scale }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ transformOrigin: "top center" }}
            className="w-[210mm] min-h-[297mm] bg-white shadow-[0_0_80px_rgba(0,0,0,0.04)] rounded-sm p-16 relative"
          >
            {/* 页面设置悬浮钮 */}
            <div className="absolute top-4 right-4">
              <button className="p-2 rounded-xl bg-gray-50/50 text-gray-300 hover:text-[#007AFF] transition-colors" title="页面设置"><Settings className="h-4 w-4" /></button>
            </div>

            <div className="flex flex-col gap-6 text-left">
              {/* Header */}
              <div className="flex flex-col items-center text-center border-b-2 border-[#1D1D1F] pb-6 gap-3">
                <h2 className="text-3xl font-black tracking-tight text-[#1D1D1F] uppercase">
                  {resumeData.personalInfo.name || "您的姓名"}
                </h2>
                <div className="flex flex-wrap justify-center items-center gap-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                  {resumeData.personalInfo.phone && <span>{resumeData.personalInfo.phone}</span>}
                  {resumeData.personalInfo.email && (
                    <>
                      <div className="h-1 w-1 rounded-full bg-gray-300" />
                      <span>{resumeData.personalInfo.email}</span>
                    </>
                  )}
                  {resumeData.personalInfo.location && (
                    <>
                      <div className="h-1 w-1 rounded-full bg-gray-300" />
                      <span>{resumeData.personalInfo.location}</span>
                    </>
                  )}
                </div>
              </div>

              {/* 全量内容渲染引擎 */}
              <div className="flex flex-col gap-6">
                {/* 自我评价 */}
                {resumeData.summary && (
                  <section className="space-y-2">
                    <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#1D1D1F] border-b border-black/[0.05] pb-1.5 mb-2">自我评价 / Summary</h3>
                    <p className="text-[11px] text-gray-600 leading-relaxed font-medium text-justify">{resumeData.summary}</p>
                  </section>
                )}

                {/* 教育板块 */}
                {resumeData.education.length > 0 && (
                  <section className="space-y-3">
                    <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#1D1D1F] border-b border-black/[0.05] pb-1.5 mb-2">教育背景 / Education</h3>
                    {resumeData.education.map((edu, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between items-baseline font-black text-sm text-[#1D1D1F]">
                          <span>{edu.school}</span>
                          <span className="text-[10px] text-gray-400 font-bold">{edu.startDate} - {edu.endDate}</span>
                        </div>
                        <div className="flex justify-between items-baseline text-[11px] font-bold text-gray-500 italic">
                          <span>{edu.major} • {edu.degree}</span>
                          {edu.gpa && <span className="not-italic">GPA: {edu.gpa}</span>}
                        </div>
                      </div>
                    ))}
                  </section>
                )}

                {/* 经历板块 - 循环渲染所有业务经历 */}
                {[
                  { title: "实习经历 / Internships", data: resumeData.internshipExperiences },
                  { title: "科研经历 / Research", data: resumeData.researchExperiences },
                  { title: "项目经历 / Projects", data: resumeData.projectExperiences },
                  { title: "社团组织 / Clubs & Leadership", data: resumeData.clubActivities },
                  { title: "校园经历 / Campus Activities", data: resumeData.campusExperiences },
                ].map((sec) => sec.data.length > 0 && (
                  <section key={sec.title} className="space-y-4">
                    <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#1D1D1F] border-b border-black/[0.05] pb-1.5 mb-2">{sec.title}</h3>
                    {sec.data.map((exp: ExperienceItem) => (
                      <div key={exp.id} className="space-y-1.5">
                        <div className="flex justify-between items-baseline font-black text-sm text-[#1D1D1F]">
                          <span>{exp.name}</span>
                          <span className="text-[10px] text-gray-400 font-bold">{exp.startDate} - {exp.endDate}</span>
                        </div>
                        <div className="text-[11px] font-bold text-gray-500 italic mb-1">{exp.role}</div>
                        <ul className="list-disc ml-4 space-y-1">
                          {exp.description.map((p: string, j: number) => (
                            <li key={j} className="text-[11px] text-gray-600 leading-relaxed font-medium text-justify">{p}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </section>
                ))}

                {/* 荣誉奖项 */}
                {resumeData.awards.length > 0 && (
                  <section className="space-y-3">
                    <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#1D1D1F] border-b border-black/[0.05] pb-1.5 mb-2">荣誉奖项 / Awards</h3>
                    <div className="space-y-1.5">
                      {resumeData.awards.map((award, i) => (
                        <div key={i} className="flex justify-between items-baseline">
                          <span className="text-[11px] font-bold text-[#1D1D1F]">{award.name}</span>
                          <span className="text-[10px] text-gray-400 font-bold">{award.date}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 技能清单 */}
                {resumeData.skills.length > 0 && (
                  <section className="space-y-3">
                    <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#1D1D1F] border-b border-black/[0.05] pb-1.5 mb-2">技能特长 / Skills</h3>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {resumeData.skills.map((skill, i) => (
                        <div key={i} className="flex items-baseline gap-2">
                          <span className="text-[11px] font-black text-gray-800">{skill.name}:</span>
                          <span className="text-[11px] text-gray-600 font-medium">{skill.level}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 空状态占位 */}
                {resumeData.education.length === 0 && 
                 resumeData.internshipExperiences.length === 0 && 
                 resumeData.projectExperiences.length === 0 && (
                  <div className="py-24 flex flex-col items-center justify-center opacity-[0.03] select-none pointer-events-none grayscale">
                    <Sparkles className="h-32 w-32 mb-6" />
                    <p className="text-3xl font-black tracking-[0.8em]">CAMPUS PRO</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 缩放工具条 - 悬浮胶囊 */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-xl border border-black/[0.03] shadow-2xl rounded-2xl px-5 py-2.5 flex items-center gap-6 z-30">
          <div className="flex items-center gap-4 text-[10px] font-black text-gray-400">
            <button onClick={() => setScale(s => Math.max(s - 0.1, 0.4))} className="hover:text-[#007AFF] transition-all">-</button>
            <span className="min-w-[40px] text-center text-[#1D1D1F]">{Math.round(scale * 100)}%</span>
            <button onClick={() => setScale(s => Math.min(s + 0.1, 1.2))} className="hover:text-[#007AFF] transition-all">+</button>
          </div>
          <div className="h-3 w-px bg-black/[0.05]" />
          <button className="text-gray-400 hover:text-[#1D1D1F] transition-colors" title="全屏预览"><Eye className="h-4 w-4" /></button>
        </div>
      </main>

      {/* 4. 右侧 AI 助手 - 侧边面板 */}
      <aside className={cn(
        "bg-white mt-14 border-l border-black/[0.03] flex flex-col transition-all duration-500 shadow-sm text-left",
        showAiPanel ? "w-[360px]" : "w-0"
      )}>
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-black/[0.02] flex items-center justify-between bg-gray-50/30">
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-lg bg-[#34C759]/10 flex items-center justify-center">
                <Wand2 className="h-4 w-4 text-[#34C759]" />
              </div>
              <span className="text-xs font-black tracking-tight text-[#1D1D1F]">AI 智能助教</span>
            </div>
            <button onClick={() => setShowAiPanel(false)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="h-4 w-4 text-gray-300" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
            {/* AI 引导卡片 */}
            <div className="flex flex-col items-center text-center space-y-4 py-6">
              <div className="h-20 w-20 rounded-[2rem] bg-gradient-to-tr from-gray-50 to-white flex items-center justify-center relative shadow-inner border border-black/[0.02]">
                <Sparkles className="h-10 w-10 text-[#007AFF] animate-pulse" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-black text-[#1D1D1F]">你好，我是 Campus AI</h3>
                <p className="text-[10px] text-gray-400 font-bold leading-relaxed px-4">
                  已为您开启实时简历监测，我可以帮你进行专业润色或内容生成。
                </p>
              </div>
            </div>

            {/* 快捷操作区 */}
            <div className="space-y-2">
              {quickActions.map((action, i) => (
                <button key={i} className={cn("w-full p-4 rounded-2xl border border-transparent transition-all flex items-center gap-4 hover:shadow-md hover:border-black/[0.02] active:scale-[0.98]", action.bg)}>
                  <div className={cn("h-9 w-9 rounded-xl bg-white shadow-sm flex items-center justify-center", action.color)}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-[11px] font-black text-[#1D1D1F]">{action.label}</span>
                    <span className="text-[9px] text-gray-400 font-bold">{action.desc}</span>
                  </div>
                  <ChevronRight className="ml-auto h-4 w-4 text-gray-200" />
                </button>
              ))}
            </div>

            {/* 智能提示 */}
            <div className="rounded-2xl p-4 bg-[#007AFF]/5 border border-[#007AFF]/10">
              <div className="flex items-center gap-2 text-[#007AFF] mb-2">
                <MessageSquareText className="h-3.5 w-3.5" />
                <span className="text-[9px] font-black uppercase tracking-widest">智能建议</span>
              </div>
              <p className="text-[11px] text-gray-600 leading-relaxed font-bold">
                检测到您正在编辑 <span className="text-[#007AFF] underline decoration-2 underline-offset-2 font-black">{activeModule?.title}</span> 模块。尝试输入一段原始项目描述，我可以帮你优化成 STAR 法则。
              </p>
            </div>
          </div>

          {/* AI 输入区 */}
          <div className="p-6 bg-white border-t border-black/[0.02]">
            <div className="relative group">
              <textarea 
                value={aiMessage}
                onChange={(e) => setAiMessage(e.target.value)}
                placeholder="在此输入您的原始经历，或直接向我提问..."
                className="w-full bg-gray-50/50 rounded-2xl p-4 pr-12 text-xs border-2 border-transparent focus:border-[#007AFF]/10 focus:bg-white transition-all outline-none resize-none shadow-inner font-bold"
                rows={3}
              />
              <button className="absolute right-3 bottom-3 h-8 w-8 rounded-xl bg-[#1D1D1F] text-white flex items-center justify-center shadow-lg transition-all hover:scale-105 active:scale-95">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* AI 唤起球 */}
      {!showAiPanel && (
        <button onClick={() => setShowAiPanel(true)} className="absolute right-8 bottom-8 h-14 w-14 rounded-2xl bg-[#1D1D1F] text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
          <Sparkles className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}
