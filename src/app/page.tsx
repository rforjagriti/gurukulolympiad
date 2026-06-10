'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ImpactCounters } from '@/components/ui/impact-counters';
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
  Scale,
  CircleX,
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
  Quote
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
          },
          geo: {
            "@type": "GeoCoordinates",
            "latitude": 28.3670,
            "longitude": 79.4304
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
      <section className="relative min-h-[95vh] flex items-center bg-primary text-white overflow-hidden">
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
        
        <div className="container mx-auto px-4 relative z-10 pt-12 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-10">
              <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">India's Most Engaging Olympiad Ecosystem</span>
              </div>
              
              <h1 className="font-headline text-5xl md:text-[7.5rem] font-black leading-[0.85] tracking-tighter">
                Future <br />
                <span className="text-secondary italic underline decoration-secondary/10">Achievers.</span>
              </h1>

              <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Not just an exam portal—a futuristic achievement universe. Join the National Talent Movement where scholars become assets for the nation.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-16 rounded-full text-xl shadow-2xl transition-all hover:-translate-y-2" asChild
                >
                  <Link href="/registration">Enroll for 2026 <ArrowRight className="ml-3 h-6 w-6" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-xl backdrop-blur-sm" asChild>
                  <Link href="/dashboard">Enter Scholar Arena</Link>
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-5 hidden lg:block">
              <div className="p-12 bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:rotate-12 transition-transform">
                  <Fingerprint className="h-32 w-32 text-secondary" />
                </div>
                <div className="relative z-10 text-center">
                  <Trophy className="h-20 w-20 text-secondary mx-auto mb-6 animate-bounce" />
                  <h4 className="text-3xl font-bold mb-2">Merit Registry</h4>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-black mb-8">Authenticated by National Expert Jury</p>
                  <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-bold text-white/60">Active Scholars</span>
                      <span className="text-lg font-black text-secondary">100,000+</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-bold text-white/60">National Ranking</span>
                      <span className="text-lg font-black text-secondary">Verified 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GAMIFICATION TEASER - DUOLINGO STYLE */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
           <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="flex-1 space-y-10">
                 <div className="space-y-4">
                    <Badge className="bg-secondary text-primary font-black px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">Addictive Excellence</Badge>
                    <h2 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter">Duolingo + <br /><span className="text-secondary italic">Olympiad.</span></h2>
                    <p className="text-xl text-muted-foreground font-light leading-relaxed">
                       We've transformed Olympiad preparation into a habit-forming journey. XP points, levels, and national leagues make learning as addictive as gaming.
                    </p>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { icon: Flame, t: "Daily Streaks", d: "Come back every day to keep your flame alive and earn bonus XP." },
                      { icon: Gamepad2, t: "School Battles", d: "Your performance adds points to your school's national ranking." },
                      { icon: Crown, t: "Gold Tiers", d: "Progress from Aspirant to Elite to become a National Asset." },
                      { icon: Gift, t: "Reward Unlocks", d: "Exclusive scholarships and physical medals for consistent grinders." }
                    ].map((feat, i) => (
                       <div key={i} className="flex gap-4">
                          <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-secondary shrink-0">
                             <feat.icon className="h-5 w-5" />
                          </div>
                          <div>
                             <h5 className="font-bold text-primary text-sm">{feat.t}</h5>
                             <p className="text-[10px] text-muted-foreground">{feat.d}</p>
                          </div>
                       </div>
                    ))}
                 </div>
                 
                 <Button size="lg" className="bg-primary text-white font-black h-16 px-12 rounded-2xl shadow-xl hover:scale-105 transition-all" asChild>
                    <Link href="/dashboard">Start Your Streak <ArrowRight className="ml-2 h-5 w-5 text-secondary" /></Link>
                 </Button>
              </div>
              <div className="flex-1 w-full relative">
                 {/* Visual Gamification Dashboard Preview */}
                 <div className="aspect-[4/5] bg-primary/5 rounded-[4rem] border border-primary/10 p-4 relative overflow-hidden group">
                    <div className="h-full w-full bg-white rounded-[3rem] p-10 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-inner space-y-8">
                       <div className="w-24 h-24 bg-orange-500 rounded-3xl flex items-center justify-center shadow-2xl animate-bounce">
                          <Flame className="h-12 w-12 text-white fill-white" />
                       </div>
                       <div className="space-y-2">
                          <h4 className="text-3xl font-headline font-black text-primary">5 Day Streak!</h4>
                          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">+50 XP EARNED TODAY</p>
                       </div>
                       <div className="w-full h-4 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-secondary w-3/4 rounded-full" />
                       </div>
                       <Badge className="bg-primary text-white font-black px-6 py-2">LEVEL 4: ELITE SCHOLAR</Badge>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* AUTHORITY STATS BLOCK */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-5 pointer-events-none">
            <Globe2 className="h-full w-full" />
         </div>
         <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
               {[
                 { v: "50,000+", l: "Scholars Built", i: Users2 },
                 { v: "500+", l: "Partner Schools", i: Building2 },
                 { v: "28", l: "States Covered", i: Map },
                 { v: "2,500+", l: "Gold Medals", i: Medal }
               ].map((stat, i) => (
                 <div key={i} className="space-y-4 group">
                    <stat.i className="h-12 w-12 text-secondary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                    <div className="text-4xl md:text-6xl font-headline font-black tabular-nums">{stat.v}</div>
                    <div className="text-[10px] font-black uppercase text-white/40 tracking-[0.3em]">{stat.l}</div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* TRUST SIGNALS - TESTIMONIALS */}
      <section className="py-32 bg-[#F7F8FA] relative">
         <div className="container mx-auto px-4">
            <div className="text-center mb-20 space-y-4">
               <Badge className="bg-secondary/10 text-secondary border-secondary/20">Voice of Excellence</Badge>
               <h2 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter">National Talent <span className="text-secondary italic">Movement.</span></h2>
               <p className="text-xl text-muted-foreground font-light">Join thousands of schools and parents building the future of Bharat.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { n: "Dr. Sandeep Kumar", r: "Principal, Delhi Public School", q: "Gurukul's engagement model is revolutionary. Our students are now actually excited for Olympiads.", img: "p1" },
                 { n: "Meera Iyer", r: "Parent of Rank #42 Scholar", q: "The psychometric report gave us insights that school marks never could. It truly maps a child's DNA.", img: "p2" },
                 { n: "Col. Vikram Pratap", r: "Defence Excellence Mentor", q: "The bridge between Olympiad reasoning and Officer Like Qualities (OLQ) is what India needed.", img: "p3" }
               ].map((testi, i) => (
                 <Card key={i} className="border-none shadow-xl rounded-[2.5rem] bg-white p-12 relative overflow-hidden group hover:bg-primary transition-all duration-500">
                    <Quote className="h-12 w-12 text-secondary/20 absolute top-6 right-6 group-hover:text-white/10 transition-colors" />
                    <div className="space-y-6 relative z-10">
                       <p className="text-lg font-medium text-primary/80 group-hover:text-white/80 leading-relaxed italic">"{testi.q}"</p>
                       <div className="flex items-center gap-4 border-t pt-6 group-hover:border-white/10 transition-colors">
                          <div className="h-12 w-12 rounded-2xl bg-muted overflow-hidden shrink-0">
                             <img src={`https://picsum.photos/seed/${testi.img}/100/100`} className="object-cover" />
                          </div>
                          <div>
                             <h5 className="font-bold text-primary group-hover:text-white">{testi.n}</h5>
                             <p className="text-[10px] font-black uppercase text-secondary tracking-widest">{testi.r}</p>
                          </div>
                       </div>
                    </div>
                 </Card>
               ))}
            </div>
         </div>
      </section>

      {/* THE SUCCESS STEPPER */}
      <section className="py-32 bg-white relative">
         <div className="container mx-auto px-4">
            <div className="text-center mb-20 max-w-3xl mx-auto space-y-4">
               <Badge className="bg-primary/5 text-primary border-primary/10">The Scholar Journey 2026</Badge>
               <h2 className="text-4xl md:text-6xl font-headline font-bold text-primary">From Student to <br /><span className="text-secondary italic">National Asset.</span></h2>
               <p className="text-muted-foreground text-lg font-light">Watch your child's legacy unfold through the Ajinkya Standard phases in 2026.</p>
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
                <Link href="/registration">Enroll for 2026</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary/5 h-28 px-24 rounded-full text-3xl font-bold" asChild>
                <Link href="/school-portal">School Partnership</Link>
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
