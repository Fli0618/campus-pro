"use client";

import React from "react";
import { useResumeStore } from "@/store/use-resume-store";
import { Sparkles, MessageSquareText } from "lucide-react";

export function SummaryForm() {
  const { resumeData, updateResumeData } = useResumeStore();
  const summary = resumeData.summary || "";

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-[#34C759]/5 flex items-center justify-center">
            <MessageSquareText className="h-3.5 w-3.5 text-[#34C759]" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">自我评价 / Summary</span>
        </div>
        
        {/* AI 辅助工具栏 */}
        <div className="flex items-center bg-gray-100 rounded-lg p-0.5">
          <button className="px-2 py-1 hover:bg-white rounded-md text-[9px] font-black text-[#007AFF] flex items-center gap-1 transition-all">
            <Sparkles className="h-3 w-3" /> AI 一键生成
          </button>
        </div>
      </div>

      <div className="relative group">
        <textarea
          value={summary}
          onChange={(e) => updateResumeData({ summary: e.target.value })}
          rows={8}
          placeholder="简要描述您的职业目标、核心优势或性格特质。建议控制在 3-5 句以内..."
          className="w-full text-xs p-5 bg-gray-100/50 rounded-2xl border-2 border-transparent focus:border-[#007AFF]/10 focus:bg-white transition-all outline-none resize-none font-medium leading-relaxed shadow-inner"
        />
        <div className="absolute bottom-4 right-4 flex items-center gap-2 pointer-events-none">
          <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">{summary.length} / 500</span>
        </div>
      </div>
    </div>
  );
}
