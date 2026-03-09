"use client";

import React, { useState } from "react";
import { useResumeStore } from "@/store/use-resume-store";
import { ExperienceItem } from "@/types/resume";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  Trash2, 
  ChevronDown, 
  Briefcase,
  Layers,
  Bold,
  List,
  X,
  Wand2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { v4 as uuidv4 } from "uuid";

interface ExperienceFormProps {
  type: "internship" | "research" | "projects" | "clubs" | "campus";
  title: string;
}

export function ExperienceForm({ type, title }: ExperienceFormProps) {
  const { resumeData, addSectionItem, updateSectionItem, removeSectionItem } = useResumeStore();
  
  const dataKeyMap: Record<string, keyof typeof resumeData> = {
    internship: "internshipExperiences",
    research: "researchExperiences",
    projects: "projectExperiences",
    clubs: "clubActivities",
    campus: "campusExperiences",
  };

  const dataKey = dataKeyMap[type];
  const experiences = (resumeData[dataKey] as ExperienceItem[]) || [];
  const [expandedId, setExpandedId] = useState<string | null>(experiences.length > 0 ? experiences[0].id : null);

  const handleAdd = () => {
    const newId = uuidv4();
    addSectionItem(dataKey as any, { 
      id: newId, 
      name: "", 
      role: "", 
      startDate: "", 
      endDate: "", 
      description: [""] 
    });
    setExpandedId(newId);
  };

  return (
    <div className="space-y-4 pb-10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-xl bg-[#1D1D1F] flex items-center justify-center shadow-lg shadow-black/10">
            <Briefcase className="h-4 w-4 text-white" />
          </div>
          <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#1D1D1F]">{title} ({experiences.length})</span>
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {experiences.map((exp, idx) => {
          const isExpanded = expandedId === exp.id;
          return (
            <motion.div 
              key={exp.id} 
              layout 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "rounded-[2rem] border transition-all duration-500", 
                isExpanded ? "border-[#007AFF]/20 bg-white shadow-[0_30px_60px_rgba(0,0,0,0.05)]" : "border-black/[0.03] bg-gray-50/30 hover:bg-gray-50"
              )}
            >
              {/* Header */}
              <div 
                className="p-5 flex items-center gap-5 cursor-pointer" 
                onClick={() => setExpandedId(isExpanded ? null : exp.id)}
              >
                <div className={cn(
                  "h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-500", 
                  isExpanded ? "bg-[#007AFF] text-white scale-110 shadow-xl shadow-[#007AFF]/20" : "bg-white text-gray-300 border border-black/[0.03]"
                )}>
                  <Layers className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-black text-[#1D1D1F] truncate leading-tight mb-1">{exp.name || `未命名${title}`}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    {exp.role || "待填职位"} • {exp.startDate || "开始时间"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); removeSectionItem(dataKey as any, idx); }} 
                    className="p-2.5 text-gray-200 hover:text-[#FF3B30] transition-colors rounded-xl hover:bg-[#FF3B30]/5"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className={cn("p-1.5 rounded-full transition-transform duration-500", isExpanded && "rotate-180")}>
                    <ChevronDown className="h-4 w-4 text-gray-300" />
                  </div>
                </div>
              </div>

              {/* Content */}
              {isExpanded && (
                <div className="p-8 pt-2 space-y-8 border-t border-black/[0.02]">
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: "机构 / 项目名称", val: exp.name, key: "name", placeholder: "如：腾讯、实验室课题" },
                      { label: "职位 / 角色", val: exp.role, key: "role", placeholder: "如：前端实习生" },
                      { label: "开始时间", val: exp.startDate, key: "startDate", placeholder: "2023.06" },
                      { label: "结束时间", val: exp.endDate, key: "endDate", placeholder: "至今" },
                    ].map((field) => (
                      <div key={field.key} className="space-y-2 group">
                        <Label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.15em] group-focus-within:text-[#007AFF] transition-colors">{field.label}</Label>
                        <Input 
                          value={field.val} 
                          onChange={(e) => updateSectionItem(dataKey as any, idx, { [field.key]: e.target.value })} 
                          placeholder={field.placeholder} 
                          className="rounded-[1rem] bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/5 h-11 text-xs font-black transition-all" 
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.15em]">经历描述 / 核心产出</Label>
                      <div className="flex items-center bg-gray-100/80 backdrop-blur-md rounded-xl p-1 shadow-inner">
                        <button className="p-1.5 hover:bg-white rounded-lg text-gray-400 hover:text-[#1D1D1F] transition-all shadow-sm"><Bold className="h-3.5 w-3.5" /></button>
                        <button className="p-1.5 hover:bg-white rounded-lg text-gray-400 hover:text-[#1D1D1F] transition-all shadow-sm"><List className="h-3.5 w-3.5" /></button>
                        <div className="w-px h-4 bg-black/[0.05] mx-1.5" />
                        <button className="px-3 py-1.5 hover:bg-white rounded-lg text-[10px] font-black text-[#007AFF] flex items-center gap-2 transition-all shadow-sm active:scale-95">
                          <Wand2 className="h-3.5 w-3.5 animate-pulse" /> 智能润色
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {exp.description.map((point, pIdx) => (
                        <div key={pIdx} className="relative group/point">
                          <textarea
                            value={point}
                            onChange={(e) => {
                              const newDesc = [...exp.description];
                              newDesc[pIdx] = e.target.value;
                              updateSectionItem(dataKey as any, idx, { description: newDesc });
                            }}
                            rows={2}
                            placeholder="运用 STAR 法则描述您的具体工作与量化成果..."
                            className="w-full text-xs p-4 bg-gray-100/50 rounded-[1.25rem] border-2 border-transparent focus:border-[#007AFF]/10 focus:bg-white transition-all outline-none resize-none font-bold leading-relaxed shadow-inner"
                          />
                          <button 
                            onClick={() => {
                              const newDesc = exp.description.filter((_, i) => i !== pIdx);
                              updateSectionItem(dataKey as any, idx, { description: newDesc });
                            }} 
                            className="absolute -right-2 -top-2 h-7 w-7 rounded-full bg-white border border-black/[0.05] shadow-lg flex items-center justify-center opacity-0 group-hover/point:opacity-100 transition-all hover:scale-110 text-gray-300 hover:text-[#FF3B30]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => updateSectionItem(dataKey as any, idx, { description: [...exp.description, ""] })} 
                        className="w-full h-12 border-2 border-dashed border-black/[0.05] rounded-[1.25rem] text-gray-400 hover:text-[#007AFF] hover:bg-[#007AFF]/5 transition-all text-[10px] font-black uppercase tracking-[0.2em]"
                      >
                        <Plus className="h-4 w-4 mr-2" /> 新增描述点
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>

      <Button 
        onClick={handleAdd} 
        variant="outline" 
        className="w-full py-10 border-dashed border-2 border-black/[0.05] rounded-[2rem] text-gray-400 hover:text-[#007AFF] hover:border-[#007AFF]/30 hover:bg-[#007AFF]/5 transition-all group font-black text-[11px] uppercase tracking-[0.3em]"
      >
        <Plus className="h-5 w-5 mr-3 group-hover:scale-125 transition-transform duration-500" />
        新增{title}
      </Button>
    </div>
  );
}
