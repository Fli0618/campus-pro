import React from "react";
import { Users, Activity, FileText, Database } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">核心看板 (Dashboard)</h1>
        <p className="text-sm text-slate-500 mt-1">系统运行状态与关键指标监控。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "今日新增用户", value: "128", icon: Users, trend: "+12.5%" },
          { label: "AI 调用次数", value: "3,402", icon: Activity, trend: "+5.2%" },
          { label: "已生成简历", value: "856", icon: FileText, trend: "+18.1%" },
          { label: "总 Token 消耗", value: "1.2M", icon: Database, trend: "-2.4%" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <stat.icon className="h-5 w-5 text-blue-600" />
              </div>
              <span className={`text-xs font-bold ${stat.trend.startsWith('+') ? 'text-green-600' : 'text-slate-400'}`}>
                {stat.trend}
              </span>
            </div>
            <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
            <p className="text-xs font-medium text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm h-96 flex flex-col">
          <h3 className="text-sm font-bold text-slate-900 mb-4">AI 效能趋势</h3>
          <div className="flex-1 flex items-center justify-center bg-slate-50/50 rounded-lg border border-dashed border-slate-200">
            <p className="text-sm text-slate-400">图表组件占位 (Recharts)</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm h-96 flex flex-col">
          <h3 className="text-sm font-bold text-slate-900 mb-4">热门技能词云</h3>
          <div className="flex-1 flex items-center justify-center bg-slate-50/50 rounded-lg border border-dashed border-slate-200">
            <p className="text-sm text-slate-400">词云组件占位</p>
          </div>
        </div>
      </div>
    </div>
  );
}
