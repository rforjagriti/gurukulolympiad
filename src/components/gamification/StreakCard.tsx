
"use client"

import * as React from "react"
import { Flame, Zap, Trophy, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function StreakCard() {
  const [streak, setStreak] = React.useState(5)
  const days = ["M", "T", "W", "T", "F", "S", "S"]
  const currentDay = 4 // Friday (Index 4)

  return (
    <Card className="border-none shadow-2xl rounded-[2.5rem] bg-gradient-to-br from-orange-500 to-red-600 text-white overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
        <Flame className="h-32 w-32" />
      </div>
      <CardContent className="p-8 relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="space-y-1">
            <Badge className="bg-white/20 text-white border-none font-black text-[9px] uppercase tracking-widest">Daily Grind</Badge>
            <h3 className="text-3xl font-black flex items-center gap-2">
              {streak} Day Streak <Flame className="h-6 w-6 text-yellow-300 fill-yellow-300 animate-bounce" />
            </h3>
          </div>
          <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-xl">
             <Zap className="h-6 w-6 text-yellow-300 fill-yellow-300" />
          </div>
        </div>

        <div className="flex justify-between gap-2">
          {days.map((day, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-black text-xs transition-all ${i <= currentDay ? 'bg-yellow-400 text-primary shadow-lg shadow-yellow-400/20' : 'bg-white/10 text-white/40'}`}>
                {i <= currentDay ? <Flame className="h-4 w-4" /> : day}
              </div>
              <span className="text-[8px] font-bold opacity-60 uppercase">{day}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
           <div className="flex items-center gap-2 text-[10px] font-bold">
              <Trophy className="h-4 w-4 text-yellow-300" /> +50 XP Today
           </div>
           <p className="text-[10px] font-medium text-white/60">Come back tomorrow to keep it alive!</p>
        </div>
      </CardContent>
    </Card>
  )
}
