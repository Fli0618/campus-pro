import React from "react";
import { Plus, Edit2, Play, Activity } from "lucide-react";

export default function AdminPrompts() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">Prompt 智能调优 (Prompt Studio)</h1>
          <p className="text-sm text-slate-500 mt-1">管理、测试和发布 AI 驱动模块的核心 Prompt。</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-all active:scale-95">
          <Plus className="h-4 w-4" />
          新建 Prompt
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Mock Prompt Card 1 */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-green-50 text-green-700 border border-green-100 mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span> Active
              </span>
              <h3 className="text-lg font-black text-slate-900">经历 STAR 润色</h3>
            </div>
            <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">v2.1</span>
          </div>
          <p className="text-sm text-slate-600 mb-6 line-clamp-2">
            用于将用户简陋的项目或实习描述，扩写为符合 STAR 法则、包含专业行业动词的高质量段落。
          </p>
          
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-6">
            <span className="flex items-center gap-1.5"><Activity className="h-3.5 w-3.5" /> 采纳率: 86%</span>
          </div>

          <div className="flex gap-2 border-t border-slate-100 pt-4">
            <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-bold transition-colors">
              <Edit2 className="h-4 w-4" /> 编辑
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-bold transition-colors">
              <Play className="h-4 w-4" /> 测试沙盒
            </button>
          </div>
        </div>

        {/* Mock Prompt Card 2 */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-green-50 text-green-700 border border-green-100 mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span> Active
              </span>
              <h3 className="text-lg font-black text-slate-900">自我评价生成</h3>
            </div>
            <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">v1.0</span>
          </div>
          <p className="text-sm text-slate-600 mb-6 line-clamp-2">
            基于用户的教育背景和经历，提取核心特质，生成 3-5 句专业精炼的求职总结。
          </p>
          
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-6">
            <span className="flex items-center gap-1.5"><Activity className="h-3.5 w-3.5" /> 采纳率: 92%</span>
          </div>

          <div className="flex gap-2 border-t border-slate-100 pt-4">
            <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-bold transition-colors">
              <Edit2 className="h-4 w-4" /> 编辑
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-bold transition-colors">
              <Play className="h-4 w-4" /> 测试沙盒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
