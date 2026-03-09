"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, ArrowRight, Loader2, Mail, Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error] = useState<string | null>(null);
  
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 【开发演示模式】：跳过 API 请求，直接进入新手引导
    setTimeout(() => {
      setLoading(false);
      router.push("/onboarding");
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F6F2] p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex justify-center mb-8">
          <div className="h-12 w-12 rounded-2xl bg-[#007AFF] flex items-center justify-center shadow-lg shadow-[#007AFF]/20">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
        </div>

        <Card className="rounded-[2rem] border-none shadow-2xl bg-white/80 backdrop-blur-xl">
          <CardHeader className="space-y-1 text-center pb-8">
            <CardTitle className="text-2xl font-bold tracking-tight">
              {isSignUp ? "创建账号" : "欢迎回来"}
            </CardTitle>
            <CardDescription className="text-muted-foreground font-medium">
              {isSignUp 
                ? "输入您的邮箱地址以开启 AI 简历之旅" 
                : "输入邮箱与密码继续您的简历编辑"}
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleAuth}>
            <CardContent className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-xs font-medium border border-destructive/20 animate-in fade-in slide-in-from-top-1">
                  {error}
                </div>
              )}
              <div className="space-y-2 group">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 group-focus-within:text-[#007AFF]">邮箱地址</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/30" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="name@example.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-11 h-12 rounded-xl bg-gray-100/50 border-none focus-visible:ring-4 focus-visible:ring-[#007AFF]/10 transition-all font-bold"
                  />
                </div>
              </div>
              <div className="space-y-2 group">
                <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 group-focus-within:text-[#007AFF]">密码</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/30" />
                  <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-11 h-12 rounded-xl bg-gray-100/50 border-none focus-visible:ring-4 focus-visible:ring-[#007AFF]/10 transition-all font-bold"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 pt-4">
              <Button 
                type="submit" 
                className="w-full h-12 rounded-xl bg-[#1D1D1F] hover:bg-black text-white font-black shadow-xl transition-all active:scale-[0.98]"
                disabled={loading}
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                {isSignUp ? "立即注册" : "进入平台"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="text-sm text-center text-muted-foreground font-medium">
                {isSignUp ? "已有账号？ " : "还没有账号？ "}
                <button 
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-[#007AFF] font-black hover:underline underline-offset-4"
                >
                  {isSignUp ? "登录" : "立即创建"}
                </button>
              </div>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
