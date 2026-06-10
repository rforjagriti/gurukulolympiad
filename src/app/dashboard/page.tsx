
"use client"

import * as React from "react"
import { StreakCard } from "@/components/gamification/StreakCard"
import { XpProgress } from "@/components/gamification/XpProgress"
import { 
  Trophy, 
  Target, 
  Zap, 
  Gamepad2, 
  Users2, 
  Layout, 
  MessageSquare, 
  Calendar,
  ArrowRight,
  ShieldCheck,
  Star,
  BrainCircuit,
  Gift
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useUser } from "@/firebase"

export default function DashboardPage() {
  const { user } = useUser()

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* ELITE DASHBOARD HEADER */}
      <section className="bg-primary py-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <BrainCircuit className="absolute -bottom-10 -right-10 h-64 w-64" />
        </div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2 text-center md:text-left">
            <Badge className="bg-secondary text-primary font-black uppercase tracking-[0.2em] text-[10px]">National Scholar Arena 2026</Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold">Welcome back, <span className="text-secondary">{user?.displayName || "Scholar"}</span>!</h1>
            <p className="text-white/60 font-light italic">"Consistency is the path to the National Merit Ledger."</p>
          </div>
          <div className="flex gap-4">
             <div className="bg-white/10 backdrop-blur-xl p-4 rounded-[2rem] border border-white/10 text-center min-w-[120px]">
                <div className="text-2xl font-black text-secondary">#82</div>
                <div className="text-[9px] font-black uppercase tracking-widest text-white/40">National Rank</div>
             </div>
             <div className="bg-white/10 backdrop-blur-xl p-4 rounded-[2rem] border border-white/10 text-center min-w-[120px]">
                <div className="text-2xl font-black text-emerald-400">12.5K</div>
                <div className="text-[9px] font-black uppercase tracking-widest text-white/40">Total XP</div>
             </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: RETENTION & GAMIFICATION */}
          <div className="lg:col-span-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <StreakCard />
               <Card className="border-none shadow-xl rounded-[2.5rem] bg-white p-8">
                  <XpProgress />
               </Card>
            </div>

            {/* DAILY MISSIONS */}
            <Card className="border-none shadow-xl rounded-[3rem] overflow-hidden bg-white">
              <CardHeader className="bg-primary/5 p-10 flex flex-row items-center justify-between border-b">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-headline font-bold text-primary flex items-center gap-2">
                    <Target className="h-5 w-5 text-secondary" /> Daily Missions
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">Complete goals to unlock 2026 badges.</p>
                </div>
                <Badge variant="outline" className="border-primary/20 text-primary">3 / 5 Done</Badge>
              </CardHeader>
              <CardContent className="p-10 space-y-6">
                {[
                  { t: "Math Sprint", d: "Solve 5 Algebra problems.", xp: "+20", done: true },
                  { t: "Logic Battle", d: "Participate in 1 Live Quiz.", xp: "+50", done: true },
                  { t: "Concept Master", d: "Read Class 6 Science Manual.", xp: "+30", done: true },
                  { t: "Weekly Challenge", d: "Submit Essay for 2026 Prep.", xp: "+150", done: false },
                  { t: "Drona Inquiry", d: "Ask Drona IQ 1 Question.", xp: "+20", done: false }
                ].map((mission, i) => (
                  <div key={i} className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${mission.done ? 'bg-primary/5 border-primary/10 opacity-60' : 'bg-white border-border hover:border-primary/20 hover:shadow-lg'}`}>
                    <div className="flex items-center gap-4">
                       <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${mission.done ? 'bg-emerald-500 text-white' : 'bg-muted text-primary'}`}>
                          {mission.done ? <ShieldCheck className="h-5 w-5" /> : <Zap className="h-5 w-5" />}
                       </div>
                       <div>
                          <h5 className="font-bold text-sm text-primary">{mission.t}</h5>
                          <p className="text-[10px] text-muted-foreground">{mission.d}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <div className="text-xs font-black text-secondary">{mission.xp} XP</div>
                       {!mission.done && <Button variant="ghost" size="sm" className="h-6 text-[8px] font-black uppercase text-primary">Go</Button>}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* UPCOMING LEAGUES */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <Card className="p-8 rounded-[2.5rem] bg-white border border-border text-center space-y-4 hover:-translate-y-2 transition-all cursor-pointer group">
                  <Gamepad2 className="h-10 w-10 text-blue-500 mx-auto group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-primary text-sm">League Battles</h4>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-black">Opens in 2h 40m</p>
               </Card>
               <Card className="p-8 rounded-[2.5rem] bg-white border border-border text-center space-y-4 hover:-translate-y-2 transition-all cursor-pointer group">
                  <Users2 className="h-10 w-10 text-purple-500 mx-auto group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-primary text-sm">School War</h4>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-black">500 Schools Active</p>
               </Card>
               <Card className="p-8 rounded-[2.5rem] bg-white border border-border text-center space-y-4 hover:-translate-y-2 transition-all cursor-pointer group">
                  <Gift className="h-10 w-10 text-emerald-500 mx-auto group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-primary text-sm">Reward Vault</h4>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-black">2 Unlocks Available</p>
               </Card>
            </div>
          </div>

          {/* RIGHT: LEADERBOARD & NOTIFICATIONS */}
          <div className="lg:col-span-4 space-y-10">
             <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                <CardHeader className="bg-secondary p-8 text-primary">
                   <CardTitle className="text-lg font-headline font-bold flex items-center gap-2 uppercase tracking-tighter">
                      <Trophy className="h-5 w-5" /> National Leaderboard
                   </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                   <div className="p-8 bg-primary text-white flex items-center justify-between border-b border-white/5">
                      <div className="flex items-center gap-4">
                         <div className="h-12 w-12 rounded-full border-4 border-secondary overflow-hidden">
                            <img src="https://picsum.photos/seed/p1/100/100" className="object-cover" />
                         </div>
                         <div>
                            <div className="text-xs font-black text-secondary uppercase tracking-widest">You</div>
                            <div className="font-headline font-bold">Rahul Pratap</div>
                         </div>
                      </div>
                      <div className="text-right">
                         <div className="text-xl font-black text-secondary">#82</div>
                         <div className="text-[8px] font-black uppercase text-white/40 tracking-widest">Standing</div>
                      </div>
                   </div>
                   <div className="p-4 space-y-2">
                      {[
                        { r: 1, n: "Aarav S.", xp: "25,400", s: "DPS Delhi" },
                        { r: 2, n: "Ishani M.", xp: "22,100", s: "Modern School" },
                        { r: 3, n: "Kabir D.", xp: "21,800", s: "Heritage" },
                        { r: 4, n: "Ananya R.", xp: "19,500", s: "St. Xavier's" },
                        { r: 5, n: "Vihaan K.", xp: "18,200", s: "Mayo College" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-muted transition-colors group">
                           <div className="flex items-center gap-4">
                              <span className="text-xs font-black text-muted-foreground w-4">{item.r}</span>
                              <div>
                                 <div className="text-xs font-bold text-primary group-hover:text-secondary">{item.n}</div>
                                 <div className="text-[8px] font-medium text-muted-foreground">{item.s}</div>
                              </div>
                           </div>
                           <div className="text-[10px] font-black text-primary">{item.xp} <span className="text-[8px] text-muted-foreground">XP</span></div>
                        </div>
                      ))}
                   </div>
                   <div className="p-6 border-t text-center">
                      <Button variant="link" className="text-primary font-black text-[10px] uppercase tracking-[0.2em] group">
                         Full National Ranking <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                   </div>
                </CardContent>
             </Card>

             {/* ANNOUNCEMENTS */}
             <div className="space-y-6">
                <h4 className="font-black text-primary text-xs uppercase tracking-[0.3em] ml-2">Intelligence Feed</h4>
                {[
                  { icon: Calendar, t: "Mathematics Olympiad", d: "Enrollment closing in 48 hours for 2026." },
                  { icon: Star, t: "Badge Unlocked!", d: "You've earned the 'Socratic Thinker' medal." },
                  { icon: MessageSquare, t: "Mentor Insight", d: "Prof. Iyer posted a new Logic Masterclass." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-6 bg-white rounded-3xl border border-border shadow-sm hover:shadow-lg transition-all">
                     <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                        <item.icon className="h-5 w-5" />
                     </div>
                     <div>
                        <h5 className="font-bold text-primary text-xs">{item.t}</h5>
                        <p className="text-[10px] text-muted-foreground leading-relaxed">{item.d}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
