
"use client"

import * as React from "react"
import { Users2, MessageSquare, Trophy, Zap, Globe2, School, Search, Hash, BrainCircuit, Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

const clubs = [
  { name: "Math Legends", members: "12.5K", icon: Hash, color: "bg-blue-500" },
  { name: "Science Ninjas", members: "8.2K", icon: Zap, color: "bg-emerald-500" },
  { name: "Creative Authors", members: "5.1K", icon: MessageSquare, color: "bg-orange-500" },
  { name: "GK Masters", members: "9.4K", icon: Globe2, color: "bg-purple-500" },
]

export default function CommunityPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 p-12">
          <Users2 className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <Badge className="bg-secondary text-primary font-black uppercase tracking-widest px-4 py-1">Scholastic Community Arena</Badge>
            <h1 className="text-5xl md:text-8xl font-headline font-bold leading-tight">The Ecosystem <br /><span className="text-secondary italic underline decoration-secondary/10">is Alive.</span></h1>
            <p className="text-xl text-white/60 font-light">
              Connect with India's brightest young minds. Join elite student clubs, participate in peer battles, and share your merit cards with the world.
            </p>
            <div className="relative max-w-xl mx-auto">
               <Input 
                 placeholder="Search Student Clubs or School Communities..." 
                 className="h-16 rounded-2xl bg-white/5 border-white/20 text-white font-bold px-12 backdrop-blur-xl"
               />
               <Search className="absolute left-4 top-5 h-6 w-6 text-white/40" />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: COMMUNITY FEED/CLUBS */}
          <div className="lg:col-span-8 space-y-12">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {clubs.map((club, i) => (
                  <Card key={i} className="border-none shadow-xl rounded-[2.5rem] bg-white p-8 group hover:-translate-y-1 transition-all">
                     <div className="flex items-center justify-between mb-8">
                        <div className={`h-16 w-16 rounded-2xl flex items-center justify-center text-white shadow-xl ${club.color} group-hover:scale-110 transition-transform`}>
                           <club.icon className="h-8 w-8" />
                        </div>
                        <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest border-primary/20 text-primary">{club.members} Scholars</Badge>
                     </div>
                     <h3 className="text-2xl font-headline font-bold text-primary mb-2">{club.name}</h3>
                     <p className="text-xs text-muted-foreground leading-relaxed mb-6 italic">Join the national conversation on advanced logic and conceptual synthesis.</p>
                     <Button className="w-full bg-primary text-white font-black h-12 rounded-xl shadow-lg">Join Elite Club</Button>
                  </Card>
                ))}
             </div>

             {/* LIVE CHALLENGE FEED */}
             <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                <CardHeader className="bg-primary text-white p-10">
                   <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl font-headline flex items-center gap-2">
                         <BrainCircuit className="h-6 w-6 text-secondary" /> Challenge Arena
                      </CardTitle>
                      <Badge className="bg-emerald-500 text-white animate-pulse">Live Now</Badge>
                   </div>
                </CardHeader>
                <CardContent className="p-10 space-y-8">
                   {[
                     { user: "Arjun Singh", activity: "posted a challenge", t: "Can someone solve this Class 8 Physics paradox?", comments: 42 },
                     { user: "DPS RK Puram", activity: "issued a School Battle", t: "Mathematics Blitz: Top 50 Schools. Join the duel.", comments: 128 },
                     { user: "Gurukul Office", activity: "shared a Merit Card", t: "Congratulations to Rahul Pratap for National Rank #1.", comments: 85 }
                   ].map((post, i) => (
                      <div key={i} className="flex gap-6 pb-8 border-b last:border-0 last:pb-0 group">
                         <div className="h-14 w-14 rounded-2xl bg-muted shrink-0 overflow-hidden border border-primary/5">
                            <img src={`https://picsum.photos/seed/u${i}/100/100`} />
                         </div>
                         <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-2">
                               <span className="text-xs font-black text-primary">{post.user}</span>
                               <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">{post.activity}</span>
                            </div>
                            <h4 className="text-lg font-bold text-primary group-hover:text-secondary transition-colors cursor-pointer">{post.t}</h4>
                            <div className="flex items-center gap-6 pt-2">
                               <div className="flex items-center gap-1 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
                                  <MessageSquare className="h-4 w-4" /> {post.comments} Comments
                               </div>
                               <div className="flex items-center gap-1 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
                                  <Star className="h-4 w-4 text-secondary" /> High Engagement
                               </div>
                            </div>
                         </div>
                      </div>
                   ))}
                </CardContent>
             </Card>
          </div>

          {/* RIGHT: NATIONAL FEEDS & SOCIAL */}
          <div className="lg:col-span-4 space-y-10">
             <Card className="border-none shadow-2xl rounded-[3rem] p-10 bg-white text-center">
                <Trophy className="h-16 w-16 text-secondary mx-auto mb-6 animate-bounce" />
                <h4 className="text-xl font-bold text-primary mb-4 uppercase tracking-tighter">Hall of Fame</h4>
                <div className="space-y-4">
                   {[1,2,3].map(i => (
                     <div key={i} className="flex items-center gap-4 p-4 bg-primary/5 rounded-2xl border border-dashed border-primary/10">
                        <div className="h-10 w-10 rounded-full border-2 border-secondary overflow-hidden">
                           <img src={`https://picsum.photos/seed/h${i}/100/100`} />
                        </div>
                        <div className="text-left">
                           <div className="text-[10px] font-black text-primary">Scholar Name</div>
                           <div className="text-[8px] font-bold text-secondary uppercase">Class {i} National Topper</div>
                        </div>
                     </div>
                   ))}
                </div>
                <Button variant="outline" className="w-full mt-8 rounded-xl font-bold border-primary/20 hover:bg-muted">View Hall of Fame</Button>
             </Card>

             <Card className="border-none shadow-2xl rounded-[3rem] p-10 bg-secondary text-primary relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                   <School className="h-20 w-20" />
                </div>
                <Badge className="bg-primary text-white font-black mb-4">SCHOOL BATTLES</Badge>
                <h4 className="text-2xl font-bold mb-4">Regional Duel: UP vs Uttarakhand</h4>
                <p className="text-xs text-primary/70 leading-relaxed mb-6 font-medium">
                   Top 500 schools from UP and UK are battling for the 2026 Institutional Merit Shield.
                </p>
                <Button className="w-full bg-primary text-white h-14 rounded-2xl font-black shadow-xl">Join Your School Battle</Button>
             </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
