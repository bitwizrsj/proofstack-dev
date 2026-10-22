"use client";

import React from "react";
import { useTheme } from "@/components/ThemeProvider";

export default function IDESkeleton() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  // Palette tokens
  const bgMain = isLight ? "bg-[#F5F7FA]" : "bg-[#1e1e1e]";
  const bgPanel = isLight ? "bg-white" : "bg-[#252526]";
  const bgSurface = isLight ? "bg-[#F8FAFC]" : "bg-[#1e1e1e]";
  const borderCol = isLight ? "border-[#E2E8F0]" : "border-[#333333]";
  const bone = isLight ? "bg-[#E2E8F0]" : "bg-[#333336]";
  const boneSubtle = isLight ? "bg-[#F1F5F9]" : "bg-[#2a2a2d]";
  const boneDarker = isLight ? "bg-[#CBD5E1]" : "bg-[#3f3f46]";

  return (
    <div className={`h-screen w-full flex flex-col font-sans overflow-hidden select-none ${bgMain}`}>
      {/* ═══ TOP HEADER SKELETON ═══ */}
      <header className={`h-[48px] border-b flex items-center justify-between px-4 flex-shrink-0 ${borderCol} ${bgPanel}`}>
        {/* Left: Logo & Track */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-sm ${boneDarker} animate-pulse`} />
            <div className={`w-24 h-4 rounded ${bone} animate-pulse`} />
          </div>
          <div className={`w-px h-4 ${isLight ? "bg-[#E2E8F0]" : "bg-[#424242]"}`} />
          <div className={`w-28 h-3.5 rounded ${boneSubtle} animate-pulse`} />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 mr-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 animate-pulse" />
            <div className={`w-20 h-3 rounded ${boneSubtle} animate-pulse`} />
          </div>
          <div className={`w-7 h-7 rounded ${boneSubtle} animate-pulse`} />
          <div className={`w-16 h-6 rounded ${boneSubtle} animate-pulse`} />
          <div className={`w-16 h-7 rounded ${bone} animate-pulse`} />
          <div className="w-20 h-7 rounded bg-amber-500/40 animate-pulse" />
        </div>
      </header>

      {/* ═══ 3-PANEL BODY SKELETON ═══ */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar strip skeleton (w-12) */}
        <aside className={`w-12 border-r flex flex-col items-center justify-between py-3.5 shrink-0 ${borderCol} ${bgPanel}`}>
          <div className="flex flex-col items-center gap-1.5">
            <div className={`w-8 h-8 rounded ${boneSubtle} animate-pulse`} />
            <div className={`w-6 h-2 rounded ${boneSubtle} animate-pulse`} />
          </div>
          <div className="flex flex-col items-center gap-2 my-2 w-full px-2">
            <div className={`w-4 h-2.5 rounded ${boneSubtle} animate-pulse`} />
            <div className={`w-1.5 h-24 rounded-full ${boneSubtle} animate-pulse`} />
            <div className={`w-4 h-2 rounded ${boneSubtle} animate-pulse`} />
          </div>
          <div className={`w-6 h-6 rounded ${boneSubtle} animate-pulse`} />
        </aside>

        {/* Left Panel Skeleton (approx 25%) */}
        <div className={`w-[27%] border-r flex flex-col overflow-y-auto p-5 space-y-6 shrink-0 ${borderCol} ${bgPanel}`}>
          {/* Question Title */}
          <div className="space-y-2">
            <div className={`w-3/4 h-5 rounded ${bone} animate-pulse`} />
            <div className={`w-1/2 h-3.5 rounded ${boneSubtle} animate-pulse`} />
          </div>

          {/* Description paragraphs */}
          <div className="space-y-2">
            <div className={`w-full h-3 rounded ${boneSubtle} animate-pulse`} />
            <div className={`w-11/12 h-3 rounded ${boneSubtle} animate-pulse`} />
            <div className={`w-4/5 h-3 rounded ${boneSubtle} animate-pulse`} />
          </div>

          {/* Objective Box */}
          <div className="space-y-2">
            <div className={`w-28 h-3 rounded ${bone} animate-pulse`} />
            <div className={`w-full h-12 rounded border p-2.5 space-y-1.5 ${borderCol} ${bgSurface}`}>
              <div className={`w-full h-2.5 rounded ${boneSubtle} animate-pulse`} />
              <div className={`w-3/4 h-2.5 rounded ${boneSubtle} animate-pulse`} />
            </div>
          </div>

          {/* Hints Bar */}
          <div className={`w-full h-8 rounded border flex items-center justify-between px-3 ${borderCol} ${bgSurface}`}>
            <div className={`w-16 h-3 rounded ${boneSubtle} animate-pulse`} />
            <div className={`w-3 h-3 rounded ${boneSubtle} animate-pulse`} />
          </div>

          {/* Example I/O Skeleton */}
          <div className="space-y-2">
            <div className={`w-24 h-3 rounded ${bone} animate-pulse`} />
            <div className={`rounded border overflow-hidden ${borderCol} ${bgSurface}`}>
              <div className={`h-7 border-b px-3 flex items-center ${borderCol} ${isLight ? "bg-[#F1F5F9]" : "bg-[#222225]"}`}>
                <div className={`w-12 h-2.5 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className="p-3 space-y-1.5">
                <div className={`w-24 h-3 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className={`h-7 border-t border-b px-3 flex items-center ${borderCol} ${isLight ? "bg-[#F1F5F9]" : "bg-[#222225]"}`}>
                <div className={`w-20 h-2.5 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className="p-3 space-y-1.5">
                <div className="w-16 h-3 rounded bg-emerald-500/20 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex gap-2">
            <div className={`w-14 h-5 rounded ${boneSubtle} animate-pulse`} />
            <div className={`w-16 h-5 rounded ${boneSubtle} animate-pulse`} />
            <div className={`w-12 h-5 rounded ${boneSubtle} animate-pulse`} />
          </div>
        </div>

        {/* Center Panel (Code Editor + Terminal) */}
        <div className={`flex-1 flex flex-col min-w-0 ${bgSurface}`}>
          {/* Top File Tab Bar */}
          <div className={`h-10 border-b flex items-center px-2 gap-2 shrink-0 ${borderCol} ${bgPanel}`}>
            <div className={`w-7 h-7 rounded ${boneSubtle} animate-pulse`} />
            <div className={`w-28 h-7 rounded border flex items-center px-3 gap-2 ${borderCol} ${isLight ? "bg-white" : "bg-[#1e1e1e]"}`}>
              <div className={`w-3.5 h-3.5 rounded-sm ${boneSubtle} animate-pulse`} />
              <div className={`w-16 h-2.5 rounded ${boneSubtle} animate-pulse`} />
            </div>
          </div>

          {/* Editor Body with Mock Code Lines */}
          <div className="flex-1 flex p-4 overflow-hidden relative">
            {/* Line numbers gutter */}
            <div className="w-8 flex flex-col space-y-3.5 select-none pr-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((n) => (
                <div key={n} className={`text-[10px] font-mono text-center ${isLight ? "text-zinc-300" : "text-[#4b4b50]"}`}>
                  {n}
                </div>
              ))}
            </div>

            {/* Code lines skeleton with indentation */}
            <div className="flex-1 space-y-3.5 pt-0.5">
              <div className="flex items-center gap-2">
                <div className={`w-16 h-3 rounded ${isLight ? "bg-blue-200/70" : "bg-blue-500/20"} animate-pulse`} />
                <div className={`w-28 h-3 rounded ${bone} animate-pulse`} />
                <div className={`w-4 h-3 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2 pl-4">
                <div className={`w-12 h-3 rounded ${isLight ? "bg-blue-200/70" : "bg-blue-500/20"} animate-pulse`} />
                <div className={`w-14 h-3 rounded ${isLight ? "bg-blue-200/70" : "bg-blue-500/20"} animate-pulse`} />
                <div className={`w-12 h-3 rounded ${isLight ? "bg-teal-200/70" : "bg-teal-500/20"} animate-pulse`} />
                <div className={`w-20 h-3 rounded ${bone} animate-pulse`} />
                <div className={`w-24 h-3 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2 pl-8">
                <div className={`w-44 h-3 rounded ${isLight ? "bg-emerald-200/70" : "bg-emerald-500/20"} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2 pl-8">
                <div className={`w-16 h-3 rounded ${isLight ? "bg-teal-200/70" : "bg-teal-500/20"} animate-pulse`} />
                <div className={`w-20 h-3 rounded ${bone} animate-pulse`} />
                <div className={`w-4 h-3 rounded ${boneSubtle} animate-pulse`} />
                <div className={`w-10 h-3 rounded ${bone} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2 pl-8">
                <div className={`w-10 h-3 rounded ${isLight ? "bg-blue-200/70" : "bg-blue-500/20"} animate-pulse`} />
                <div className={`w-36 h-3 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2 pl-12">
                <div className={`w-40 h-3 rounded ${bone} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2 pl-8">
                <div className={`w-3 h-3 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2 pl-8">
                <div className={`w-14 h-3 rounded ${isLight ? "bg-amber-200/70" : "bg-amber-500/20"} animate-pulse`} />
                <div className={`w-24 h-3 rounded ${bone} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2 pl-4">
                <div className={`w-3 h-3 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded ${boneSubtle} animate-pulse`} />
              </div>
            </div>
          </div>

          {/* Bottom Panel Skeleton (Output & Test Cases) */}
          <div className={`h-[35%] border-t flex flex-col shrink-0 ${borderCol} ${bgPanel}`}>
            {/* Header Tabs */}
            <div className={`h-9 border-b flex items-center justify-between px-3 ${borderCol} ${isLight ? "bg-[#F8FAFC]" : "bg-[#252526]"}`}>
              <div className="flex gap-2">
                <div className={`w-16 h-6 rounded ${bone} animate-pulse`} />
                <div className={`w-20 h-6 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className={`w-20 h-3 rounded ${boneSubtle} animate-pulse`} />
            </div>

            {/* Terminal Body */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className={`w-36 h-3 rounded ${isLight ? "bg-emerald-200/70" : "bg-emerald-500/20"} animate-pulse`} />
                <div className={`w-64 h-3 rounded ${boneSubtle} animate-pulse`} />
                <div className={`w-48 h-3 rounded ${boneSubtle} animate-pulse`} />
              </div>
              <div className={`w-52 h-2.5 rounded ${boneSubtle} animate-pulse`} />
            </div>
          </div>
        </div>

        {/* Right Concept Checks Skeleton (approx 20%) */}
        <div className={`w-[20%] border-l flex flex-col p-4 space-y-5 shrink-0 ${borderCol} ${bgPanel}`}>
          <div className="space-y-1.5 pb-2 border-b border-inherit">
            <div className={`w-28 h-3.5 rounded ${bone} animate-pulse`} />
            <div className={`w-full h-2.5 rounded ${boneSubtle} animate-pulse`} />
          </div>

          <div className="space-y-2">
            <div className={`w-4/5 h-3 rounded ${bone} animate-pulse`} />
            <div className={`w-full h-24 rounded border ${borderCol} ${bgSurface} p-2.5`}>
              <div className={`w-36 h-2.5 rounded ${boneSubtle} animate-pulse`} />
            </div>
          </div>

          <div className="space-y-2">
            <div className={`w-3/4 h-3 rounded ${bone} animate-pulse`} />
            <div className={`w-full h-24 rounded border ${borderCol} ${bgSurface} p-2.5`}>
              <div className={`w-28 h-2.5 rounded ${boneSubtle} animate-pulse`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
