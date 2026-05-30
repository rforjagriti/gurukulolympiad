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
  { name: "Dr. Rajesh Khanna", role: "Principal, Lotus Valley", content: "Gurukul Olympiad has set a new benchmark in how students are assessed. Their analytical reports are game-changers for schools.", avatar: "https://picsum.photos/seed/t1/100/100" },
  { name: "Megha Singhal", role: "Parent", content: "The AI feedback helped my daughter understand that her math logic was strong, but she needed speed. We registered for 2025 already!", avatar: "https://picsum.photos/seed/t2/100/100" },
  { name: "Siddharth Jain", role: "National Rank 1 (2024)", content: "Competing with 50,000+ peers gave me the confidence for my board exams. The merit certificate is my proudest achievement.", avatar: "https://picsum.photos/seed/t3/100/100" },
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Gurukul Olympiad Hub",
    "url": "https://gurukulolympiad.edu.in",
    "logo": "https://picsum.photos/seed/logo/200/200",
    "description": "India's premier National Olympiad platform for Mathematics, Science, and English.",
    "foundingDate": "2023",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123, Excellence Tower, Institutional Area, Janakpuri",
      "addressLocality": "New Delhi",
      "addressRegion": "Delhi",
      "postalCode": "110058",
      "addressCountry": "IN"
    }
  };

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden selection:bg-secondary selection:text-secondary-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* ELITE TICKER */}
      <div className="bg-primary text-white border-b border-white/5 py-3 overflow-hidden whitespace-nowrap sticky top-20 z-40 backdrop-blur-xl bg-primary/95">
        <div className="flex items-center animate-marquee gap-16 font-bold text-[10px] uppercase tracking-[0.3em]">
          <div className="flex items-center gap-3 text-secondary"><Crown className="h-4 w-4" /> NATIONAL EXCELLENCE CYCLE 2025-26</div>
          <div className="flex items-center gap-3 text-secondary"><Bell className="h-4 w-4" /> ENROLLMENT CLOSING SOON</div>
          <div className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> MATHEMATICS RESULTS VERIFIED</div>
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
                <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">The National Standard of Academic Honor</span>
              </div>
              
              <h1 className="font-headline text-5xl md:text-[7.5rem] font-black leading-[0.85] tracking-tighter">
                Nurturing <br />
                <span className="text-secondary italic underline decoration-secondary/10">The Elite.</span>
              </h1>

              <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Join 50,000+ top scholars. Benchmarking intelligence with India's most rigorous academic evaluation framework. Register for National Olympiad 2025.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-16 rounded-full text-xl shadow-2xl transition-all hover:-translate-y-2" asChild>
                  <Link href="/registration">Enroll Now <ArrowRight className="ml-3 h-6 w-6" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-xl backdrop-blur-sm" asChild>
                  <Link href="/syllabus">Explore Blueprint</Link>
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
                      <h4 className="text-2xl font-bold">Merit Registry</h4>
                      <p className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-black">Secure Verification Portal</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-white/60 font-black ml-2">National Roll Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. GOH-2025-XXXX" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>
                    <Button className="w-full h-14 bg-primary border border-white/10 hover:bg-white/5 font-black text-lg rounded-2xl transition-all" asChild>
                       <Link href="/results" className="flex items-center justify-center">Authenticate Merit</Link>
                    </Button>
                    <div className="flex items-center justify-center gap-2 text-[10px] text-white/30 uppercase tracking-[0.2em] font-black">
                      <Lock className="h-3 w-3" /> Encrypted National Database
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
                <span className="text-[10px] font-black uppercase tracking-widest">The Brilliance Pulse</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tighter">India's Intellectual <br /><span className="text-secondary italic">Heatmap.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Our real-time intelligence map highlights cities and schools emerging as national academic powerhouses. See where the future of India is being built.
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
                <p className="text-[10px] text-muted-foreground mt-4 italic">5,432 scholars registered in the last 24 hours.</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-primary/5 rounded-[4rem] border border-primary/10 flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full p-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                  <Image src="https://picsum.photos/seed/map/800/800" alt="National Heatmap" fill className="object-contain" data-ai-hint="India map data" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 px-6 py-3 bg-white shadow-2xl rounded-full">
                  <Activity className="h-4 w-4 text-secondary animate-bounce" />
                  <span className="text-xs font-black text-primary uppercase tracking-widest">Real-time National Data</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NATIONAL TOPPERS HALL OF FAME */}
      <section className="py-24 bg-[#1C315E] text-white overflow-hidden relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-bold mb-4">Hall of <span className="text-secondary italic">Merit</span></h2>
            <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-black">National Top Rank Holders 2024</p>
          </div>
          
          <div className="flex items-center animate-marquee gap-8">
            {[...nationalToppers, ...nationalToppers].map((topper, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-[2rem] min-w-[300px] backdrop-blur-md">
                 <div className="flex items-center justify-between mb-4">
                   <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center font-black text-secondary-foreground">
                     {topper.subject[0]}
                   </div>
                   <Badge className="bg-secondary text-secondary-foreground font-black">{topper.rank}</Badge>
                 </div>
                 <h4 className="text-xl font-bold">{topper.name}</h4>
                 <p className="text-sm text-secondary font-bold uppercase tracking-widest mt-1">{topper.subject} Olympiad</p>
                 <p className="text-xs text-white/40 mt-4 italic">{topper.school}</p>
              </div>
            ))}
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
                  <span className="text-xs font-black uppercase tracking-[0.3em] text-secondary">Drona IQ - Daily Spark</span>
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
                  <span>Category: Logical Reasoning</span>
                  <span className="flex items-center gap-2"><MousePointer2 className="h-3 w-3" /> 12,450 Participated Today</span>
                </div>
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-[80px]" />
            </div>

            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5 text-primary border border-primary/10">
                <Sparkles className="h-4 w-4 text-secondary" />
                <span className="text-[10px] font-black uppercase tracking-widest">Building Intellectual Streaks</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tighter">Engagement <br /><span className="text-secondary italic">Redefined.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Gurukul isn't just an exam; it's a 365-day intellectual journey. Our Daily Spark keeps the mind sharp long after the competition ends.
              </p>
              <div className="space-y-6">
                 <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center shrink-0">
                     <History className="h-6 w-6 text-secondary" />
                   </div>
                   <div>
                     <h4 className="font-bold text-primary mb-1">Adaptive Learning</h4>
                     <p className="text-sm text-muted-foreground">Every challenge is calibrated to the student's previous year performance.</p>
                   </div>
                 </div>
                 <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
                     <TrendingUp className="h-6 w-6 text-primary" />
                   </div>
                   <div>
                     <h4 className="font-bold text-primary mb-1">Live Leaderboards</h4>
                     <p className="text-sm text-muted-foreground">Daily rewards and national badges for consistent top performers.</p>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NATIONAL BENCHMARKING */}
      <section className="py-32 bg-[#F7F8FA] border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
                <BarChart3 className="h-4 w-4 text-secondary" />
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">The Competitive Advantage</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tighter">School Grades <br /><span className="text-secondary italic">vs. National Merit.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                A 95% in school only measures memory. A National Percentile in Gurukul Olympiad measures potential and competitive standing.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-10 bg-white rounded-[3rem] border border-border shadow-sm">
                  <h4 className="font-bold text-primary mb-2 text-sm uppercase tracking-widest">Standard School Exams</h4>
                  <p className="text-xs text-muted-foreground">Focus on rote learning and fixed syllabus. Lacks national competitive benchmarking.</p>
                </div>
                <div className="p-10 bg-primary text-white rounded-[3rem] shadow-2xl relative overflow-hidden group border border-white/5">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                    <Trophy className="h-12 w-12" />
                  </div>
                  <h4 className="font-bold text-secondary mb-2 text-sm uppercase tracking-widest">Gurukul Elite Standard</h4>
                  <p className="text-xs text-white/60">Scientific Hot-Spot (HOTS) evaluation. National ranking against 50,000+ top-tier peers.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-border">
                <h3 className="font-headline text-2xl font-bold text-primary mb-8 text-center flex items-center justify-center gap-3">
                  <Sparkles className="h-6 w-6 text-secondary" /> National Percentile Predictor
                </h3>
                <div className="space-y-8">
                   <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Expected Score (Mock Assessment)</label>
                     <input type="range" className="w-full accent-primary h-2 bg-muted rounded-full cursor-pointer" />
                     <div className="flex justify-between text-[10px] font-bold text-primary/40">
                       <span>BEGINNER</span>
                       <span>NATIONAL TOPPER</span>
                     </div>
                   </div>
                   <div className="p-10 bg-primary/5 rounded-[2.5rem] border border-dashed border-primary/20 text-center relative">
                      <div className="text-7xl font-black text-primary mb-2 tabular-nums">94.2</div>
                      <p className="text-[10px] font-black uppercase text-secondary tracking-[0.3em]">Predicted National Percentile</p>
                   </div>
                   <Button className="w-full h-16 bg-secondary text-secondary-foreground font-black rounded-2xl shadow-xl hover:-translate-y-1 transition-all" asChild>
                     <Link href="/registration">Get Certified Roadmap</Link>
                   </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary mb-4">
              <MessageSquare className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Trusted by the Education Community</span>
            </div>
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary tracking-tight">Voices of <span className="text-secondary italic">Excellence.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="p-12 bg-[#F7F8FA] rounded-[3.5rem] border border-border hover:shadow-2xl hover:-translate-y-2 transition-all group">
                <p className="text-lg italic text-primary/80 mb-10 leading-relaxed font-light">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 rounded-2xl overflow-hidden border-2 border-secondary shadow-lg">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h5 className="font-bold text-primary text-base">{t.name}</h5>
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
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
              Define Your <br /><span className="text-secondary italic underline decoration-secondary/10">Academic Legacy.</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-8 pt-10">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-black h-28 px-24 rounded-full text-3xl shadow-2xl hover:scale-105 transition-all" asChild>
                <Link href="/registration">Enroll Student Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary/5 h-28 px-24 rounded-full text-3xl font-bold" asChild>
                <Link href="/contact">Partner Your School</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}