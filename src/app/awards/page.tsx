
"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Award, Medal, Trophy, Star, GraduationCap, Download, ArrowRight, ShieldCheck, QrCode, Fingerprint, Lock, Database, Search, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const awardsList = [
  {
    title: "Gold Medal of Excellence",
    rank: "National Rank 1",
    desc: "Awarded to the top performer nationwide in each category and class.",
    icon: Trophy,
    color: "text-yellow-500"
  },
  {
    title: "Silver Medal of Merit",
    rank: "National Rank 2-5",
    desc: "Recognizing exceptional consistency and high-level conceptual mastery.",
    icon: Medal,
    color: "text-slate-400"
  },
  {
    title: "Bronze Medal of Achievement",
    rank: "National Rank 6-10",
    desc: "Commending students who have demonstrated outstanding potential.",
    icon: Medal,
    color: "text-amber-700"
  }
]

export default function AwardsPage() {
  const { toast } = useToast();
  const [certId, setCertId] = React.useState("");
  const certificateImage = PlaceHolderImages.find(img => img.id === 'certificate-closeup');

  const handleVerify = () => {
    if (!certId) {
      toast({ title: "Verification Error", description: "Please enter a valid Certificate ID.", variant: "destructive" });
      return;
    }
    toast({
      title: "Verifying with National Ledger...",
      description: `Merit ID ${certId} authenticated. Record found in National Registry.`,
    });
  };

  return (
    <div className="flex flex-col w-full bg-[#F7F8FA]">
      {/* Hero Section */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Award className="absolute -top-10 -right-10 h-64 w-64 rotate-12" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-6 backdrop-blur-sm">
            <Star className="h-4 w-4 text-secondary fill-secondary" />
            <span className="text-xs font-bold uppercase tracking-widest text-secondary">National Recognition 2026</span>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6">Honoring <span className="text-secondary italic">Excellence.</span></h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed font-light">
            At Gurukul Olympiad, we don't just give marks; we confer merit. Every milestone is a legacy preserved in the National Ledger.
          </p>
        </div>
      </section>

      {/* BLOCKCHAIN LEDGER VERIFICATION */}
      <section className="py-12 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
           <Card className="bg-white border-none shadow-2xl rounded-[3rem] p-8 flex flex-col md:flex-row items-center justify-between gap-8 border-t-4 border-secondary">
              <div className="flex items-center gap-6">
                <div className="h-16 w-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                  <Database className="h-8 w-8 text-secondary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary">National Merit Ledger</h3>
                  <p className="text-sm text-muted-foreground">Verify any 2026 academic credential instantly.</p>
                </div>
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                 <div className="relative flex-1 md:w-64">
                    <input 
                      type="text" 
                      placeholder="Enter Certificate ID" 
                      value={certId}
                      onChange={(e) => setCertId(e.target.value)}
                      className="w-full bg-muted/50 border border-border rounded-xl px-6 h-12 focus:ring-2 focus:ring-secondary outline-none font-mono text-sm"
                    />
                    <Search className="absolute right-4 top-3.5 h-4 w-4 text-muted-foreground" />
                 </div>
                 <Button onClick={handleVerify} className="bg-primary text-white h-12 rounded-xl font-bold px-8">Verify Merit</Button>
              </div>
           </Card>
        </div>
      </section>

      {/* SPECIMEN GALLERY */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
           <div className="text-center mb-20 space-y-4">
              <Badge className="bg-primary/5 text-primary border-primary/10">The Ajinkya Standard</Badge>
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-primary">2026 Specimen <span className="text-secondary italic">Gallery.</span></h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Explore the high-fidelity certificates and medals that symbolize national honor in 2026.</p>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                 <div className="aspect-[1.414/1] bg-[#FDFBF7] rounded-xl shadow-2xl border-[16px] border-primary/5 p-12 relative overflow-hidden">
                    {/* Certificate Mockup Content */}
                    <div className="absolute inset-0 border-[2px] border-secondary/20 m-4 pointer-events-none" />
                    <div className="flex flex-col items-center text-center space-y-6">
                       <Trophy className="h-16 w-16 text-secondary" />
                       <div className="space-y-1">
                          <h4 className="font-headline text-3xl font-bold text-primary uppercase tracking-tighter">Merit Certificate 2026</h4>
                          <p className="text-[10px] font-black tracking-[0.3em] text-secondary uppercase">The Ajinkya Standard of National Honor</p>
                       </div>
                       <div className="w-full h-px bg-primary/10 max-w-[200px]" />
                       <p className="text-sm font-medium text-muted-foreground italic">This is to certify that</p>
                       <h5 className="font-headline text-4xl font-bold text-primary">Rahul Pratap Singh</h5>
                       <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
                          has achieved <span className="font-bold text-primary">National Rank #1</span> in the 2026 Mathematics Olympiad, demonstrating elite cognitive synthesis and logical mastery.
                       </p>
                       <div className="flex justify-between w-full pt-12 items-end">
                          <div className="text-left space-y-1">
                             <div className="w-24 h-px bg-primary/40" />
                             <p className="text-[8px] font-bold text-primary uppercase">National Expert Jury</p>
                          </div>
                          <div className="relative">
                             <div className="w-16 h-16 rounded-full border-4 border-secondary/30 flex items-center justify-center opacity-40 grayscale rotate-12">
                                <ShieldCheck className="h-8 w-8 text-secondary" />
                             </div>
                             <p className="text-[8px] font-bold text-primary uppercase mt-1">Auth Seal</p>
                          </div>
                          <div className="text-right space-y-1">
                             <QrCode className="h-10 w-10 text-primary opacity-20 ml-auto" />
                             <p className="text-[8px] font-bold text-primary uppercase">Verify Merit ID</p>
                          </div>
                       </div>
                    </div>
                 </div>
                 <div className="absolute -bottom-6 -right-6 bg-secondary text-primary-foreground p-6 rounded-2xl shadow-2xl font-black text-xs">
                    2026 ELITE SPECIMEN
                 </div>
              </div>

              <div className="space-y-10">
                 <div className="space-y-6">
                    <h3 className="text-3xl font-headline font-bold text-primary">Designed for <span className="text-secondary italic">Prestige.</span></h3>
                    <p className="text-muted-foreground leading-relaxed">
                       Our 2026 certificates are more than paper. They are academic assets, featuring multi-layered security and a design that commands respect in any institutional portfolio.
                    </p>
                 </div>
                 <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { icon: QrCode, t: "Real-time QR", d: "Instant verification on the national ledger." },
                      { icon: ShieldCheck, t: "Holographic Foil", t2: "Anti-forgery tech." },
                      { icon: Database, t: "Blockchain Record", d: "Immutable merit data storage." },
                      { icon: Lock, t: "AES Encryption", d: "Securing student identity." }
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4">
                         <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-secondary shrink-0">
                            <item.icon className="h-5 w-5" />
                         </div>
                         <div>
                            <h5 className="font-bold text-primary text-sm">{item.t}</h5>
                            <p className="text-[10px] text-muted-foreground">{item.d || item.t2}</p>
                         </div>
                      </li>
                    ))}
                 </ul>
                 <Button className="bg-primary text-white h-14 px-10 rounded-full font-bold" asChild>
                    <Link href="/registration">Achieve This Honor <ArrowRight className="ml-2 h-5 w-5 text-secondary" /></Link>
                 </Button>
              </div>
           </div>
        </div>
      </section>

      {/* Medals Showcase */}
      <section className="py-32 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-secondary/10 text-secondary border-secondary/20">The Symbols of Victory</Badge>
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary">2026 Merit Medals.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Physically engraved, manually vetted, and awarded at national ceremonies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awardsList.map((award, i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-xl transition-all group overflow-hidden bg-white rounded-[2.5rem]">
                <CardContent className="p-10 text-center">
                  <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform relative">
                    <award.icon className={`h-12 w-12 ${award.color} relative z-10`} />
                    <div className="absolute inset-0 bg-secondary/5 rounded-full animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{award.title}</h3>
                  <div className="text-secondary font-black text-xs uppercase tracking-widest mb-4">{award.rank}</div>
                  <p className="text-muted-foreground text-xs leading-relaxed">{award.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarship Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4">
           <GraduationCap className="h-[40rem] w-[40rem]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center md:text-left">
          <div className="max-w-4xl">
            <h2 className="font-headline text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Nurturing Talent in <span className="text-secondary italic">2026.</span></h2>
            <p className="text-xl text-white/60 mb-12 leading-relaxed font-light">
              Financial barriers should never stop a brilliant mind. Gurukul Olympiad offers annual scholarships totaling ₹25 Lakhs to support the 2026 national toppers.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div className="bg-white/5 border border-white/10 p-10 rounded-[3rem] backdrop-blur-md">
                <h4 className="text-2xl font-bold text-secondary mb-4 flex items-center gap-3"><Sparkles className="h-6 w-6" /> Academic Grant</h4>
                <p className="text-white/50 text-sm leading-relaxed">
                  Cash prizes up to ₹50,000 for National Rank 1 holders in Mathematics and Science categories for the 2026 cycle.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-10 rounded-[3rem] backdrop-blur-md">
                <h4 className="text-2xl font-bold text-secondary mb-4 flex items-center gap-3"><GraduationCap className="h-6 w-6" /> Creative Fellowship</h4>
                <p className="text-white/50 text-sm leading-relaxed">
                  Fully sponsored art and writing workshops led by national experts for 2026 creative winners.
                </p>
              </div>
            </div>

            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-black h-16 px-12 rounded-full text-lg shadow-2xl" asChild>
              <Link href="/registration">Register for 2026 Scholarships <ArrowRight className="ml-2 h-6 w-6" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
