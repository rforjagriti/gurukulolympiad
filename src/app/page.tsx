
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
  MessageSquare, 
  Crown, 
  ZapIcon,
  Map,
  Activity
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const nationalToppers = [
  { name: "Aryan Sharma", rank: "Rank 1", subject: "Maths", school: "Delhi Public School" },
  { name: "Sanya Gupta", rank: "Rank 1", subject: "Science", school: "The Heritage School" },
  { name: "Ishaan Malhotra", rank: "Rank 1", subject: "English", school: "St. Xavier's" },
  { name: "Ananya Roy", rank: "Rank 1", subject: "Reasoning", school: "Modern School" },
]

const testimonials = [
  { name: "Dr. Rajesh Khanna", role: "Principal, Lotus Valley", content: "The Ajinkya Standard has set a new benchmark in how students are assessed. Their manual vetting process is the future of academic honor.", avatar: "https://picsum.photos/seed/t1/100/100" },
  { name: "Megha Singhal", role: "Parent", content: "The Expert DNA feedback helped my daughter understand that her math logic was strong. We registered for the 2025 cycle immediately!", avatar: "https://picsum.photos/seed/t2/100/100" },
  { name: "Siddharth Jain", role: "National Rank 1 (2024)", content: "The Ajinkya Standard gave me the confidence for my board exams. The merit certificate is my proudest achievement.", avatar: "https://picsum.photos/seed/t3/100/100" },
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  
  return (
    <div className="flex flex-col w-full bg-background overflow-hidden selection:bg-secondary selection:text-secondary-foreground">
      {/* ELITE TICKER */}
      <div className="bg-primary text-white border-b border-white/5 py-3 overflow-hidden whitespace-nowrap sticky top-20 z-40 backdrop-blur-xl bg-primary/95">
        <div className="flex items-center animate-marquee gap-16 font-bold text-[10px] uppercase tracking-[0.3em]">
          <div className="flex items-center gap-3 text-secondary"><Crown className="h-4 w-4" /> THE AJINKYA STANDARD 2025-26</div>
          <div className="flex items-center gap-3 text-secondary"><Bell className="h-4 w-4" /> ENROLLMENT CLOSING SOON</div>
          <div className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> MANUAL RESULTS VERIFIED</div>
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
              alt="National Olympiad Examination Hall"
              fill
              className="object-cover scale-105"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mx-auto lg:mx-0">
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
                  <Link href="/syllabus">Expert Blueprint</Link>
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
                      <h4 className="text-2xl font-bold">Ajinkya Registry</h4>
                      <p className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-black">Manual Merit Vetting</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-white/60 font-black ml-2">National Roll Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. AJ-2025-XXXX" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>
                    <Button className="w-full h-14 bg-primary border border-white/10 hover:bg-white/5 font-black text-lg rounded-2xl transition-all" asChild>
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

      {/* IMPACT COUNTERS */}
      <ImpactCounters />

      {/* NATIONAL BRILLIANCE PULSE */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5 text-primary border border-primary/10">
                <Map className="h-4 w-4 text-secondary" />
                <span className="text-[10px] font-black uppercase tracking-widest">The Ajinkya Heartbeat</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tighter">National <br /><span className="text-secondary italic">Excellence Map.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Our real-time intelligence heatmap highlights cities emerging as national academic powerhouses, measured strictly by the Ajinkya Standard.
              </p>
              <div className="p-8 bg-muted/30 rounded-[3rem] border border-dashed border-primary/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black uppercase tracking-widest text-primary">Live Pulse: New Delhi</span>
                  <Badge className="bg-emerald-500 text-white animate-pulse">High Activity</Badge>
                </div>
                <div className="flex gap-2">
                  <div className="h-2 flex-1 bg-primary rounded-full" />
                  <div className="h-2 w-1/4 bg-primary/20 rounded-full" />
                </div>
                <p className="text-[10px] text-muted-foreground mt-4 italic">5,432 scholars benchmarked today.</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-primary/5 rounded-[4rem] border border-primary/10 flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full p-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                  <Image src="https://picsum.photos/seed/map/800/800" alt="National Heatmap" fill className="object-contain" data-ai-hint="India map" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 px-6 py-3 bg-white shadow-2xl rounded-full">
                  <Activity className="h-4 w-4 text-secondary animate-bounce" />
                  <span className="text-xs font-black text-primary uppercase tracking-widest">Ajinkya Intelligence Pulse</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DRONA IQ - DAILY SPARK */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="bg-primary p-12 rounded-[4rem] text-white shadow-2xl relative z-10 border border-white/10">
                <div className="flex items-center gap-3 mb-8">
                  <ZapIcon className="h-6 w-6 text-secondary fill-secondary" />
                  <span className="text-xs font-black uppercase tracking-[0.3em] text-secondary">Expert Logic - Daily Spark</span>
                </div>
                <h3 className="text-3xl font-bold font-headline mb-6">Question of the Day</h3>
                <div className="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-6">
                   <p className="text-lg font-light leading-relaxed italic">
                     "A clock strikes once at 1 o'clock, twice at 2 o'clock, and so on. How many times will it strike in 24 hours?"
                   </p>
                   <div className="grid grid-cols-2 gap-4">
                      {['156', '300', '144', '78'].map((ans) => (
                        <button key={ans} className="h-14 border border-white/10 rounded-2xl flex items-center justify-center font-bold hover:bg-secondary hover:text-secondary-foreground transition-all">
                          {ans}
                        </button>
                      ))}
                   </div>
                </div>
                <div className="mt-8 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-white/40">
                  <span>Manual Calibration: Expert Panel</span>
                  <span className="flex items-center gap-2"><MousePointer2 className="h-3 w-3" /> 12,450 Scholars Participated</span>
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5 text-primary border border-primary/10">
                <Sparkles className="h-4 w-4 text-secondary" />
                <span className="text-[10px] font-black uppercase tracking-widest">Manual Intellectual Growth</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tighter">Authority <br /><span className="text-secondary italic">Redefined.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Gurukul isn't just an exam; it's a 365-day journey of academic honor. The Ajinkya Standard ensures the mind stays sharp through expert manual synthesis.
              </p>
              <div className="space-y-6">
                 <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center shrink-0">
                     <History className="h-6 w-6 text-secondary" />
                   </div>
                   <div>
                     <h4 className="font-bold text-primary mb-1">Adaptive Logic</h4>
                     <p className="text-sm text-muted-foreground">Every challenge is manually calibrated to human potential benchmarks.</p>
                   </div>
                 </div>
                 <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
                     <TrendingUp className="h-6 w-6 text-primary" />
                   </div>
                   <div>
                     <h4 className="font-bold text-primary mb-1">Manual Merit Lists</h4>
                     <p className="text-sm text-muted-foreground">Daily rewards and national badges for consistent top performers.</p>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-48 bg-[#F7F8FA] relative overflow-hidden">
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
          </div>
        </div>
      </section>
    </div>
  );
}
