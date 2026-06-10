
"use client"

import * as React from "react"
import { Heart, Activity, Target, ShieldCheck, Star, ArrowRight, BarChart3, TrendingUp, Lightbulb, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ParentPortalPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 opacity-10 p-12">
          <Heart className="h-96 w-96 fill-secondary" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <Badge className="bg-secondary text-primary font-black uppercase tracking-widest px-4 py-1">Parent Trust Pillar 2026</Badge>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">Your Child's <br /><span className="text-secondary italic">Scholastic Pulse.</span></h1>
            <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">
              Benchmark your child's cognitive potential with India's most rigorous evaluation framework. We provide clarity, mapping strengths and weaknesses beyond just marks.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Button size="lg" className="bg-secondary text-primary font-black h-16 px-12 rounded-2xl shadow-2xl">Access Child DNA Report</Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-16 px-12 rounded-2xl font-bold backdrop-blur-sm">View Success Stories</Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {[
             { icon: TrendingUp, title: "Growth Tracking", desc: "Visual growth charts showing monthly intellectual evolution.", color: "text-blue-500" },
             { icon: Lightbulb, title: "Motivational Insights", desc: "Personalized advice from experts to keep your child engaged.", color: "text-yellow-500" },
             { icon: ShieldCheck, title: "Verified Credentials", desc: "Every certificate is a permanent record in our National Ledger.", color: "text-emerald-500" }
           ].map((item, i) => (
             <Card key={i} className="border-none shadow-xl rounded-[2.5rem] bg-white p-10 group hover:-translate-y-2 transition-all">
               <div className={`h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${item.color}`}>
                 <item.icon className="h-8 w-8" />
               </div>
               <h3 className="text-2xl font-headline font-bold text-primary mb-4">{item.title}</h3>
               <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
             </Card>
           ))}
        </div>

        {/* THE DNA PREVIEW */}
        <section className="mt-32">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-7 space-y-10">
                 <Badge className="bg-primary/5 text-primary border-primary/10">The Parent Dashboard</Badge>
                 <h2 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">Insight Beyond <br /><span className="text-secondary italic">Percentage.</span></h2>
                 <p className="text-xl text-muted-foreground font-light leading-relaxed">
                    Our performance analytics don't just tell you the score. We map your child's accuracy, speed, and conceptual depth against the top 1% national average.
                 </p>
                 <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { icon: BarChart3, t: "Accuracy DNA", d: "Mapping consistency across topics." },
                      { icon: Target, t: "Subject Strengths", d: "Identifying natural leanings early." },
                      { icon: Activity, t: "Engagement Pulse", d: "Tracking daily study consistency." },
                      { icon: Star, t: "Merit Tiering", d: "Aspirant to National Asset mapping." }
                    ].map((feat, i) => (
                       <li key={i} className="flex gap-4">
                          <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-secondary shrink-0">
                             <feat.icon className="h-5 w-5" />
                          </div>
                          <div>
                             <h5 className="font-bold text-primary text-sm">{feat.t}</h5>
                             <p className="text-[10px] text-muted-foreground">{feat.d}</p>
                          </div>
                       </li>
                    ))}
                 </ul>
              </div>
              <div className="lg:col-span-5">
                 <Card className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden p-4">
                    <div className="bg-muted/30 rounded-[2.5rem] p-10 space-y-8 border">
                       <div className="flex items-center gap-4">
                          <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-xl">
                             <TrendingUp className="h-7 w-7 text-secondary" />
                          </div>
                          <div>
                             <div className="text-xs font-black text-primary/40 uppercase tracking-widest">Growth Curve</div>
                             <div className="text-xl font-headline font-bold text-primary">Scholastic Milestone</div>
                          </div>
                       </div>
                       <div className="h-48 bg-primary/5 rounded-2xl flex items-end justify-between p-6 gap-2">
                          {[40, 65, 55, 85, 75, 95].map((h, i) => (
                             <div key={i} className="flex-1 bg-primary rounded-t-xl group relative cursor-pointer hover:bg-secondary transition-colors" style={{ height: `${h}%` }}>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-white text-[8px] px-2 py-1 rounded font-black">{h}%</div>
                             </div>
                          ))}
                       </div>
                       <div className="text-center">
                          <p className="text-xs font-medium text-muted-foreground italic">"Your child is performing better than 92% of students in Mathematics."</p>
                       </div>
                    </div>
                 </Card>
              </div>
           </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="mt-32">
           <Card className="bg-primary text-white rounded-[4rem] p-12 lg:p-24 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-5 p-12">
                 <ShieldCheck className="h-96 w-96" />
              </div>
              <div className="relative z-10 text-center space-y-10 max-w-4xl mx-auto">
                 <h3 className="text-4xl md:text-6xl font-headline font-bold">This Platform Genuinely <br /><span className="text-secondary italic">Improves My Child.</span></h3>
                 <p className="text-xl text-white/60 font-light italic leading-relaxed">
                    "The journey from a student to a national asset starts with the right mapping. Join 50,000+ parents who trust the Gurukul Excellence Network."
                 </p>
                 <div className="flex flex-col sm:flex-row justify-center gap-6">
                    <Button size="lg" className="bg-secondary text-primary font-black h-16 px-12 rounded-2xl shadow-xl">Enroll My Child for 2026</Button>
                    <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-16 px-12 rounded-2xl font-bold">Search Merit ID</Button>
                 </div>
              </div>
           </Card>
        </section>
      </div>
    </div>
  )
}
