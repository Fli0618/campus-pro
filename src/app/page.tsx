"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Target, MousePointer2 } from "lucide-react";
import Link from "next/link";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#F7F6F2] selection:bg-[#007AFF]/20 flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* 极简背景：Vectorportal 风格的几何装饰 */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none text-left">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-100 blur-[120px]" />
        {/* 几何装饰元素 */}
        <div className="absolute top-[20%] left-[10%] w-24 h-24 border border-blue-200 rounded-full animate-pulse" />
        <div className="absolute bottom-[15%] right-[15%] w-32 h-32 border-2 border-dashed border-gray-200 rotate-12" />
        <div className="absolute top-[40%] right-[5%] w-12 h-12 bg-blue-50/50 rounded-lg -rotate-6" />
      </div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* 核心英雄区 - 注入“初心”文案 */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="text-center mb-24"
        >
          <motion.div variants={fadeIn} className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.05] bg-white/80 backdrop-blur-md px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#86868B] shadow-sm">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#007AFF] animate-pulse" />
              <span>Campus Pro: 大学生求职的第一站</span>
            </div>
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="mx-auto max-w-5xl text-5xl md:text-8xl font-black tracking-tighter text-[#1D1D1F] mb-10 leading-[1.02]">
            给我 3 个关键词 <br className="hidden md:block" />
            <span className="text-[#007AFF]">还你一份 90 分简历</span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="mx-auto max-w-2xl text-lg md:text-xl text-[#86868B] mb-14 leading-relaxed font-bold text-center">
            死磕校招，特化算法。首创“标签化挖掘”引擎，<br className="hidden md:block" />
            10 分钟让课程作业变身 Offer 级经历。
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/auth">
              <button className="group relative flex items-center justify-center gap-3 rounded-full bg-[#1D1D1F] px-12 py-5 text-lg font-black text-white transition-all hover:scale-[1.05] active:scale-[0.98] shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
                极速破冰生成 <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </Link>
            <button className="rounded-full bg-white/60 backdrop-blur-sm border border-black/[0.03] px-12 py-5 text-lg font-black text-[#1D1D1F] transition-all hover:bg-white hover:shadow-xl active:scale-[0.98]">
              查看多态模版
            </button>
          </motion.div>
        </motion.section>

        {/* 构图升级：Storyset 风格矢量插画占位与功能矩阵 */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch text-left"
        >
          {/* 左侧：标签化挖掘展示 (Storyset 风格) */}
          <motion.div variants={fadeIn} className="md:col-span-7 group relative overflow-hidden rounded-[3rem] bg-white p-12 border border-black/[0.03] shadow-sm hover:shadow-2xl transition-all duration-500">
            <div className="flex flex-col lg:flex-row items-center gap-12 h-full">
              <div className="flex-1 text-left space-y-6">
                <div className="h-14 w-14 rounded-[1.5rem] bg-[#007AFF]/5 text-[#007AFF] flex items-center justify-center">
                  <MousePointer2 className="h-7 w-7" />
                </div>
                <h3 className="text-3xl font-black text-[#1D1D1F] tracking-tight leading-tight">首创标签化挖掘<br />拒绝漫长访谈</h3>
                <p className="text-[#86868B] text-base leading-relaxed font-bold">
                  输入项目名，点选 3 个关键标签。AI 自动映射底层技能图谱，瞬间生成专业、硬核的 STAR 描述。
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Java", "微服务", "架构设计"].map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-lg bg-gray-50 border border-gray-100 text-[10px] font-black text-gray-400">#{tag}</span>
                  ))}
                </div>
              </div>
              {/* 插画占位 */}
              <div className="w-full lg:w-64 h-64 bg-[#F7F6F2] rounded-[2rem] relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-40 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col p-4 space-y-2">
                       <div className="w-full h-2 bg-blue-100 rounded-full" />
                       <div className="w-3/4 h-2 bg-gray-50 rounded-full" />
                       <div className="w-full h-8 bg-blue-50/50 rounded-md border border-dashed border-blue-100 mt-4 flex items-center justify-center">
                          <Sparkles className="h-4 w-4 text-blue-400" />
                       </div>
                    </div>
                    <div className="absolute top-10 left-10 h-4 w-4 rounded-full bg-blue-400 animate-bounce" />
                    <div className="absolute bottom-12 right-12 h-6 w-6 rounded-lg bg-green-200 rotate-45" />
                 </div>
              </div>
            </div>
          </motion.div>

          {/* 右侧：多态生成与目标匹配 */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <motion.div variants={fadeIn} className="flex-1 group rounded-[3rem] bg-[#1D1D1F] p-10 shadow-xl flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div className="h-12 w-12 rounded-2xl bg-white/10 text-white flex items-center justify-center">
                <Target className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-black text-white mb-2 tracking-tight">One Master, Many Views</h3>
                <p className="text-gray-400 text-sm font-bold leading-relaxed">
                  同一个项目，一键生成技术、产品、运营 3 个版本。人岗匹配从未如此简单。
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeIn} className="flex-1 group rounded-[3rem] bg-[#007AFF] p-10 shadow-xl flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div className="h-12 w-12 rounded-2xl bg-white/20 text-white flex items-center justify-center">
                <Zap className="h-6 w-6" />
              </div>
              <div className="text-left text-white">
                <h3 className="text-2xl font-black mb-2 tracking-tight">黄金 10 分钟交付</h3>
                <p className="text-blue-100 text-sm font-bold leading-relaxed">
                  拒绝冷启动。让课程作业、校园活动瞬间转化。专为“零实习”大学生设计的破冰方案。
                </p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* 底部：教育决策闭环 */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 pt-16 border-t border-black/[0.03] text-center"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300 mb-4">Empowering Schools & Students</p>
          <div className="flex justify-center items-center gap-12 opacity-30 grayscale">
             <div className="text-xl font-black text-[#1D1D1F]">AI 效能诊断</div>
             <div className="h-1 w-1 rounded-full bg-gray-300" />
             <div className="text-xl font-black text-[#1D1D1F]">技能词云分析</div>
             <div className="h-1 w-1 rounded-full bg-gray-300" />
             <div className="text-xl font-black text-[#1D1D1F]">人才培养建议</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
