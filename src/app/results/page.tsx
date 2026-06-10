
"use client"

import * as React from "react"
import { FeedbackTool } from "@/components/results/FeedbackTool"
import { useToast } from "@/hooks/use-toast"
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
  Fingerprint,
  BrainCircuit,
  Lock,
  Download,
  Activity,
  Crown,
  Sparkles,
  Zap,
  GraduationCap,
  Package,
  Truck,
  UserPlus,
  Share2,
  CheckCircle2,
  Smartphone,
  LogOut
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from "@/components/ui/chart"
import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts"
import Link from "next/link"
import { useUser, useAuth } from "@/firebase"
import { signOut } from "firebase/auth"

const comparisonData = [
  { subject: "Logic Synthesis", student: 88, national: 68 },
  { subject: "Cognitive Speed", student: 75, national: 58 },
  { subject: "Accuracy DNA", student: 97, national: 78 },
  { subject: "Mastery Index", student: 82, national: 62 },
  { subject: "Application Potential", student: 78, national: 52 },
]

const chartConfig = {
  student: {
    label: "Your DNA Pattern 2026",
    color: "hsl(var(--secondary))",
  },
  national: {
    label: "National Average 2026",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export default function ResultsPage() {
  const { toast } = useToast();
  const { user, loading: userLoading } = useUser()
  const auth = useAuth()
  const [showDashboard, setShowDashboard] = React.useState(false)

  const handleShipMedal = () => {
    toast({
      title: "2026 Medal Claim Authenticated",
      description: "Your physical medal request has been logged. National Jury will verify ranking for 2026 cycle within 48 hours.",
    });
  };

  const handleConsultation = () => {
    toast({
      title: "2026 Consultation Requested",
      description: "A 1-on-1 session request has been sent to our National Academic Strategists for the 2026 cycle.",
    });
  };

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth)
      setShowDashboard(false)
    }
  }

  // Auto-show dashboard if user is logged in
  React.useEffect(() => {
    if (user) {
      setShowDashboard(true)
    }
  }, [user])

  return (
    <div className="bg-[#F7F8FA] min-h-screen pb-24">
      {/* Header - AUTHORITY STYLE */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <Award className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm">
             <Star className="h-4 w-4 text-secondary fill-secondary" />
             <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Authenticated National Merit Portal 2026</span>
          </div>
          <h1 className="font-headline text-5xl md:text-8xl font-bold mb-6 tracking-tighter">2026 <span className="text-secondary italic underline decoration-secondary/10">Merit DNA.</span></h1>
          <p className="text-xl text-white/50 max-w-3xl mx-auto font-light leading-relaxed">
            Verify your national standing with our manual 2026 psychometric analysis. Unlock your unique scholastic DNA mapped against the Ajinkya Standard.
          </p>
        </div>
      </section>

      {/* Portal Access */}
      <div className="container mx-auto px-4 py-20 -mt-12 relative z-20">
        
        {!showDashboard ? (
          <div className="space-y-12">
            <Card className="border-none shadow-2xl rounded-[3.5rem] overflow-hidden bg-white">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-12 lg:p-24 space-y-10">
                    <h2 className="text-4xl font-headline font-bold text-primary tracking-tight">Access Your <br /><span className="text-secondary italic">2026 Scholastic Pulse.</span></h2>
                    <p className="text-muted-foreground leading-relaxed text-lg font-light">
                      Sign-in to authenticate your national identity or enter your unique Roll Number for a preview.
                    </p>
                    <div className="space-y-6">
                      <div className="relative">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/40 mb-2 block ml-2">National Roll Number 2026 (Preview Only)</Label>
                        <input 
                          type="text" 
                          placeholder="e.g. GOH-2026-XXXX" 
                          className="w-full bg-muted/50 border border-border rounded-2xl h-16 px-8 font-black text-xl text-primary focus:ring-4 focus:ring-secondary/20 outline-none transition-all"
                        />
                        <Search className="absolute right-6 bottom-5 text-muted-foreground h-6 w-6" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Button 
                          onClick={() => setShowDashboard(true)}
                          className="h-16 rounded-2xl font-black text-lg hover:scale-[1.02] transition-transform shadow-2xl"
                        >
                          Manual Preview <ArrowRight className="ml-2 h-6 w-6" />
                        </Button>
                        <Button 
                          asChild
                          variant="outline"
                          className="h-16 rounded-2xl font-black text-lg border-primary/20 hover:bg-primary/5"
                        >
                          <Link href="/login">Scholar Login</Link>
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-8 text-[9px] text-muted-foreground uppercase tracking-widest font-black pt-6">
                      <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-emerald-500" /> AES-256 SECURED</div>
                      <div className="flex items-center gap-2"><Fingerprint className="h-4 w-4 text-secondary" /> 2026 VETTING ACTIVE</div>
                    </div>
                  </div>
                  <div className="bg-primary/5 p-12 lg:p-24 flex items-center justify-center border-l">
                    <div className="grid grid-cols-2 gap-8 w-full">
                      {[
                        { label: "Manual Medals", val: "5K+", icon: Medal, color: "text-secondary" },
                        { label: "Elite Fund 2026", val: "₹50L", icon: Trophy, color: "text-yellow-600" },
                        { label: "National Rank", val: "Live", icon: TrendingUp, color: "text-blue-600" },
                        { label: "DNA Mapping", val: "Vetted", icon: BrainCircuit, color: "text-emerald-600" }
                      ].map((item, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-border text-center space-y-4 group hover:-translate-y-2 transition-all">
                          <item.icon className={`h-10 w-10 mx-auto ${item.color}`} />
                          <div className="text-3xl font-black text-primary">{item.val}</div>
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
             <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
               <div className="space-y-2">
                  <Badge className="bg-primary text-white font-black px-4 py-1">2026 Authenticated View: {user ? user.displayName : "Preview Mode"}</Badge>
                  <h2 className="text-5xl font-headline font-bold text-primary">National <span className="text-secondary italic">DNA Dashboard 2026.</span></h2>
               </div>
               <div className="flex gap-4">
                 <Button variant="outline" onClick={() => window.print()} className="rounded-full font-bold h-12 px-8 border-primary/20">
                   <Download className="mr-2 h-4 w-4" /> Download DNA Manual
                 </Button>
                 <Button variant="ghost" onClick={handleLogout} className="rounded-full text-muted-foreground font-bold flex items-center gap-2">
                   <LogOut className="h-4 w-4" /> Logout Securely
                 </Button>
               </div>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* DNA Visualization */}
                <Card className="lg:col-span-8 border-none shadow-2xl rounded-[3.5rem] bg-white overflow-hidden">
                  <CardHeader className="bg-primary text-white p-12 relative border-none">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Activity className="h-32 w-32" />
                    </div>
                    <CardTitle className="text-2xl flex items-center gap-3">
                      <BrainCircuit className="h-7 w-7 text-secondary" /> Psychometric DNA Profile 2026
                    </CardTitle>
                    <CardDescription className="text-white/60 text-base">Multi-dimensional 2026 analysis mapped against the National Scholar Average.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-12">
                    <div className="h-[450px] w-full">
                      <ChartContainer config={chartConfig} className="h-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={comparisonData}>
                            <PolarGrid stroke="#e2e8f0" strokeWidth={2} />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: "#1C315E", fontSize: 13, fontWeight: 800 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar
                              name="Your Profile 2026"
                              dataKey="student"
                              stroke="hsl(var(--secondary))"
                              fill="hsl(var(--secondary))"
                              fillOpacity={0.5}
                              strokeWidth={3}
                            />
                            <Radar
                              name="National Average 2026"
                              dataKey="national"
                              stroke="hsl(var(--primary))"
                              fill="hsl(var(--primary))"
                              fillOpacity={0.15}
                              strokeWidth={2}
                              strokeDasharray="5 5"
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                          </RadarChart>
                        </ResponsiveContainer>
                      </ChartContainer>
                    </div>
                    <div className="flex justify-center gap-12 mt-10 border-t pt-10">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-secondary shadow-lg shadow-secondary/30" />
                        <span className="text-sm font-black text-primary">2026 Elite DNA Match</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-primary/20 border-2 border-primary/40" />
                        <span className="text-sm font-bold text-muted-foreground">2026 Benchmark</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Score Breakdown Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                   <Card className="border-none shadow-2xl rounded-[3rem] p-12 bg-white text-center group hover:bg-primary transition-all duration-500">
                      <h4 className="font-black text-primary group-hover:text-white mb-8 flex items-center justify-center gap-2 uppercase tracking-widest text-xs transition-colors">
                        <TrendingUp className="h-5 w-5 text-secondary" /> National Standing 2026
                      </h4>
                      <div className="text-8xl font-black text-primary group-hover:text-secondary tabular-nums mb-4 transition-colors">99.1</div>
                      <p className="text-sm font-black uppercase text-secondary tracking-widest">Better than 99,100 Scholars</p>
                      <div className="mt-10 pt-10 border-t border-dashed space-y-6">
                         <div className="flex justify-between items-center">
                           <span className="text-xs font-bold text-muted-foreground uppercase group-hover:text-white/60 transition-colors">National Rank</span>
                           <span className="text-2xl font-black text-primary group-hover:text-white transition-colors">#82</span>
                         </div>
                         <div className="flex justify-between items-center">
                           <span className="text-xs font-bold text-muted-foreground uppercase group-hover:text-white/60 transition-colors">Merit Tier</span>
                           <Badge className="bg-secondary text-secondary-foreground font-black px-4 py-1">2026 Elite Scholar</Badge>
                         </div>
                         <div className="flex justify-between items-center">
                           <span className="text-xs font-bold text-muted-foreground uppercase group-hover:text-white/60 transition-colors">Scholarship Eligibility</span>
                           <span className="text-2xl font-black text-emerald-500 group-hover:text-emerald-400 transition-colors">Qualified</span>
                         </div>
                      </div>
                   </Card>
                   
                   {/* VIRAL MERIT CARD PREVIEW */}
                   <Card className="border-none shadow-2xl rounded-[3rem] p-8 bg-secondary text-primary-foreground relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-20">
                        <Share2 className="h-20 w-20" />
                      </div>
                      <Badge className="bg-primary text-white font-black mb-4">SOCIAL ASSET 2026</Badge>
                      <h4 className="text-xl font-bold mb-4">Viral Merit Card</h4>
                      <p className="text-xs text-primary/70 leading-relaxed mb-6 font-medium">
                        Share your child's 2026 achievement DNA on WhatsApp & LinkedIn with our elite social asset.
                      </p>
                      <Button className="w-full bg-primary text-white h-12 rounded-xl font-black flex items-center gap-2">
                         <Smartphone className="h-4 w-4" /> 2026 WhatsApp Card
                      </Button>
                   </Card>
                </div>
             </div>

             {/* ELITE UPGRADES - MANUAL COUNSELING & PHYSICAL MEDALS */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10">
                <Card className="border-none shadow-2xl rounded-[3rem] p-10 bg-white border-t-8 border-secondary flex flex-col items-center text-center">
                   <Package className="h-16 w-16 text-secondary mb-6" />
                   <h3 className="text-2xl font-bold text-primary mb-2">Claim 2026 Gold Medal</h3>
                   <p className="text-sm text-muted-foreground mb-8">As a 2026 National Rank holder, claim your manually engraved physical medal of honor.</p>
                   <Button onClick={handleShipMedal} className="w-full bg-primary text-white h-14 rounded-2xl font-black shadow-xl">
                      Ship My 2026 Medal <Truck className="ml-2 h-5 w-5" />
                   </Button>
                </Card>

                <Card className="border-none shadow-2xl rounded-[3rem] p-10 bg-white border-t-8 border-emerald-500 flex flex-col items-center text-center">
                   <UserPlus className="h-16 w-16 text-emerald-500 mb-6" />
                   <h3 className="text-2xl font-bold text-primary mb-2">2026 Expert Review</h3>
                   <p className="text-sm text-muted-foreground mb-8">Book a 1-on-1 session with our National Jury for the 2026 cycle.</p>
                   <Button onClick={handleConsultation} variant="outline" className="w-full border-emerald-500 text-emerald-600 h-14 rounded-2xl font-black hover:bg-emerald-50">
                      2026 Consultation <ArrowRight className="ml-2 h-5 w-5" />
                   </Button>
                </Card>
             </div>

             {/* AI Feedback - AJINKYA ENGINE */}
             <div className="pt-20">
               <FeedbackTool />
             </div>
          </div>
        )}
      </div>
    </div>
  )
}
