"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { X, Sparkles } from "lucide-react";

interface TagSelectorProps {
  selectedTags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}

export function TagSelector({ selectedTags, onChange, placeholder = "输入后回车添加..." }: TagSelectorProps) {
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      if (!selectedTags.includes(inputValue.trim())) {
        onChange([...selectedTags, inputValue.trim()]);
      }
      setInputValue("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange(selectedTags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 min-h-[44px] p-2 bg-gray-100/50 rounded-xl border-2 border-transparent focus-within:border-[#007AFF]/10 focus-within:bg-white transition-all">
        {selectedTags.map((tag) => (
          <Badge 
            key={tag} 
            variant="secondary" 
            className="bg-white text-[#1D1D1F] border border-black/[0.05] pl-2 pr-1 py-1 rounded-lg flex items-center gap-1 group transition-all hover:border-[#007AFF]/20"
          >
            <span className="text-[11px] font-bold">{tag}</span>
            <button
              onClick={() => removeTag(tag)}
              className="p-0.5 rounded-md hover:bg-[#FF3B30]/5 text-gray-300 hover:text-[#FF3B30] transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={selectedTags.length === 0 ? placeholder : ""}
          className="flex-1 bg-transparent border-none outline-none text-xs font-bold min-w-[120px] px-2 py-1 placeholder:text-gray-300"
        />
      </div>
      
      {/* 智能建议提示 */}
      <div className="flex items-center gap-2 px-1">
        <div className="h-1 w-1 rounded-full bg-[#007AFF]" />
        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
          <Sparkles className="h-2.5 w-2.5 text-[#007AFF]" />
          输入技能关键词并按回车
        </span>
      </div>
    </div>
  );
}
