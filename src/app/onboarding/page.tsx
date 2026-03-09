"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, ArrowRight, Briefcase, GraduationCap, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useResumeStore } from "@/store/use-resume-store";
import { ResumeMode } from "@/types/resume";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { updateResumeData } = useResumeStore();

  const handleSelectMode = (mode: ResumeMode) => {
    updateResumeData({ mode });
    setStep(2);
  };

  const modes = [
    { 
      id: "internship" as ResumeMode, 
      title: "寻找实习", 
      icon: Briefcase, 
      desc: "针对在校生寻找日常实习、暑期实习，强调潜力与相关经历。" 
    },
    { 
      id: "fresh_graduate" as ResumeMode, 
      title: "校招全职", 
      icon: Target, 
      desc: "针对应届生校招，强调综合素质、专业能力与岗位匹配度。" 
    },
    { 
      id: "academic" as ResumeMode, 
      title: "升学保研", 
      icon: GraduationCap, 
      desc: "针对保研、申博，强调科研项目、论文成果与学术背景。" 
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F2] flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="w-full max-w-4xl relative z-10 text-left">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12 text-center"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#007AFF]/5 border border-[#007AFF]/10 text-[10px] font-black uppercase tracking-widest text-[#007AFF]">
                  Step 01 / 意向选择
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[#1D1D1F]">
                  请选择您的简历目标
                </h1>
                <p className="text-gray-400 font-medium max-w-md mx-auto">
                  我们将根据您的目标，定制差异化的 AI 引导与简历排版引擎。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {modes.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleSelectMode(m.id)}
                    className="group relative flex flex-col items-center text-center p-8 bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-black/[0.03] shadow-sm hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all text-left"
                  >
                    <div className="h-16 w-16 rounded-3xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-[#007AFF] group-hover:text-white transition-all shadow-inner">
                      <m.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-black text-[#1D1D1F] mb-3">{m.title}</h3>
                    <p className="text-[11px] text-gray-400 font-bold leading-relaxed">{m.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-md mx-auto"
            >
              <Card className="rounded-[2.5rem] border-none shadow-2xl bg-white/80 backdrop-blur-xl p-10 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Sparkles className="h-24 w-24 text-[#007AFF]" />
                </div>
                <CardHeader className="p-0 text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#34C759]/5 border border-[#34C759]/10 text-[10px] font-black uppercase tracking-widest text-[#34C759] mx-auto">
                    Step 02 / 准备就绪
                  </div>
                  <CardTitle className="text-3xl font-black tracking-tight text-[#1D1D1F]">
                    一切就绪！
                  </CardTitle>
                  <CardDescription className="text-gray-400 font-bold">
                    接下来，我们将引导您填写核心内容，并由 Campus AI 全程协助您完成创作。
                  </CardDescription>
                </CardHeader>
                <CardFooter className="p-0 pt-10">
                  <Button 
                    onClick={() => router.push("/editor")}
                    className="w-full h-14 rounded-2xl bg-[#1D1D1F] hover:bg-black text-white font-black shadow-xl transition-all active:scale-[0.98]"
                  >
                    开启创作之旅
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
