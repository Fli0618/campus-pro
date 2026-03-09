import React from "react";
import Link from "next/link";
import { LayoutDashboard, Users, MessageSquare, Settings, ChevronLeft } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-50/50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <span className="font-black text-lg text-slate-800 tracking-tight">Campus Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
            <LayoutDashboard className="h-4 w-4" />
            仪表盘
          </Link>
          <div className="pt-4 pb-1">
            <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-widest">数据中心</p>
          </div>
          <Link href="/admin/users" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
            <Users className="h-4 w-4" />
            用户管理
          </Link>
          <div className="pt-4 pb-1">
            <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-widest">AI 实验室</p>
          </div>
          <Link href="/admin/prompts" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
            <MessageSquare className="h-4 w-4" />
            Prompt 管理
          </Link>
          <div className="pt-4 pb-1">
            <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-widest">系统</p>
          </div>
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
            <Settings className="h-4 w-4" />
            系统设置
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <Link href="/" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">
            <ChevronLeft className="h-4 w-4" />
            返回前台
          </Link>
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50/50">
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
