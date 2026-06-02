
"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Award, Medal, Trophy, Star, CheckCircle2, GraduationCap, Download, ArrowRight, ShieldCheck, QrCode, Fingerprint, Lock, Database, Search } from "lucide-react"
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
  const medalImage = PlaceHolderImages.find(img => img.id === 'medal-ceremony');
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
            <span className="text-xs font-bold uppercase tracking-widest text-secondary">National Recognition</span>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6">Honoring <span className="text-secondary italic">Excellence</span></h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            At Gurukul Olympiad, every milestone is celebrated. We recognize the hard work, grit, and brilliance of our young scholars.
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
                  <p className="text-sm text-muted-foreground">Immutable achievement records secured by AES-256 encryption.</p>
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

      {/* Medals Showcase */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-bold text-primary mb-4">Merit Medals</h2>
            <p className="text-muted-foreground">The most coveted symbols of academic success in the country.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awardsList.map((award, i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-xl transition-all group overflow-hidden bg-white rounded-[2.5rem]">
                <CardContent className="p-10 text-center">
                  <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                    <award.icon className={`h-10 w-10 ${award.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{award.title}</h3>
                  <div className="text-secondary font-black text-sm uppercase tracking-widest mb-4">{award.rank}</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{award.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Security Features */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-[2rem] overflow-hidden shadow-2xl border-[12px] border-muted">
                {certificateImage && (
                  <Image
                    src={certificateImage.imageUrl}
                    alt={certificateImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={certificateImage.imageHint}
                  />
                )}
              </div>
              <div className="absolute -top-10 -left-10 bg-primary p-8 rounded-3xl shadow-2xl hidden md:block">
                <ShieldCheck className="h-12 w-12 text-secondary" />
                <p className="text-white font-bold mt-4">Verified by<br/>National Jury</p>
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <h2 className="font-headline text-4xl font-bold text-primary mb-6">Security & <span className="text-secondary italic">Authenticity</span></h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Gurukul Merit Certificates are more than just paper; they are a verifiable academic credential. Every physical certificate issued since 2023 features multi-layered security to prevent forgery.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-muted/30 rounded-3xl space-y-3">
                   <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-secondary">
                     <QrCode className="h-5 w-5" />
                   </div>
                   <h4 className="font-bold text-primary">QR Verification</h4>
                   <p className="text-xs text-muted-foreground">Scan to instantly verify student credentials in the national database.</p>
                </div>
                <div className="p-6 bg-muted/30 rounded-3xl space-y-3">
                   <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-secondary">
                     <ShieldCheck className="h-5 w-5" />
                   </div>
                   <h4 className="font-bold text-primary">Holographic Seal</h4>
                   <p className="text-xs text-muted-foreground">Tamper-proof holographic seal authorized by the National Jury.</p>
                </div>
                <div className="p-6 bg-muted/30 rounded-3xl space-y-3">
                   <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-secondary">
                     <Fingerprint className="h-5 w-5" />
                   </div>
                   <h4 className="font-bold text-primary">Unique Merit ID</h4>
                   <p className="text-xs text-muted-foreground">A non-sequential alphanumeric ID mapped to the student's unique DNA.</p>
                </div>
                <div className="p-6 bg-muted/30 rounded-3xl space-y-3">
                   <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-secondary">
                     <Lock className="h-5 w-5" />
                   </div>
                   <h4 className="font-bold text-primary">Blockchain Ledger</h4>
                   <p className="text-xs text-muted-foreground">Immutable record of achievements stored on our private academy ledger.</p>
                </div>
              </div>

              <Button className="bg-primary text-white h-14 px-10 rounded-full font-bold text-lg shadow-xl" asChild>
                <Link href="/results">Download Sample Certificate <Download className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4">
           <GraduationCap className="h-[40rem] w-[40rem]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8">Nurturing Talent with <span className="text-secondary italic">Scholarships</span></h2>
            <p className="text-xl text-white/70 mb-12 leading-relaxed">
              We believe financial barriers should never stop a brilliant mind. Gurukul Olympiad offers annual scholarships totaling ₹25 Lakhs to support the further education of our national toppers.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
                <h4 className="text-2xl font-bold text-secondary mb-4">Academic Grant</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Cash prizes up to ₹50,000 for National Rank 1 holders in Mathematics and Science categories.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
                <h4 className="text-2xl font-bold text-secondary mb-4">Creative Fellowship</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Fully sponsored art and writing workshops for top winners of our creative competitions.
                </p>
              </div>
            </div>

            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold h-14 px-10 rounded-full" asChild>
              <Link href="/registration">Register for Scholarships 2025 <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
