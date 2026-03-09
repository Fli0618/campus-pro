"use client";

import React from "react";
import { useResumeStore } from "@/store/use-resume-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Sparkles, Wrench } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SkillItem } from "@/types/resume";

export function SkillsForm() {
  const { resumeData, addSectionItem, updateSectionItem, removeSectionItem } = useResumeStore();
  const skills = resumeData.skills || [];

  const handleAdd = () => {
    addSectionItem("skills", { name: "", level: "" });
  };

  return (
    <div className="space-y-4 pb-12">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-[#007AFF]/5 flex items-center justify-center">
            <Wrench className="h-3.5 w-3.5 text-[#007AFF]" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">核心技能 ({skills.length})</span>
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {skills.map((skill: SkillItem, idx: number) => (
          <motion.div 
            key={idx}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-5 rounded-2xl border border-black/[0.03] bg-gray-50/30 hover:bg-white hover:shadow-lg transition-all group relative"
          >
            <button 
              onClick={() => removeSectionItem("skills", idx)}
              className="absolute -right-2 -top-2 h-7 w-7 rounded-full bg-white border border-black/[0.05] shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-[#FF3B30] z-10"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 group">
                <Label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.1em] group-focus-within:text-[#007AFF]">技能名称</Label>
                <Input 
                  value={skill.name} 
                  onChange={(e) => updateSectionItem("skills", idx, { name: e.target.value })}
                  placeholder="如：Java, Python, Figma"
                  className="rounded-xl bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/10 h-10 text-xs font-bold"
                />
              </div>
              <div className="space-y-1.5 group">
                <Label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.1em] group-focus-within:text-[#007AFF]">程度 / 描述</Label>
                <Input 
                  value={skill.level} 
                  onChange={(e) => updateSectionItem("skills", idx, { level: e.target.value })}
                  placeholder="如：熟练使用"
                  className="rounded-xl bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/10 h-10 text-xs font-bold"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <Button
        onClick={handleAdd}
        variant="outline"
        className="w-full py-8 border-dashed border-2 border-black/[0.05] rounded-2xl text-gray-400 hover:text-[#007AFF] hover:border-[#007AFF]/30 hover:bg-[#007AFF]/5 transition-all group font-black text-[10px] uppercase tracking-[0.2em]"
      >
        <Plus className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
        添加技能项
      </Button>

      <div className="rounded-2xl p-4 bg-[#007AFF]/5 border border-[#007AFF]/10 mt-6">
        <p className="text-[10px] text-[#007AFF] font-bold leading-relaxed flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5" />
          建议按类别分组录入，如“编程语言”、“外语能力”或“专业证书”。
        </p>
      </div>
    </div>
  );
}
