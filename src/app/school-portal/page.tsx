
"use client"

import * as React from "react"
import { Building2, Users2, Trophy, BarChart3, ShieldCheck, ArrowRight, Star, Database, CheckCircle2, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function SchoolPortalPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 p-12">
          <Building2 className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center lg:text-left">
          <div className="max-w-4xl space-y-8">
            <Badge className="bg-secondary text-primary font-black uppercase tracking-widest px-4 py-1">2026 Institutional Authority</Badge>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">National Institutional <br /><span className="text-secondary italic underline decoration-secondary/10">Merit Shield.</span></h1>
            <p className="text-xl text-white/60 font-light max-w-2xl">
              Empower your school with Bharat's most engaging Olympiad ecosystem. Track scholarly growth, benchmark excellence, and build your institution's 2026 legacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-secondary text-primary font-black h-16 px-12 rounded-2xl shadow-2xl">Register Institution <ArrowRight className="ml-2 h-5 w-5" /></Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-16 px-12 rounded-2xl font-bold backdrop-blur-sm">Download Prospectus</Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            { icon: Users2, title: "1 School = 1000+ Scholars", desc: "Our bulk onboarding system allows schools to register entire grades in minutes.", color: "text-blue-500" },
            { icon: BarChart3, title: "Deep Analytics", desc: "Get school-wise, class-wise, and student-wise performance data for management.", color: "text-purple-500" },
            { icon: ShieldCheck, title: "Official Certification", desc: "Institutions receive the 'National Center of Excellence 2026' authenticated seal.", color: "text-emerald-500" }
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

        <section className="mt-32">
           <div className="text-center mb-16 space-y-4">
              <Badge className="bg-primary/5 text-primary border-primary/10">The National Registry</Badge>
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-primary">Institutional <span className="text-secondary italic">Leaderboard.</span></h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Tracking the intellectual pulse of Bharat's leading educational organizations in 2026.</p>
           </div>

           <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
              <CardHeader className="bg-primary text-white p-10">
                 <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <CardTitle className="text-2xl font-headline">National Rankings 2025-26</CardTitle>
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-secondary">
                       <Database className="h-4 w-4" /> Real-time Analytics Active
                    </div>
                 </div>
              </CardHeader>
              <CardContent className="p-0">
                 <div className="overflow-x-auto">
                    <table className="w-full">
                       <thead className="bg-muted/50 border-b">
                          <tr>
                             <th className="p-6 text-left text-[10px] font-black uppercase text-primary/40 tracking-widest">Rank</th>
                             <th className="p-6 text-left text-[10px] font-black uppercase text-primary/40 tracking-widest">Institution</th>
                             <th className="p-6 text-left text-[10px] font-black uppercase text-primary/40 tracking-widest">Active Scholars</th>
                             <th className="p-6 text-left text-[10px] font-black uppercase text-primary/40 tracking-widest">National Assets</th>
                             <th className="p-6 text-left text-[10px] font-black uppercase text-primary/40 tracking-widest">Status</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y">
                          {[
                            { r: 1, n: "Delhi Public School, RK Puram", s: "850+", a: "42", st: "Verified" },
                            { r: 2, n: "Modern School, Barakhamba", s: "720+", a: "38", st: "Verified" },
                            { r: 3, n: "The Heritage School, Gurugram", s: "680+", a: "31", st: "Vetting" },
                            { r: 4, n: "St. Xavier's Collegiate, Kolkata", s: "590+", a: "25", st: "Verified" },
                            { r: 5, n: "Mayo College, Ajmer", s: "510+", a: "22", st: "Verified" }
                          ].map((school, i) => (
                            <tr key={i} className="hover:bg-primary/5 transition-colors group">
                               <td className="p-6 text-xl font-black text-primary/20 group-hover:text-secondary">{school.r}</td>
                               <td className="p-6 font-bold text-primary">{school.n}</td>
                               <td className="p-6 text-sm font-black text-primary">{school.s}</td>
                               <td className="p-6 text-sm font-black text-secondary">{school.a}</td>
                               <td className="p-6">
                                  <Badge className="bg-emerald-500 text-white font-black uppercase text-[8px]">{school.st}</Badge>
                               </td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </CardContent>
           </Card>
        </section>

        {/* ECOSYSTEM VALUES */}
        <section className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="space-y-10">
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Scalable School <br /><span className="text-secondary italic">Onboarding.</span></h2>
              <div className="space-y-6">
                 {[
                   { t: "Coordinator Dashboard", d: "Self-service portal for teachers to manage student data and results." },
                   { t: "Principal Recognition", d: "National commendations for heads of partner institutions." },
                   { t: "Performance Reports", d: "Comparative analysis of your school vs. National benchmarks." }
                 ].map((val, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-white rounded-3xl border border-border shadow-sm">
                       <CheckCircle2 className="h-6 w-6 text-secondary shrink-0" />
                       <div>
                          <h4 className="font-bold text-primary text-sm">{val.t}</h4>
                          <p className="text-xs text-muted-foreground">{val.d}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
           <div className="relative">
              <div className="aspect-[4/3] bg-primary rounded-[4rem] p-12 text-white flex flex-col justify-center text-center space-y-8 relative overflow-hidden">
                 <div className="absolute inset-0 opacity-10">
                    <GraduationCap className="h-[30rem] w-[30rem] -bottom-10" />
                 </div>
                 <h3 className="text-3xl font-headline font-bold">Empower Your <br />Scholars Today.</h3>
                 <p className="text-white/60 font-light italic">"1 School = 1000 Future Achievers."</p>
                 <Button className="bg-secondary text-primary font-black h-16 rounded-2xl shadow-xl mx-auto px-10">Book 2026 Presentation</Button>
              </div>
           </div>
        </section>
      </div>
    </div>
  )
}
