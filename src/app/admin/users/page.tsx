import React from "react";
import { Search, Plus, MoreVertical } from "lucide-react";

export default function AdminUsers() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">用户管理 (Users)</h1>
          <p className="text-sm text-slate-500 mt-1">查看和管理平台注册用户。</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="搜索用户邮箱或昵称..." 
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>
        
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">用户</th>
              <th className="px-6 py-4">注册时间</th>
              <th className="px-6 py-4">最近登录</th>
              <th className="px-6 py-4">状态</th>
              <th className="px-6 py-4 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {/* Mock Data Row */}
            <tr className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                    C
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Campus User</p>
                    <p className="text-xs text-slate-500">user@example.com</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-slate-600">2024-03-01</td>
              <td className="px-6 py-4 text-slate-600">2 小时前</td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 text-green-700 text-xs font-bold border border-green-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                  活跃
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <button className="p-1.5 text-slate-400 hover:text-slate-900 rounded-md transition-colors">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500 bg-slate-50/50">
          <span>共 1 条数据</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border border-slate-200 hover:bg-slate-100 transition-colors disabled:opacity-50">上一页</button>
            <button className="px-3 py-1 rounded border border-slate-200 hover:bg-slate-100 transition-colors disabled:opacity-50">下一页</button>
          </div>
        </div>
      </div>
    </div>
  );
}
