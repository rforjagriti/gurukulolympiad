'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowRight, 
  Trophy, 
  Star, 
  ShieldCheck, 
  Target, 
  Zap, 
  Bell, 
  Brain, 
  Globe2, 
  Crown, 
  Map,
  Activity,
  Heart,
  Fingerprint,
  Users2,
  Medal,
  MapPin,
  Building2,
  Share2,
  BookOpen,
  CircleCheck,
  Smartphone,
  BrainCircuit,
  Sparkles,
  Gift,
  Building,
  Flame,
  Gamepad2,
  Quote,
  Scale,
  CircleX,
  GraduationCap,
  Award
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { JsonLd } from '@/components/SEO/JsonLd';
import { trackEvent } from '@/lib/analytics';

export default function Home() {
  const { toast } = useToast();
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  
  const handleMapExplore = () => {
    trackEvent('heatmap_explore_click');
    toast({
      title: "Map Authenticating...",
      description: "Loading real-time scholastic data from 500+ cities for 2026 cycle.",
    });
  };

  const handleMeritPreview = () => {
    toast({
      title: "Generating 2026 Preview...",
      description: "Crafting your child's high-fidelity Merit Card specimen. Stand by...",
    });
  };

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden selection:bg-secondary selection:text-secondary-foreground">
      <JsonLd 
        type="LocalBusiness" 
        data={{
          name: "Gurukul Olympiad National Office",
          image: "https://gurukulolympiad.edu.in/office-hero.jpg",
          "@id": "https://gurukulolympiad.edu.in",
          url: "https://gurukulolympiad.edu.in",
          telephone: "+916399000437",
          address: {
            "@type": "PostalAddress",
            "streetAddress": "125, Vikas Nagar",
            "addressLocality": "Bareilly",
            "addressRegion": "UP",
            "postalCode": "243001",
            "addressCountry": "IN"
          }
        }}
      />

      {/* ELITE TICKER */}
      <div className="bg-primary text-white border-b border-white/5 py-3 overflow-hidden whitespace-nowrap sticky top-20 z-40 backdrop-blur-xl bg-primary/95">
        <div className="flex items-center animate-marquee gap-16 font-bold text-[10px] uppercase tracking-[0.3em]">
          <div className="flex items-center gap-3 text-secondary"><Crown className="h-4 w-4" /> THE AJINKYA STANDARD 2026-27</div>
          <div className="flex items-center gap-3 text-secondary"><Bell className="h-4 w-4" /> ENROLLMENT OPEN FOR 2026</div>
          <div className="flex items-center gap-3"><CircleCheck className="h-4 w-4 text-emerald-400" /> MANUAL RESULTS VERIFIED</div>
          <div className="flex items-center gap-3 text-secondary"><Star className="h-4 w-4" /> ₹25 LAKH SCHOLARSHIP FUND ACTIVE</div>
          <div className="flex items-center gap-3"><Globe2 className="h-4 w-4 text-blue-400" /> 500+ PARTNER SCHOOLS NATIONWIDE</div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt="National Olympiad Examination Hall India 2026"
              fill
              className="object-cover scale-105"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">The Ajinkya Standard of National Merit</span>
              </div>
              
              <h1 className="font-headline text-6xl md:text-[8rem] font-black leading-[0.8] tracking-tighter">
                National <br />
                <span className="text-secondary italic underline decoration-secondary/10">Authority.</span>
              </h1>

              <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                India's premier digital-human hybrid merit standard. Built for the elite, manually vetted, and verified by the Ajinkya Standard.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-16 rounded-full text-xl shadow-2xl transition-all" asChild
                >
                  <Link href="/registration">Enroll for 2026 <ArrowRight className="ml-3 h-6 w-6" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-xl backdrop-blur-sm" asChild>
                  <Link href="/olympiads">Expert Frameworks</Link>
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-5 hidden lg:block">
              <div className="p-12 bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="relative z-10 text-center">
                  <Trophy className="h-20 w-20 text-secondary mx-auto mb-6" />
                  <h4 className="text-3xl font-bold mb-2">Merit Registry</h4>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-black mb-8">Authenticated by Ajinkya Panel</p>
                  <div className="space-y-4 text-left">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Active Scholars</span>
                      <span className="text-lg font-black text-secondary">100,000+</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-bold text-white/60 uppercase tracking-widest">National Ranking</span>
                      <span className="text-lg font-black text-secondary">Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE SUCCESS STEPPER */}
      <section className="py-32 bg-white relative">
         <div className="container mx-auto px-4">
            <div className="text-center mb-20 max-w-3xl mx-auto space-y-4">
               <Badge className="bg-primary/5 text-primary border-primary/10">The Scholar Journey</Badge>
               <h2 className="text-4xl md:text-6xl font-headline font-bold text-primary">From Student to <br /><span className="text-secondary italic">National Asset.</span></h2>
               <p className="text-muted-foreground text-lg font-light">Watch your child's legacy unfold through the Ajinkya Standard phases.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
               <div className="absolute top-1/2 left-0 w-full h-1 bg-muted -translate-y-1/2 hidden md:block" />
               {[
                 { step: "01", title: "Aspirant", desc: "Foundational assessment to identify raw cognitive potential.", icon: Zap },
                 { step: "02", title: "Scholar", desc: "Domain mastery recognized by the National Expert Jury.", icon: BookOpen },
                 { step: "03", title: "Elite", desc: "Top 1% performing scholars with unique DNA mapping.", icon: Crown },
                 { step: "04", title: "Asset", desc: "A national intellectual resource with lifelong credentials.", icon: ShieldCheck }
               ].map((item, i) => (
                 <div key={i} className="relative z-10 flex flex-col items-center text-center group">
                    <div className="w-20 h-20 bg-white rounded-[2rem] shadow-xl border border-border flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-secondary transition-all">
                       <item.icon className="h-8 w-8 text-primary group-hover:text-secondary" />
                    </div>
                    <div className="text-xs font-black text-secondary uppercase tracking-[0.2em] mb-2">{item.step} Phase</div>
                    <h4 className="text-xl font-bold text-primary mb-3">{item.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed px-4">{item.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* HEATMAP SECTION */}
      <section className="py-32 bg-[#F7F8FA] relative overflow-hidden">
        <div className="container mx-auto px-4">
           <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="flex-1 space-y-10">
                 <div className="space-y-4">
                    <Badge className="bg-primary text-white font-black uppercase tracking-widest px-4 py-1">Real-time National Pulse</Badge>
                    <h2 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter">The Brilliance <br /><span className="text-secondary italic">Heatmap.</span></h2>
                    <p className="text-xl text-muted-foreground font-light leading-relaxed">
                       Witness the intellectual rise of a nation. Our real-time pulse map tracks scholarly growth across 500+ cities in India, mapped against the Ajinkya Standard.
                    </p>
                 </div>
                 
                 <div className="space-y-6">
                    <div className="flex items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-emerald-100">
                       <Activity className="h-8 w-8 text-emerald-500 animate-pulse" />
                       <div>
                          <h5 className="font-bold text-primary">Live Activity: 1,240 Scholars Online</h5>
                          <p className="text-xs text-muted-foreground uppercase tracking-widest font-black">Bareilly, UP: 45 New Registrations in last 2 hours.</p>
                       </div>
                    </div>
                    <Button onClick={handleMapExplore} size="lg" className="bg-primary text-white font-black h-16 px-12 rounded-2xl shadow-xl hover:scale-105 transition-all">
                       Explore National Map <Map className="ml-2 h-5 w-5 text-secondary" />
                    </Button>
                 </div>
              </div>
              <div className="flex-1 w-full relative">
                 <div className="aspect-square bg-primary/5 rounded-[4rem] border border-primary/10 p-12 flex items-center justify-center relative group overflow-hidden">
                    <Globe2 className="h-64 w-64 text-primary opacity-10 group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="relative">
                          <div className="absolute -top-10 -left-20 h-4 w-4 bg-secondary rounded-full animate-ping" />
                          <div className="absolute top-20 left-40 h-3 w-3 bg-secondary rounded-full animate-ping delay-300" />
                          <div className="absolute -bottom-20 -left-10 h-5 w-5 bg-secondary rounded-full animate-ping delay-700" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* DEHRADUN SOCIETIES EXCLUSIVE */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
           <Card className="bg-primary text-white border-none shadow-2xl rounded-[4rem] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                 <div className="p-12 lg:p-24 space-y-10">
                    <div className="space-y-4">
                       <Badge className="bg-secondary text-primary font-black uppercase tracking-widest px-4 py-1">Dehradun Societies Exclusive</Badge>
                       <h2 className="text-4xl md:text-6xl font-headline font-bold">Gurukul Olympiad <br /><span className="text-secondary italic">× DRONA IQ.</span></h2>
                       <p className="text-lg text-white/60 font-light leading-relaxed">
                          Bring India's Leading Olympiad to your doorstep. We are inviting Dehradun societies to participate in a National-Level program where every child's merit is celebrated.
                       </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                       {[
                         { i: Trophy, t: "Certificate", d: "Every participant receives a certificate." },
                         { i: Medal, t: "Medal", d: "Medal for every participating student." },
                         { i: Crown, t: "Society Topper", d: "Mementos and recognition for toppers." },
                         { i: Gift, t: "Grand Finale", d: "Attractive prizes for final winners." }
                       ].map((item, i) => (
                         <div key={i} className="flex gap-4">
                            <item.i className="h-6 w-6 text-secondary shrink-0" />
                            <div>
                               <h5 className="font-bold text-sm">{item.t}</h5>
                               <p className="text-[10px] text-white/40">{item.d}</p>
                            </div>
                         </div>
                       ))}
                    </div>

                    <Button size="lg" className="bg-secondary text-primary font-black h-16 px-10 rounded-2xl shadow-xl hover:scale-105 transition-all">
                       Book Olympiad for Society
                    </Button>
                 </div>
                 <div className="bg-white/5 backdrop-blur-xl border-l border-white/10 p-12 lg:p-24 space-y-10">
                    <h3 className="text-2xl font-headline font-bold">Competition Journey</h3>
                    <div className="space-y-8">
                       {[
                         { s: "01", t: "Society Exam", d: "Conducted within your society premises for maximum convenience." },
                         { s: "02", t: "Society Toppers", d: "Identification of local champions with mementos and medals." },
                         { s: "03", t: "Championship Round", d: "Top performers advance to the regional hub." },
                         { s: "04", t: "Grand Finale", d: "National stage competition for prestigious awards." }
                       ].map((step, i) => (
                         <div key={i} className="flex gap-6 items-start group">
                            <div className="h-10 w-10 rounded-xl bg-secondary text-primary font-black flex items-center justify-center text-sm shrink-0 group-hover:scale-110 transition-transform">{step.s}</div>
                            <div>
                               <h4 className="font-bold text-lg">{step.t}</h4>
                               <p className="text-sm text-white/40 leading-relaxed">{step.d}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                    <div className="pt-6 border-t border-white/10">
                       <p className="text-xs text-secondary font-black uppercase tracking-widest flex items-center gap-2">
                          <Activity className="h-4 w-4 animate-pulse" /> Partner with DRONA IQ
                       </p>
                    </div>
                 </div>
              </div>
           </Card>
        </div>
      </section>

      {/* VIRAL PRIDE - MERIT CARD */}
      <section className="py-32 bg-[#F7F8FA] relative overflow-hidden">
        <div className="container mx-auto px-4">
           <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="flex-1 w-full order-2 lg:order-1">
                 <div className="aspect-[4/5] bg-white rounded-[3rem] shadow-2xl p-4 relative group overflow-hidden border border-border">
                    <div className="h-full w-full rounded-[2.5rem] bg-primary relative overflow-hidden flex flex-col items-center justify-center text-center p-12 text-white">
                       <Trophy className="h-20 w-20 text-secondary mb-6" />
                       <div className="space-y-1 mb-8">
                          <h4 className="text-3xl font-headline font-bold">National Merit Card</h4>
                          <p className="text-[10px] font-black tracking-[0.3em] text-secondary uppercase">The Ajinkya Standard 2026</p>
                       </div>
                       <div className="space-y-4">
                          <p className="text-sm font-light italic opacity-60">Scholar Profile</p>
                          <h5 className="text-4xl font-headline font-bold text-white">Rahul Pratap Singh</h5>
                          <div className="bg-secondary text-primary font-black px-6 py-2 rounded-full text-xs uppercase">National Rank #1</div>
                       </div>
                       <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                          <Fingerprint className="h-10 w-10 opacity-20" />
                          <Smartphone className="h-10 w-10 opacity-20" />
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
              </div>
              <div className="flex-1 space-y-10 order-1 lg:order-2">
                 <div className="space-y-4">
                    <Badge className="bg-secondary text-primary font-black uppercase tracking-widest px-4 py-1">Viral Parental Pride</Badge>
                    <h2 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter">The "Merit Card" <br /><span className="text-secondary italic">Social Asset.</span></h2>
                    <p className="text-xl text-muted-foreground font-light leading-relaxed">
                       Every Ajinkya Standard participant receives a high-fidelity Digital Merit Card. Designed for viral pride, these assets allow parents to showcase their child's unique DNA standing on global networks.
                    </p>
                 </div>
                 
                 <div className="grid grid-cols-1 gap-6">
                    {[
                      { icon: Share2, t: "Instant Sharing", d: "One-tap sharing to WhatsApp, Facebook, and LinkedIn." },
                      { icon: Sparkles, t: "Elite Design", d: "Premium aesthetics that stand out in crowded feeds." },
                      { icon: Target, t: "Legacy Tracker", d: "Watch your child's card evolve from Student to National Asset." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-6 p-6 bg-white rounded-3xl border border-border hover:shadow-lg transition-all">
                         <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                            <item.icon className="h-6 w-6" />
                         </div>
                         <div>
                            <h4 className="font-bold text-primary">{item.t}</h4>
                            <p className="text-xs text-muted-foreground leading-relaxed">{item.d}</p>
                         </div>
                      </div>
                    ))}
                 </div>
                 
                 <Button onClick={handleMeritPreview} size="lg" className="bg-primary text-white font-black h-16 px-12 rounded-2xl shadow-xl hover:scale-105 transition-all">
                    Preview My Merit Card <Smartphone className="ml-2 h-5 w-5 text-secondary" />
                 </Button>
              </div>
           </div>
        </div>
      </section>

      {/* MANUAL AUTHORITY SECTION */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
           <div className="flex flex-col lg:flex-row gap-20 items-center">
              <div className="flex-1 space-y-10">
                 <div className="space-y-4">
                    <div className="inline-flex items-center gap-3 text-secondary font-black text-xs uppercase tracking-widest">
                       <ShieldCheck className="h-5 w-5" /> National Expert Jury
                    </div>
                    <h2 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter">Manual Authority <br /><span className="text-secondary italic">Beyond Generic.</span></h2>
                    <p className="text-xl text-muted-foreground font-light leading-relaxed">
                       "Every merit rank at Gurukul is manually audited. Our Ajinkya Standard combines digital precision with human wisdom to ensure absolute scholastic integrity."
                    </p>
                 </div>

                 <div className="space-y-6">
                    <div className="p-8 bg-primary/5 rounded-[3rem] border-l-8 border-secondary flex gap-8 items-start">
                       <Quote className="h-12 w-12 text-secondary/20 shrink-0" />
                       <p className="text-lg font-medium text-primary/80 italic leading-relaxed">
                          "While competitors rely on purely OMR based receipts, we deploy a panel of PhDs to audit the top 1% papers manually. That is the Gurukul Difference."
                       </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <h5 className="font-bold text-primary text-sm uppercase">Human-in-the-Loop</h5>
                          <p className="text-[10px] text-muted-foreground">Final stages of ranking are audited by National Expert Jury.</p>
                       </div>
                       <div className="space-y-2">
                          <h5 className="font-bold text-primary text-sm uppercase">Biometric Auditing</h5>
                          <p className="text-[10px] text-muted-foreground">Prevention of proxy participation through advanced credentialing.</p>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="flex-1 w-full">
                 <Card className="border-none shadow-2xl rounded-[4rem] bg-primary text-white overflow-hidden p-4">
                    <div className="bg-white/5 rounded-[3.5rem] p-12 space-y-8">
                       <h3 className="text-2xl font-headline font-bold mb-8">The Authority Differential</h3>
                       <div className="space-y-6">
                          <div className="space-y-4">
                             <div className="flex justify-between items-center text-[10px] font-black uppercase text-white/40 tracking-widest">
                                <span>Legacy Generic Systems</span>
                                <CircleX className="h-4 w-4 text-red-500" />
                             </div>
                             <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-xs text-white/60">
                                Automated Result Generation. Purely OMR-based receipt style reporting. No mentorship or career predictive value.
                             </div>
                          </div>
                          <div className="space-y-4">
                             <div className="flex justify-between items-center text-[10px] font-black uppercase text-secondary tracking-widest">
                                <span>The Ajinkya Standard</span>
                                <CircleCheck className="h-4 w-4 text-emerald-500" />
                             </div>
                             <div className="p-6 bg-secondary text-primary rounded-3xl space-y-4">
                                <div className="flex gap-4 items-start">
                                   <Zap className="h-5 w-5 shrink-0" />
                                   <div className="text-sm font-bold leading-tight">Manual Vetting Pipeline: Every top-tier paper is audited by the National Jury.</div>
                                </div>
                                <div className="flex gap-4 items-start">
                                   <BrainCircuit className="h-5 w-5 shrink-0" />
                                   <div className="text-sm font-bold leading-tight">Psychometric DNA Prophecy: Predicting career paths based on intellectual synthesis.</div>
                                </div>
                                <div className="flex gap-4 items-start">
                                   <ShieldCheck className="h-5 w-5 shrink-0" />
                                   <div className="text-sm font-bold leading-tight">Blockchain Merit Ledger: Immutable credentials trusted globally.</div>
                                </div>
                             </div>
                          </div>
                       </div>
                       <Button className="w-full bg-white text-primary font-black h-16 rounded-2xl shadow-xl hover:bg-muted">Choose National Authority</Button>
                    </div>
                 </Card>
              </div>
           </div>
        </div>
      </section>

      {/* AUTHORITY STATS BLOCK */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
         <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-12 text-center">
               {[
                 { v: "500+", l: "Partner Schools", i: Building2 },
                 { v: "100K+", l: "Student Registrations", i: Users2 },
                 { v: "45K+", l: "Certificates Awarded", i: Award },
                 { v: "2,500+", l: "Medals Distributed", i: Medal },
                 { v: "120+", l: "Competitions Done", i: Trophy }
               ].map((stat, i) => (
                 <div key={i} className="space-y-4 group">
                    <stat.i className="h-10 w-10 text-secondary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                    <div className="text-3xl md:text-5xl font-headline font-black tabular-nums">{stat.v}</div>
                    <div className="text-[9px] font-black uppercase text-white/40 tracking-[0.2em]">{stat.l}</div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* CHOOSE YOUR HONOR - PRICING */}
      <section className="py-32 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-4">
            <Badge className="bg-secondary/10 text-secondary border-secondary/20">The National Enrollment</Badge>
            <h2 className="font-headline text-4xl md:text-7xl font-bold text-primary">Choose Your <span className="text-secondary italic">Honor.</span></h2>
            <p className="text-muted-foreground text-lg font-light max-w-2xl mx-auto">Secure your child's legacy on the National Merit Ledger for the 2026-27 cycle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Standard Tier */}
            <Card className="border-none shadow-xl rounded-[3rem] bg-white p-12 flex flex-col group hover:-translate-y-2 transition-all">
               <div className="mb-10">
                  <h3 className="text-2xl font-headline font-bold text-primary mb-2">Aspirant Cycle</h3>
                  <div className="text-4xl font-black text-primary mb-4">₹299 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                  <p className="text-sm text-muted-foreground font-medium">Standard participation with digital certification and national ranking access.</p>
               </div>
               <div className="space-y-4 mb-12 flex-1">
                  {["Official National Rank", "Participation Digital Asset", "Access to Basic Resources"].map((f, i) => (
                    <div key={i} className="flex gap-3 text-sm font-bold text-primary/70">
                       <CircleCheck className="h-5 w-5 text-emerald-500 shrink-0" /> {f}
                    </div>
                  ))}
               </div>
               <Button variant="outline" className="w-full h-16 rounded-2xl font-bold border-primary/20 hover:bg-primary hover:text-white" asChild>
                  <Link href="/registration">Enroll Standard</Link>
               </Button>
            </Card>

            {/* Elite Tier */}
            <Card className="border-4 border-secondary shadow-2xl rounded-[3rem] bg-white p-12 flex flex-col relative scale-105 z-10 group hover:-translate-y-2 transition-all">
               <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-secondary text-primary font-black px-8 py-2 rounded-full text-[10px] tracking-widest shadow-xl">MOST ELITE CHOICE</div>
               <div className="mb-10">
                  <h3 className="text-2xl font-headline font-bold text-primary mb-2">Ajinkya Scholar DNA</h3>
                  <div className="text-4xl font-black text-primary mb-4">₹1,499 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                  <p className="text-sm text-muted-foreground font-medium">The definitive 2026 academic honor bundle with high-fidelity physical rewards.</p>
               </div>
               <div className="space-y-4 mb-12 flex-1">
                  {[
                    { t: "Psychometric Career Prophecy", i: BrainCircuit },
                    { t: "Blockchain-Verified Credential", i: ShieldCheck },
                    { t: "Physical Medal of Excellence", i: Medal },
                    { t: "Professor Mentorship Bridge", i: GraduationCap }
                  ].map((f, i) => (
                    <div key={i} className="flex gap-3 text-sm font-bold text-primary/80">
                       <f.i className="h-5 w-5 text-secondary shrink-0" /> {f.t}
                    </div>
                  ))}
               </div>
               <Button className="w-full h-16 bg-primary text-white font-black rounded-2xl shadow-xl hover:scale-105 transition-all" asChild>
                  <Link href="/registration">Access Ajinkya Standard</Link>
               </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-48 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-6xl mx-auto space-y-20">
            <div className="flex justify-center">
               <div className="p-8 bg-primary/5 rounded-[3rem] border border-primary/10 shadow-inner">
                 <Trophy className="h-24 w-24 text-primary" />
               </div>
            </div>
            <h2 className="font-headline text-6xl md:text-[11rem] font-black text-primary leading-[0.75] tracking-tighter">
              Build Your <br /><span className="text-secondary italic underline decoration-secondary/10">Legacy.</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-8 pt-10">
              <Button 
                size="lg" 
                className="bg-primary text-white hover:bg-primary/90 font-black h-28 px-24 rounded-full text-3xl shadow-2xl hover:scale-105 transition-all" asChild
              >
                <Link href="/registration">Enroll Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary/5 h-28 px-24 rounded-full text-3xl font-bold" asChild>
                <Link href="/school-portal">School Partner</Link>
              </Button>
            </div>
            <div className="pt-20 flex items-center justify-center gap-2 text-primary/30 font-bold uppercase tracking-[0.4em] text-[10px]">
              <Heart className="h-4 w-4 text-secondary fill-secondary" /> Built with Rahul & Aurora Foundation
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
