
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
  ArrowRight,
  BarChart,
  PieChart,
  Activity,
  Fingerprint,
  BrainCircuit,
  Lock,
  Download
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from "@/components/ui/chart"
import { Bar, BarChart as ReBarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts"

const comparisonData = [
  { subject: "Logic", student: 85, national: 65 },
  { subject: "Speed", student: 70, national: 55 },
  { subject: "Accuracy", student: 95, national: 75 },
  { subject: "Concepts", student: 80, national: 60 },
  { subject: "Application", student: 75, national: 50 },
]

const chartConfig = {
  student: {
    label: "Your Performance",
    color: "hsl(var(--secondary))",
  },
  national: {
    label: "National Average",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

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
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6">National Merit <span className="text-secondary italic underline decoration-secondary/10">DNA.</span></h1>
          <p className="text-xl text-white/50 max-w-3xl mx-auto font-light leading-relaxed">
            Verify your national standing, unlock your merit portfolio, and get scientific insights into your academic potential with our psychometric Merit DNA analysis.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-20 -mt-12 relative z-20">
        
        {!showDashboard ? (
          <div className="space-y-12">
            <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-12 lg:p-20 space-y-8">
                    <h2 className="text-4xl font-headline font-bold text-primary">Check Your <br /><span className="text-secondary italic">National Standing.</span></h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Enter your Merit ID or Roll Number to access your personalized dashboard with percentile breakdown and psychometric DNA mapping.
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
                        Access DNA Report <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-center gap-6 text-[10px] text-muted-foreground uppercase tracking-widest font-black">
                      <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-emerald-500" /> AES-256 SECURED</div>
                      <div className="flex items-center gap-2"><Fingerprint className="h-4 w-4 text-secondary" /> MERIT DNA VERIFIED</div>
                    </div>
                  </div>
                  <div className="bg-primary/5 p-12 lg:p-20 flex items-center justify-center border-l">
                    <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
                      {[
                        { label: "Medals", val: "2.5K+", icon: Medal, color: "text-secondary" },
                        { label: "Scholarships", val: "₹25L", icon: Trophy, color: "text-yellow-600" },
                        { label: "Percentile", val: "Elite", icon: TrendingUp, color: "text-blue-600" },
                        { label: "DNA Report", val: "Live", icon: BrainCircuit, color: "text-emerald-600" }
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
                  <Badge className="bg-primary text-white mb-2">Authenticated National View</Badge>
                  <h2 className="text-4xl font-headline font-bold text-primary">Scholastic DNA <span className="text-secondary italic">Dashboard.</span></h2>
               </div>
               <div className="flex gap-4">
                 <Button variant="outline" onClick={() => window.print()} className="rounded-full font-bold">
                   <Download className="mr-2 h-4 w-4" /> Download DNA PDF
                 </Button>
                 <Button variant="ghost" onClick={() => setShowDashboard(false)} className="rounded-full">
                   Switch Merit ID
                 </Button>
               </div>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* DNA Visualization */}
                <Card className="lg:col-span-2 border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
                  <CardHeader className="bg-primary text-white p-8">
                    <CardTitle className="text-xl flex items-center gap-2">
                      <BrainCircuit className="h-5 w-5 text-secondary" /> Psychometric Competency DNA
                    </CardTitle>
                    <CardDescription className="text-white/60">Multi-dimensional analysis of logic, speed, and accuracy.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="h-[400px] w-full">
                      <ChartContainer config={chartConfig} className="h-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={comparisonData}>
                            <PolarGrid stroke="#e2e8f0" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar
                              name="You"
                              dataKey="student"
                              stroke="hsl(var(--secondary))"
                              fill="hsl(var(--secondary))"
                              fillOpacity={0.6}
                            />
                            <Radar
                              name="National"
                              dataKey="national"
                              stroke="hsl(var(--primary))"
                              fill="hsl(var(--primary))"
                              fillOpacity={0.2}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                          </RadarChart>
                        </ResponsiveContainer>
                      </ChartContainer>
                    </div>
                    <div className="flex justify-center gap-8 mt-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-secondary" />
                        <span className="text-xs font-bold text-primary">Your DNA Pattern</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <span className="text-xs font-bold text-muted-foreground">National Average Pattern</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Score Breakdown Sidebar */}
                <div className="space-y-6">
                   <Card className="border-none shadow-xl rounded-[2.5rem] p-8 bg-white text-center">
                      <h4 className="font-bold text-primary mb-6 flex items-center justify-center gap-2">
                        <TrendingUp className="h-5 w-5 text-secondary" /> National Standing
                      </h4>
                      <div className="text-7xl font-black text-primary tabular-nums mb-2">98.4</div>
                      <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Better than 49,200 students</p>
                      <div className="mt-8 pt-8 border-t border-dashed space-y-4">
                         <div className="flex justify-between items-center">
                           <span className="text-xs font-bold text-muted-foreground uppercase">National Rank</span>
                           <span className="text-lg font-black text-primary">#142</span>
                         </div>
                         <div className="flex justify-between items-center">
                           <span className="text-xs font-bold text-muted-foreground uppercase">Merit Tier</span>
                           <Badge className="bg-secondary text-secondary-foreground">Elite Scholar</Badge>
                         </div>
                         <div className="flex justify-between items-center">
                           <span className="text-xs font-bold text-muted-foreground uppercase">State Rank (Delhi)</span>
                           <span className="text-lg font-black text-secondary">#18</span>
                         </div>
                      </div>
                   </Card>
                   
                   <Card className="border-none shadow-xl rounded-[2.5rem] p-8 bg-secondary text-secondary-foreground relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Star className="h-20 w-20 fill-current" />
                      </div>
                      <h4 className="font-bold mb-4">Award Status</h4>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                          <Medal className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-black text-xl leading-none">Silver Medal</p>
                          <p className="text-[10px] uppercase font-bold opacity-60">National Cycle 2024</p>
                        </div>
                      </div>
                      <Button className="w-full mt-6 bg-white text-primary hover:bg-white/90 font-black rounded-xl h-12">
                        Claim Physical Merit Medal
                      </Button>
                   </Card>
                </div>
             </div>

             {/* AI Feedback */}
             <FeedbackTool />
             
             {/* DNA Prediciton Card */}
             <Card className="border-none shadow-2xl rounded-[3rem] p-12 bg-white text-center">
               <div className="max-w-2xl mx-auto space-y-6">
                 <ShieldCheck className="h-12 w-12 text-secondary mx-auto" />
                 <h3 className="text-2xl font-bold text-primary font-headline">Future Merit Path Prediction</h3>
                 <p className="text-muted-foreground leading-relaxed italic">
                   "Based on your high logical synthesis (85%) and concepts (80%), your Merit DNA aligns perfectly with careers in Theoretical Physics and Data Science. You are recommended for the Professor-Scholar Mentorship program."
                 </p>
                 <Button className="bg-primary text-white h-12 px-10 rounded-full font-bold" asChild>
                   <Link href="/mentorship">Explore Mentorship Bridge <ArrowRight className="ml-2 h-4 w-4" /></Link>
                 </Button>
               </div>
             </Card>
          </div>
        )}

        <section className="mt-24 text-center">
           <h3 className="font-headline text-3xl font-bold text-primary mb-12">Institutional Merit Breakdown</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "National Benchmarking", desc: "Compare your DNA pattern against 50,000+ peers nationwide.", icon: Trophy },
                { title: "Psychometric DNA", desc: "Deep dive into your cognitive strengths in specific academic domains.", icon: Target },
                { title: "Blockchain Certification", desc: "Download high-security verified digital merit credentials.", icon: ShieldCheck }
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
