"use client";

import React, { useState } from "react";
import { useResumeStore } from "@/store/use-resume-store";
import { Education } from "@/types/resume";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, GraduationCap, ChevronDown, ChevronUp, Calendar, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function EducationForm() {
  const { resumeData, addSectionItem, updateSectionItem, removeSectionItem } = useResumeStore();
  const education = resumeData.education || [];
  const [expandedIdx, setExpandedIdx] = useState<number | null>(education.length > 0 ? 0 : null);

  const handleAdd = () => {
    addSectionItem("education", { school: "", major: "", degree: "", startDate: "", endDate: "", gpa: "" });
    setExpandedIdx(education.length);
  };

  return (
    <div className="space-y-4 pb-10">
      <AnimatePresence mode="popLayout">
        {education.map((edu: Education, idx: number) => {
          const isExpanded = expandedIdx === idx;
          return (
            <motion.div key={idx} layout className={cn("rounded-2xl border transition-all duration-300", isExpanded ? "border-black/[0.05] bg-white shadow-lg" : "border-black/[0.03] bg-gray-50/30 hover:bg-gray-50")}>
              <div className="p-4 flex items-center gap-4 cursor-pointer" onClick={() => setExpandedIdx(isExpanded ? null : idx)}>
                <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center transition-all", isExpanded ? "bg-[#1D1D1F] text-white shadow-lg" : "bg-white text-gray-400 border border-black/[0.03]")}>
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-black text-[#1D1D1F] truncate">{edu.school || "新增教育经历"}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">{edu.major || "待填写专业"} • {edu.degree || "学位"}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={(e) => { e.stopPropagation(); removeSectionItem("education", idx); }} className="p-2 text-gray-300 hover:text-[#FF3B30] transition-colors"><Trash2 className="h-4 w-4" /></button>
                  {isExpanded ? <ChevronUp className="h-4 w-4 text-gray-300" /> : <ChevronDown className="h-4 w-4 text-gray-300" />}
                </div>
              </div>
              {isExpanded && (
                <div className="p-6 pt-2 space-y-6 border-t border-black/[0.02]">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "院校名称", key: "school" as keyof Education, icon: GraduationCap, placeholder: "如：清华大学" },
                      { label: "专业名称", key: "major" as keyof Education, icon: BookOpen, placeholder: "如：计算机科学" },
                      { label: "学历学位", key: "degree" as keyof Education, icon: BookOpen, placeholder: "如：本科、硕士" },
                      { label: "绩点/成绩", key: "gpa" as keyof Education, icon: BookOpen, placeholder: "如：3.8 / 4.0" },
                      { label: "开始日期", key: "startDate" as keyof Education, icon: Calendar, placeholder: "2020.09" },
                      { label: "结束日期", key: "endDate" as keyof Education, icon: Calendar, placeholder: "2024.06" }
                    ].map((f) => (
                      <div key={f.key} className="space-y-1.5 group">
                        <Label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.1em] group-focus-within:text-[#007AFF] transition-colors">{f.label}</Label>
                        <Input 
                          value={(edu[f.key] as string) || ""} 
                          onChange={(e) => updateSectionItem("education", idx, { [f.key]: e.target.value })} 
                          placeholder={f.placeholder}
                          className="rounded-xl bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/10 h-10 text-xs font-bold"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
      <Button onClick={handleAdd} variant="outline" className="w-full py-8 border-dashed border-2 border-black/[0.05] rounded-2xl text-gray-400 hover:text-[#007AFF] hover:border-[#007AFF]/30 hover:bg-[#007AFF]/5 transition-all group font-black text-[10px] uppercase tracking-[0.2em]">
        <Plus className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
        添加教育背景
      </Button>
    </div>
  );
}
