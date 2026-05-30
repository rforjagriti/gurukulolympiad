
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ImpactCounters } from '@/components/ui/impact-counters';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Trophy, 
  Star, 
  ShieldCheck, 
  Target, 
  Zap, 
  Bell, 
  CheckCircle2, 
  Brain, 
  Globe2, 
  Lock, 
  Sparkles, 
  BarChart3, 
  MousePointer2, 
  History, 
  TrendingUp, 
  Cpu, 
  Crown, 
  ZapIcon,
  Map,
  Activity,
  Heart
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  
  return (
    <div className="flex flex-col w-full bg-background overflow-hidden selection:bg-secondary selection:text-secondary-foreground">
      {/* ELITE TICKER - AUTHORITY SIGNAL */}
      <div className="bg-primary text-white border-b border-white/5 py-3 overflow-hidden whitespace-nowrap sticky top-20 z-40 backdrop-blur-xl bg-primary/95">
        <div className="flex items-center animate-marquee gap-16 font-bold text-[10px] uppercase tracking-[0.3em]">
          <div className="flex items-center gap-3 text-secondary"><Crown className="h-4 w-4" /> THE AJINKYA STANDARD 2025-26</div>
          <div className="flex items-center gap-3 text-secondary"><Bell className="h-4 w-4" /> ENROLLMENT CLOSING SOON</div>
          <div className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> MANUAL RESULTS VERIFIED</div>
          <div className="flex items-center gap-3 text-secondary"><Star className="h-4 w-4" /> ₹25 LAKH SCHOLARSHIP FUND ACTIVE</div>
          <div className="flex items-center gap-3"><Globe2 className="h-4 w-4 text-blue-400" /> 500+ PARTNER SCHOOLS NATIONWIDE</div>
        </div>
      </div>

      {/* HERO SECTION - THE MANIFESTO */}
      <section className="relative min-h-[95vh] flex items-center bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt="National Olympiad Examination Hall"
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
                Manual <br />
                <span className="text-secondary italic underline decoration-secondary/10">Excellence.</span>
              </h1>

              <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Benchmarking human potential with India's first digital-human hybrid evaluation framework. Built for the elite, verified by the Ajinkya Standard.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-16 rounded-full text-xl shadow-2xl transition-all hover:-translate-y-2" asChild>
                  <Link href="/registration">Enroll Now <ArrowRight className="ml-3 h-6 w-6" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-xl backdrop-blur-sm" asChild>
                  <Link href="/syllabus">Expert Manuals</Link>
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-5 hidden lg:block">
              <div className="p-12 bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:rotate-12 transition-transform">
                  <Cpu className="h-32 w-32 text-secondary" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-secondary rounded-[1.2rem] shadow-xl">
                      <ShieldCheck className="h-7 w-7 text-secondary-foreground" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white">Ajinkya Registry</h4>
                      <p className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-black">Manual Merit Vetting</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-white/60 font-black ml-2">National Roll Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. AJ-2025-XXXX" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 px-6 text-lg text-white focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>
                    <Button className="w-full h-14 bg-primary border border-white/10 hover:bg-white/5 font-black text-lg text-white rounded-2xl transition-all" asChild>
                       <Link href="/results" className="flex items-center justify-center">Authenticate Merit</Link>
                    </Button>
                    <div className="flex items-center justify-center gap-2 text-[10px] text-white/30 uppercase tracking-[0.2em] font-black">
                      <Lock className="h-3 w-3" /> Encrypted National Ledger
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT COUNTERS - PROOF OF SCALE */}
      <ImpactCounters />

      {/* REVENUE PILLAR: PREMIUM DNA SERVICES */}
      <section className="py-32 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-4">
            <Badge className="bg-secondary text-secondary-foreground font-black px-6 py-1.5 rounded-full uppercase tracking-[0.3em] text-[10px]">Premium Scholastic Insight</Badge>
            <h2 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter">National <span className="text-secondary italic">Merit DNA.</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">The ultimate career prediction tool for the next generation of Indian leaders.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: "Psychometric Mapping", desc: "Expert manual analysis of cognitive patterns and logical synthesis capabilities." },
              { icon: Target, title: "Career Prophecy", desc: "Predicting a student's alignment with high-value future domains like IISc Research or Strategic Leadership." },
              { icon: Trophy, title: "Elite Trophies", desc: "Unlock high-security physical medals and blockchain certificates upon achievement." },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-12 rounded-[3rem] shadow-sm border border-border group hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-secondary mb-8 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION SECTION */}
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
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-black h-28 px-24 rounded-full text-3xl shadow-2xl hover:scale-105 transition-all" asChild>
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
