
"use client"

import * as React from "react"
import { FeedbackTool } from "@/components/results/FeedbackTool"
import { 
  Award, 
  Search, 
  Trophy, 
  TrendingUp, 
  Target, 
  Medal, 
  Star,
  ShieldCheck,
  LayoutDashboard,
  ArrowRight
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function ResultsPage() {
  const [showDashboard, setShowDashboard] = React.useState(false)

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <Award className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm">
             <Star className="h-4 w-4 text-secondary fill-secondary" />
             <span className="text-[10px] font-black uppercase tracking-widest text-secondary">National Merit Portal</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6">The Hall of <span className="text-secondary italic underline decoration-secondary/10">Achievement.</span></h1>
          <p className="text-xl text-white/50 max-w-3xl mx-auto font-light leading-relaxed">
            Verify your national standing, unlock your merit portfolio, and get scientific insights into your academic potential.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-20 -mt-12 relative z-20">
        
        {/* Mock Analytics Dashboard Preview */}
        {!showDashboard ? (
          <div className="space-y-12">
            <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-12 lg:p-20 space-y-8">
                    <h2 className="text-4xl font-headline font-bold text-primary">Check Your <br /><span className="text-secondary italic">National Standing.</span></h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Enter your Merit ID or Roll Number to access your personalized dashboard with percentile breakdown and subject-wise mastery analysis.
                    </p>
                    <div className="space-y-4">
                      <div className="relative">
                        <input 
                          type="text" 
                          placeholder="Merit ID (e.g., GOH-2025-XXXX)" 
                          className="w-full bg-muted/50 border border-border rounded-2xl h-16 px-6 font-bold focus:ring-2 focus:ring-primary outline-none transition-all"
                        />
                        <Search className="absolute right-6 top-5 text-muted-foreground h-6 w-6" />
                      </div>
                      <Button 
                        onClick={() => setShowDashboard(true)}
                        className="w-full bg-primary text-white h-16 rounded-2xl font-black text-lg hover:scale-[1.02] transition-transform shadow-xl shadow-primary/10"
                      >
                        Access Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black text-center flex items-center justify-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" /> SECURED BY GURUKUL NATIONAL DATABASE
                    </p>
                  </div>
                  <div className="bg-primary/5 p-12 lg:p-20 flex items-center justify-center border-l">
                    <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
                      {[
                        { label: "Medals", val: "2.5K+", icon: Medal, color: "text-secondary" },
                        { label: "Scholarships", val: "₹25L", icon: Trophy, color: "text-yellow-600" },
                        { label: "Percentile", val: "Elite", icon: TrendingUp, color: "text-blue-600" },
                        { label: "Analysis", val: "AI Hub", icon: Target, color: "text-emerald-600" }
                      ].map((item, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-border text-center space-y-3">
                          <item.icon className={`h-8 w-8 mx-auto ${item.color}`} />
                          <div className="text-2xl font-black text-primary">{item.val}</div>
                          <div className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
             <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
               <div>
                  <Badge className="bg-primary text-white mb-2">Authenticated View</Badge>
                  <h2 className="text-4xl font-headline font-bold text-primary">Student Success <span className="text-secondary italic">Dashboard.</span></h2>
               </div>
               <Button variant="outline" onClick={() => setShowDashboard(false)} className="rounded-full">
                 Switch Account
               </Button>
             </div>
             
             {/* Integrated Tools */}
             <div className="grid grid-cols-1 gap-12">
               <FeedbackTool />
             </div>
          </div>
        )}

        <section className="mt-24 text-center">
           <h3 className="font-headline text-3xl font-bold text-primary mb-12">Institutional Merit Breakdown</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "National Ranking", desc: "Compare your performance against 50,000+ peers nationwide.", icon: Trophy },
                { title: "Subject Mastery", desc: "Deep dive into your strengths in specific academic domains.", icon: Target },
                { title: "Merit Certification", desc: "Download high-security verified digital certificates.", icon: ShieldCheck }
              ].map((item, i) => (
                <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-border shadow-sm hover:shadow-xl transition-all">
                  <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-3">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  )
}
