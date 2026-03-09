"use client";

import React from "react";
import { useResumeStore } from "@/store/use-resume-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { PersonalInfo } from "@/types/resume";

export function PersonalInfoForm() {
  const { resumeData, updatePersonalInfo } = useResumeStore();
  const { personalInfo } = resumeData;

  const fields = [
    { id: "name" as keyof PersonalInfo, label: "姓名", icon: User, placeholder: "您的真实姓名" },
    { id: "email" as keyof PersonalInfo, label: "邮箱", icon: Mail, placeholder: "example@email.com" },
    { id: "phone" as keyof PersonalInfo, label: "手机", icon: Phone, placeholder: "138-0000-0000" },
    { id: "location" as keyof PersonalInfo, label: "城市", icon: MapPin, placeholder: "如：北京、上海" },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fields.map((field) => (
          <div key={field.id} className="space-y-2 group">
            <Label 
              htmlFor={field.id} 
              className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 group-focus-within:text-[#007AFF] transition-colors flex items-center gap-2"
            >
              <field.icon className="h-3 w-3" />
              {field.label}
            </Label>
            <Input
              id={field.id}
              value={(personalInfo[field.id] as string) || ""}
              onChange={(e) => updatePersonalInfo({ [field.id]: e.target.value })}
              placeholder={field.placeholder}
              className="rounded-xl bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/10 transition-all h-11 text-sm font-bold placeholder:text-gray-300"
            />
          </div>
        ))}
      </div>
      
      {/* 社交链接 */}
      <div className="pt-4">
        <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-300 mb-6 flex items-center gap-4">
          <span className="flex-shrink-0">社交媒体与作品集</span>
          <div className="h-px w-full bg-black/[0.03]" />
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 group">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-focus-within:text-[#007AFF] flex items-center gap-2">
              <Github className="h-3 w-3" /> GitHub / 作品集
            </Label>
            <Input 
              placeholder="github.com/yourname"
              className="rounded-xl bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/10 transition-all h-11 text-sm font-bold"
            />
          </div>
          <div className="space-y-2 group">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-focus-within:text-[#007AFF] flex items-center gap-2">
              <Linkedin className="h-3 w-3" /> LinkedIn 领英
            </Label>
            <Input 
              placeholder="linkedin.com/in/yourname"
              className="rounded-xl bg-gray-100/50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#007AFF]/10 transition-all h-11 text-sm font-bold"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
