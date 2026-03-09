"use client";

import React from "react";
import { useResumeStore } from "@/store/use-resume-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trophy, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AwardItem } from "@/types/resume";

export function AwardsForm() {
  const { resumeData, addSectionItem, updateSectionItem, removeSectionItem } = useResumeStore();
  const awards = resumeData.awards || [];

  const handleAdd = () => {
    addSectionItem("awards", { name: "", level: "", date: "" });
  };

  return (
    <div className="space-y-4 pb-12">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-[#AF52DE]/5 flex items-center justify-center">
            <Trophy className="h-3.5 w-3.5 text-[#AF52DE]" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">荣誉奖项 ({awards.length})</span>
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {awards.map((award: AwardItem, idx: number) => (
            <motion.div 
              key={idx}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-5 rounded-2xl border border-black/[0.03] bg-gray-50/30 hover:bg-white hover:shadow-lg transition-all group relative"
            >
              <button 
                onClick={() => removeSectionItem("awards", idx)}
                className="absolute -right-2 -top-2 h-7 w-7 rounded-full bg-white border border-black/[0.05] shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-[#FF3B30] z-10"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-1.5 group">
                  <Label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.1em] group-focus-within:text-[#007AFF]">奖项名称</Label>
                  <Input 
                    value={award.name} 
                    onChange={(e) => updateSectionItem("awards", idx, { name: e.target.value })}
                    placeholder="如：全国大学生数学建模竞赛一等奖"
                    className="rounded-xl bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/10 h-10 text-xs font-bold"
                  />
                </div>
                <div className="space-y-1.5 group">
                  <Label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.1em] group-focus-within:text-[#007AFF]">获奖日期</Label>
                  <Input 
                    value={award.date} 
                    onChange={(e) => updateSectionItem("awards", idx, { date: e.target.value })}
                    placeholder="2023.10"
                    className="rounded-xl bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/10 h-10 text-xs font-bold"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Button
        onClick={handleAdd}
        variant="outline"
        className="w-full py-8 border-dashed border-2 border-black/[0.05] rounded-2xl text-gray-400 hover:text-[#007AFF] hover:border-[#007AFF]/30 hover:bg-[#007AFF]/5 transition-all group font-black text-[10px] uppercase tracking-[0.2em]"
      >
        <Plus className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
        添加奖项
      </Button>
    </div>
  );
}
