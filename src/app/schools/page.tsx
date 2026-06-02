
"use client"

import { ShieldCheck, Building, Trophy, Target, Star, ArrowRight, BarChart3, Medal, MapPin, Globe2, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

const topSchools = [
  { name: "Delhi Public School, RK Puram", city: "New Delhi", scholars: "450+", rank: 1, color: "border-secondary" },
  { name: "Modern School, Barakhamba", city: "New Delhi", scholars: "380+", rank: 2, color: "border-slate-200" },
  { name: "The Heritage School", city: "Gurugram", scholars: "350+", rank: 3, color: "border-amber-700" },
  { name: "St. Xavier's Collegiate School", city: "Kolkata", scholars: "320+", rank: 4, color: "border-muted" },
]

export default function SchoolsPage() {
  const { toast } = useToast();

  const handleDownloadAsset = () => {
    toast({
      title: "Generating Asset Pack...",
      description: "Institutional badge and prospectus kit being prepared for download.",
    });
  };

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Building className="absolute -top-10 -right-10 h-[40rem] w-[40rem]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 text-secondary fill-secondary" />
            <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Institutional Merit Shield</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-8 tracking-tighter">Centers of <br /><span className="text-secondary italic underline decoration-secondary/10">Excellence.</span></h1>
          <p className="text-xl text-white/50 max-w-3xl mx-auto font-light leading-relaxed">
            Elevating partner schools to National Academic Powerhouses. The Merit Shield tracks institutional excellence and intellectual growth across India.
          </p>
        </div>
      </section>

      {/* Real-time Insights Bar */}
      <div className="bg-white border-b py-6 no-print">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-12">
           <div className="flex items-center gap-3">
              <Globe2 className="h-5 w-5 text-secondary" />
              <span className="text-xs font-bold text-primary uppercase tracking-widest">500+ Schools Onboarded</span>
           </div>
           <div className="flex items-center gap-3">
              <Activity className="h-5 w-5 text-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Live Analytics Active</span>
           </div>
           <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-secondary" />
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Manual Vetting Verified</span>
           </div>
        </div>
      </div>

      {/* Ranking List */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">National Institutional Ranking 2024-25</h2>
                <Badge className="bg-emerald-500 text-white animate-pulse">Live Updates</Badge>
              </div>
              
              <div className="space-y-4">
                {topSchools.map((school, i) => (
                  <div key={i} className={`p-8 bg-white rounded-[2.5rem] border-l-8 ${school.color} shadow-sm hover:shadow-xl transition-all flex items-center justify-between group`}>
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center font-black text-2xl text-primary">
                        {school.rank}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors">{school.name}</h4>
                        <p className="text-sm text-muted-foreground flex items-center gap-2"><MapPin className="h-3 w-3" /> {school.city}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-primary">{school.scholars}</div>
                      <div className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Active Scholars</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* VIRAL SOCIAL ASSET TEASER FOR SCHOOLS */}
              <Card className="bg-primary text-white p-12 rounded-[3.5rem] mt-12 overflow-hidden relative">
                 <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Star className="h-32 w-32" />
                 </div>
                 <div className="relative z-10 space-y-6">
                    <h3 className="text-3xl font-headline font-bold">The "Institutional Honor" Pack</h3>
                    <p className="text-lg text-white/60 leading-relaxed font-light">
                       Top ranked schools receive a digital "Center of Excellence" badge, designed specifically for your school's website and prospectus. Leverage the Ajinkya Standard to build parental trust.
                    </p>
                    <Button onClick={handleDownloadAsset} className="bg-secondary text-primary font-black h-12 px-8 rounded-xl shadow-xl">Download School Asset Pack</Button>
                 </div>
              </Card>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <Card className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden">
                <CardHeader className="bg-primary text-white p-8">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-secondary" /> Partner Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  {[
                    { title: "Merit Shield", icon: Medal, desc: "A physical national trophy for the top 50 schools." },
                    { title: "Institutional Analytics", icon: BarChart3, desc: "Deep comparative data for school management." },
                    { title: "Brilliance Pulse", icon: Target, desc: "Your school featured on our National Heatmap." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h5 className="font-bold text-primary text-sm">{item.title}</h5>
                        <p className="text-[10px] text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                  <Button asChild className="w-full h-14 bg-secondary text-secondary-foreground font-black rounded-2xl shadow-xl mt-4">
                    <Link href="/registration">Onboard Your School <ArrowRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                </CardContent>
              </Card>

              <div className="p-10 bg-[#1C5D80] rounded-[3rem] text-white space-y-4">
                <Star className="h-8 w-8 text-secondary fill-secondary" />
                <h4 className="text-xl font-bold">Center of Excellence</h4>
                <p className="text-xs text-white/60 leading-relaxed italic">
                  "Being ranked in the top 10 Gurukul schools has redefined our identity. It's now the standard our parents expect."
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-secondary">— Principal, DPS RK Puram</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
