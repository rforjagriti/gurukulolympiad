
"use client"

import * as React from "react"
import { Progress } from "@/components/ui/progress"
import { Crown, Sparkles, Target } from "lucide-react"

export function XpProgress() {
  const xp = 1250
  const nextLevelXp = 2000
  const progress = (xp / nextLevelXp) * 100

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-secondary font-black text-xs uppercase tracking-widest">
            <Crown className="h-4 w-4" /> Scholar Level 4
          </div>
          <h4 className="text-2xl font-black text-primary">Elite Aspirant</h4>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-primary">{xp} <span className="text-xs text-muted-foreground font-normal">/ {nextLevelXp} XP</span></div>
          <p className="text-[9px] font-black uppercase text-secondary tracking-tighter">750 XP to Next Rank</p>
        </div>
      </div>
      
      <div className="relative">
        <Progress value={progress} className="h-4 bg-muted border-2 border-muted" />
        <div className="absolute -top-1 -right-1">
          <div className="h-6 w-6 bg-secondary rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <Sparkles className="h-3 w-3 text-primary" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-2">
         {[
           { label: "Quizzes", val: "12", icon: Target },
           { label: "Accuracy", val: "94%", icon: Target },
           { label: "Rank", val: "#42", icon: Crown }
         ].map((stat, i) => (
           <div key={i} className="bg-primary/5 p-4 rounded-2xl border border-primary/5 text-center">
              <div className="text-lg font-black text-primary">{stat.val}</div>
              <div className="text-[8px] font-bold uppercase text-muted-foreground tracking-widest">{stat.label}</div>
           </div>
         ))}
      </div>
    </div>
  )
}
