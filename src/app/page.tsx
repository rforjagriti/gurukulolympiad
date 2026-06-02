
'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ImpactCounters } from '@/components/ui/impact-counters';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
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
  UsersRound
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { JsonLd } from '@/components/SEO/JsonLd';
import { trackEvent } from '@/lib/analytics';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const juryImage = PlaceHolderImages.find(img => img.id === 'jury-vetted');
  
  return (
    <div className="flex flex-col w-full bg-background overflow-hidden selection:bg-secondary selection:text-secondary-foreground">
      {/* Schema for Local Business */}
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
          <div className="flex items-center gap-3 text-secondary"><Crown className="h-4 w-4" /> THE AJINKYA STANDARD 2025-26</div>
          <div className="flex items-center gap-3 text-secondary"><Bell className="h-4 w-4" /> ENROLLMENT CLOSING SOON</div>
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
              alt="National Olympiad Examination Hall India"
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
                <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">The Ajinkya Standard of National Merit</span>
              </div>
              
              <h1 className="font-headline text-5xl md:text-[7.5rem] font-black leading-[0.85] tracking-tighter">
                National <br />
                <span className="text-secondary italic underline decoration-secondary/10">Authority.</span>
              </h1>

              <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                India's premier digital-human hybrid merit standard. Built for the elite, manually vetted, and verified by the Ajinkya Standard.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  onClick={() => trackEvent('hero_enroll_click')}
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-16 rounded-full text-xl shadow-2xl transition-all hover:-translate-y-2" asChild
                >
                  <Link href="/registration">Enroll for 2025 <ArrowRight className="ml-3 h-6 w-6" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-xl backdrop-blur-sm" asChild>
                  <Link href="/syllabus">Expert Frameworks</Link>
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
                  <p className="text-xs text-white/40 uppercase tracking-widest font-black mb-8">Authenticated by Ajinkya Panel</p>
                  <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-bold text-white/60">Active Scholars</span>
                      <span className="text-lg font-black text-secondary">50,000+</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-bold text-white/60">National Ranking</span>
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

      {/* BRILLIANCE HEATMAP */}
      <section className="py-32 bg-[#F7F8FA] relative overflow-hidden">
        <div className="container mx-auto px-4">
           <div className="bg-white rounded-[4rem] p-12 lg:p-24 shadow-2xl border-t-8 border-secondary relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                 <Globe2 className="h-[40rem] w-[40rem] text-primary" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
                 <div className="space-y-8">
                    <Badge className="bg-primary text-white px-4 py-1">Real-time National Pulse</Badge>
                    <h2 className="text-5xl md:text-6xl font-headline font-bold text-primary tracking-tighter">The Brilliance <span className="text-secondary italic">Heatmap.</span></h2>
                    <p className="text-xl text-muted-foreground leading-relaxed font-light">
                       Witness the intellectual rise of a nation. Our real-time pulse map tracks scholarly growth across 500+ cities in India, mapped against the Ajinkya Standard.
                    </p>
                    <div className="flex items-center gap-6 p-6 bg-muted/30 rounded-3xl border border-dashed border-primary/20">
                       <Activity className="h-10 w-10 text-secondary animate-pulse" />
                       <div>
                          <p className="text-sm font-bold text-primary">Live Activity: 1,240 Scholars Online</p>
                          <p className="text-xs text-muted-foreground">Bareilly, UP: 45 New Registrations in last 2 hours.</p>
                       </div>
                    </div>
                    <Button 
                      size="lg" 
                      onClick={() => trackEvent('heatmap_explore_click')}
                      className="bg-primary text-white h-14 px-10 rounded-2xl font-black shadow-xl"
                    >
                      Explore National Map
                    </Button>
                 </div>
                 <div className="relative">
                    <div className="aspect-square bg-primary/5 rounded-[3rem] border border-primary/10 flex items-center justify-center p-12 relative overflow-hidden group">
                       <Map className="h-full w-full text-primary/10 group-hover:scale-110 transition-transform duration-1000" />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <div className="relative">
                             <div className="h-4 w-4 bg-secondary rounded-full animate-ping absolute" />
                             <div className="h-4 w-4 bg-secondary rounded-full relative" />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* DEHRADUN SOCIETIES × DRONA IQ */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[4rem] p-12 lg:p-24 text-white shadow-2xl relative overflow-hidden border-8 border-white ring-1 ring-primary/10">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
               <Building2 className="h-[30rem] w-[30rem]" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
              <div className="space-y-10">
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-secondary text-primary font-black text-[10px] uppercase tracking-widest shadow-xl">
                   <MapPin className="h-4 w-4" /> Dehradun Societies Exclusive
                </div>
                <h2 className="text-5xl md:text-7xl font-headline font-bold leading-[0.9] tracking-tighter">
                  Gurukul Olympiad <br />
                  <span className="text-secondary italic underline decoration-secondary/10">× DRONA IQ</span>
                </h2>
                <p className="text-xl text-white/60 leading-relaxed font-light">
                  Bring India's Leading Olympiad to your doorstep. We are inviting Dehradun societies to participate in a National-Level program where every child's merit is celebrated.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { title: "Certificate", desc: "Every participant receives a certificate.", label: "🏅" },
                    { title: "Medal", desc: "Medal for every participating student.", label: "🥇" },
                    { title: "Society Topper", desc: "Mementos and recognition for toppers.", label: "🏆" },
                    { title: "Grand Finale", desc: "Attractive prizes for final winners.", label: "🎁" }
                  ].map((item, i) => (
                    <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md group hover:bg-secondary hover:text-primary transition-all">
                      <div className="text-3xl mb-4">{item.label}</div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-xs text-white/50 group-hover:text-primary/70 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-12">
                <Card className="bg-white/5 border border-white/10 rounded-[3rem] p-12 backdrop-blur-3xl shadow-2xl">
                  <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
                    <Zap className="h-6 w-6 text-secondary fill-secondary" /> Competition Journey
                  </h3>
                  <div className="space-y-8 relative">
                    <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-secondary/30" />
                    {[
                      { step: "01", title: "Society Exam", desc: "Conducted within your society premises for maximum convenience." },
                      { step: "02", title: "Society Toppers", desc: "Identification of local champions with mementos and medals." },
                      { step: "03", title: "Championship Round", desc: "Top performers advance to the regional hub." },
                      { step: "04", title: "Grand Finale", desc: "National stage competition for prestigious awards." }
                    ].map((step, i) => (
                      <div key={i} className="flex gap-6 relative z-10">
                        <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-primary font-black text-xs shrink-0 shadow-lg">
                          {step.step}
                        </div>
                        <div>
                          <h5 className="font-bold text-xl">{step.title}</h5>
                          <p className="text-sm text-white/40">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  <Button 
                    onClick={() => trackEvent('society_book_click')}
                    className="flex-1 bg-secondary text-primary font-black h-20 rounded-[2rem] text-xl shadow-2xl hover:scale-[1.02] transition-transform"
                  >
                    Book Olympiad for Society
                  </Button>
                  <Button variant="outline" className="flex-1 border-white/20 text-white h-20 rounded-[2rem] text-xl backdrop-blur-md hover:bg-white/10">
                    Partner with DRONA IQ
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIRAL PRIDE SECTION */}
      <section className="py-32 bg-[#1C315E] text-white relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
           <div className="max-w-4xl mx-auto space-y-12">
              <Badge className="bg-secondary text-primary font-black">Viral Parental Pride</Badge>
              <h2 className="text-5xl md:text-7xl font-headline font-bold leading-tight">The "Merit Card" <br /><span className="text-secondary italic underline decoration-secondary/10">Social Asset.</span></h2>
              <p className="text-xl text-white/60 font-light leading-relaxed">
                 Every Ajinkya Standard participant receives a high-fidelity Digital Merit Card. Designed for viral pride, these assets allow parents to showcase their child's unique DNA standing on global networks.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
                    <Share2 className="h-8 w-8 text-secondary mx-auto mb-4" />
                    <h4 className="font-bold text-xl mb-2">Instant Sharing</h4>
                    <p className="text-xs text-white/40">One-tap sharing to WhatsApp, Facebook, and LinkedIn.</p>
                 </div>
                 <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
                    <Trophy className="h-8 w-8 text-secondary mx-auto mb-4" />
                    <h4 className="font-bold text-xl mb-2">Elite Design</h4>
                    <p className="text-xs text-white/40">Premium aesthetics that stand out in crowded feeds.</p>
                 </div>
                 <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
                    <Heart className="h-8 w-8 text-secondary mx-auto mb-4" />
                    <h4 className="font-bold text-xl mb-2">Legacy Tracker</h4>
                    <p className="text-xs text-white/40">Watch your child's card evolve from Student to National Asset.</p>
                 </div>
              </div>
              <Button 
                size="lg" 
                onClick={() => trackEvent('merit_card_preview')}
                className="bg-secondary text-primary font-black h-16 px-12 rounded-full text-lg shadow-2xl"
              >
                Preview My Merit Card
              </Button>
           </div>
        </div>
      </section>

      {/* NATIONAL JURY PANEL */}
      <section className="py-32 bg-[#F7F8FA] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
             <div className="flex-1 w-full order-2 lg:order-1">
                <div className="relative aspect-[4/5] bg-white rounded-[4rem] shadow-2xl overflow-hidden border-[16px] border-white">
                  {juryImage && (
                    <Image
                      src={juryImage.imageUrl}
                      alt="Gurukul National Expert Jury Panel India"
                      fill
                      className="object-cover"
                      data-ai-hint={juryImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-10 left-10 right-10">
                     <div className="flex items-center gap-4 text-white">
                        <UsersRound className="h-10 w-10 text-secondary" />
                        <div>
                          <p className="font-headline text-2xl font-bold">National Expert Jury</p>
                          <p className="text-xs text-white/60 uppercase tracking-widest font-black">Manually Vetting Top 1% Papers</p>
                        </div>
                     </div>
                  </div>
                </div>
             </div>
             <div className="flex-1 space-y-8 order-1 lg:order-2">
                <Badge className="bg-secondary text-secondary-foreground px-4 py-1">Manual Authority</Badge>
                <h2 className="text-5xl md:text-6xl font-headline font-bold text-primary tracking-tighter">
                  Beyond Generic <br /><span className="text-secondary italic underline decoration-secondary/10">Algorithms.</span>
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed font-light italic">
                  "Every merit rank at Gurukul is manually audited. Our Ajinkya Standard combines digital precision with human wisdom to ensure absolute scholastic integrity."
                </p>
                <div className="space-y-6">
                   <div className="flex items-center gap-6 p-6 bg-white rounded-3xl shadow-sm border border-border">
                      <div className="h-12 w-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                        <CircleCheck className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-primary">Human-in-the-Loop Vetting</h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Final 3 stages of ranking are audited by PhDs</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-6 p-6 bg-white rounded-3xl shadow-sm border border-border">
                      <div className="h-12 w-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                        <ShieldCheck className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-primary">Biometric Exam Auditing</h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Prevention of proxy participation nationwide</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* AUTHORITY DIFFERENTIAL */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
           <div className="text-center mb-20 max-w-3xl mx-auto space-y-4">
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-primary tracking-tight">The Authority <br /><span className="text-secondary italic">Differential.</span></h2>
              <p className="text-muted-foreground text-lg font-light italic">"Why India's top 1% choose Ajinkya over legacy automated systems."</p>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* LEGACY COLUMN */}
              <div className="p-12 rounded-[3.5rem] bg-muted/30 border border-border space-y-10 opacity-60">
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-500/10 rounded-xl text-red-600">
                       <CircleX className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary">Legacy Generic Systems</h3>
                 </div>
                 <div className="space-y-6">
                    {[
                      { t: "Automated Result Generation", d: "Purely OMR-based receipt style reporting." },
                      { t: "Impersonal Interaction", d: "Zero mentorship or career predictive value." },
                      { t: "Paper-based Records", d: "Easily forged and untrusted by elite institutes." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                         <div className="h-6 w-6 rounded-full border border-red-200 flex items-center justify-center text-red-500 text-[10px] font-bold shrink-0">X</div>
                         <div>
                            <h4 className="font-bold text-primary/80">{item.t}</h4>
                            <p className="text-xs text-muted-foreground">{item.d}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* GURUKUL COLUMN */}
              <div className="p-12 rounded-[3.5rem] bg-primary text-white space-y-10 shadow-2xl relative overflow-hidden ring-4 ring-secondary/20">
                 <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Scale className="h-32 w-32 text-secondary" />
                 </div>
                 <div className="flex items-center gap-4 relative z-10">
                    <div className="p-3 bg-secondary/20 rounded-xl text-secondary">
                       <Crown className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold">The Ajinkya Standard</h3>
                 </div>
                 <div className="space-y-6 relative z-10">
                    {[
                      { t: "Manual Vetting Pipeline", d: "Every top-tier paper is audited by the National Jury." },
                      { t: "Psychometric DNA Prophecy", d: "Predicting career paths based on intellectual synthesis." },
                      { t: "Blockchain Merit Ledger", d: "Immutable credentials trusted by global organizations." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                         <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center text-primary text-[10px] font-black shrink-0"><CircleCheck className="h-4 w-4" /></div>
                         <div>
                            <h4 className="font-bold text-secondary">{item.t}</h4>
                            <p className="text-xs text-white/50">{item.d}</p>
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="pt-6 relative z-10">
                    <Button 
                      onClick={() => trackEvent('authority_cta_click')}
                      className="w-full bg-secondary text-primary font-black h-14 rounded-2xl hover:scale-[1.02] transition-transform"
                    >
                       Choose National Authority
                    </Button>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* IMPACT COUNTERS */}
      <ImpactCounters />

      {/* ELITE SCHOLAR TIER */}
      <section className="py-32 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter">Choose Your <span className="text-secondary italic">Honor.</span></h2>
            <p className="text-xl text-muted-foreground mt-4 font-light">Secure your child's legacy on the National Merit Ledger.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
             <Card className="p-12 rounded-[3.5rem] bg-white border-none shadow-xl flex flex-col items-center text-center">
                <Brain className="h-16 w-16 text-primary/20 mb-8" />
                <h3 className="text-2xl font-bold text-primary mb-2">Aspirant Cycle</h3>
                <div className="text-4xl font-black text-primary mb-6">₹299 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                <p className="text-sm text-muted-foreground mb-10 leading-relaxed">Standard participation with digital certification and national ranking access.</p>
                <Button 
                  variant="outline" 
                  onClick={() => trackEvent('standard_tier_select')}
                  className="w-full h-14 rounded-2xl font-black border-primary/20" asChild
                >
                  <Link href="/registration">Enroll Standard</Link>
                </Button>
             </Card>

             <Card className="p-12 rounded-[3.5rem] bg-primary border-4 border-secondary shadow-2xl flex flex-col items-center text-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Crown className="h-24 w-24 text-secondary" />
                </div>
                <Badge className="bg-secondary text-secondary-foreground font-black mb-4">MOST ELITE CHOICE</Badge>
                <h3 className="text-2xl font-bold text-white mb-2">Ajinkya Scholar DNA</h3>
                <div className="text-4xl font-black text-secondary mb-6">₹1,499 <span className="text-xs text-white/40 font-normal">/ Cycle</span></div>
                <ul className="text-left space-y-4 mb-10 text-white/70 text-sm font-medium">
                  <li className="flex items-center gap-3"><CircleCheck className="h-4 w-4 text-secondary" /> Psychometric Career Prophecy</li>
                  <li className="flex items-center gap-3"><CircleCheck className="h-4 w-4 text-secondary" /> Blockchain-Verified Credential</li>
                  <li className="flex items-center gap-3"><CircleCheck className="h-4 w-4 text-secondary" /> Physical Medal of Excellence</li>
                  <li className="flex items-center gap-3"><CircleCheck className="h-4 w-4 text-secondary" /> Professor Mentorship Bridge</li>
                </ul>
                <Button 
                  onClick={() => trackEvent('elite_tier_select')}
                  className="w-full h-14 bg-secondary text-secondary-foreground font-black rounded-2xl shadow-xl hover:scale-105 transition-all" asChild
                >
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
              The Ajinkya <br /><span className="text-secondary italic underline decoration-secondary/10">Standard.</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-8 pt-10">
              <Button 
                size="lg" 
                onClick={() => trackEvent('footer_enroll_click')}
                className="bg-primary text-white hover:bg-primary/90 font-black h-28 px-24 rounded-full text-3xl shadow-2xl hover:scale-105 transition-all" asChild
              >
                <Link href="/registration">Enroll Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary/5 h-28 px-24 rounded-full text-3xl font-bold" asChild>
                <Link href="/contact">School Partner</Link>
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
