
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ImpactCounters } from '@/components/ui/impact-counters';
import { 
  ArrowRight, 
  Trophy, 
  BookOpen, 
  Star, 
  ShieldCheck, 
  GraduationCap,
  Calculator,
  Atom,
  Globe,
  ScrollText,
  Flag,
  UserPlus,
  School,
  Medal,
  Target,
  Zap,
  Award,
  Bell,
  CheckCircle2,
  Brain,
  QrCode,
  Globe2,
  Lock,
  Sparkles,
  BarChart3,
  Search,
  ZapIcon,
  MousePointer2,
  History,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const toppers = [
  { name: "Aditya Sharma", rank: "Rank 1", school: "Global Academy", subject: "Mathematics", image: "https://picsum.photos/seed/topper1/200/200" },
  { name: "Ishita Gupta", rank: "Rank 1", school: "Modern School", subject: "Science", image: "https://picsum.photos/seed/topper2/200/200" },
  { name: "Rahul Verma", rank: "Rank 1", school: "St. Xavier's", subject: "English", image: "https://picsum.photos/seed/topper3/200/200" },
  { name: "Sneha Roy", rank: "Rank 2", school: "Delhi Public", subject: "Reasoning", image: "https://picsum.photos/seed/topper4/200/200" },
]

const pillars = [
  { title: "Conceptual Mastery", desc: "Scientific evaluation of fundamental depth across diverse boards.", icon: Brain },
  { title: "Logical Synthesis", desc: "Applying multi-layered logic to solve real-world complex data.", icon: Target },
  { title: "HOTS Integration", desc: "Higher Order Thinking Skills benchmarks for national toppers.", icon: Zap }
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const awardImage = PlaceHolderImages.find(img => img.id === 'prize-distribution');

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden selection:bg-secondary selection:text-secondary-foreground">
      
      {/* ELITE TICKER - URGENCY & SCALE */}
      <div className="bg-primary text-white border-b border-white/5 py-3 overflow-hidden whitespace-nowrap sticky top-20 z-40 backdrop-blur-xl bg-primary/95">
        <div className="flex items-center animate-marquee gap-16 font-bold text-[10px] uppercase tracking-[0.3em]">
          <div className="flex items-center gap-3 text-secondary"><Bell className="h-4 w-4" /> 2025-26 ENROLLMENT WINDOW OPEN</div>
          <div className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> MATHEMATICS RESULTS VERIFIED</div>
          <div className="flex items-center gap-3 text-secondary"><Star className="h-4 w-4" /> ₹25 LAKH SCHOLARSHIP FUND ACTIVE</div>
          <div className="flex items-center gap-3"><Globe2 className="h-4 w-4 text-blue-400" /> 500+ PARTNER SCHOOLS NATIONWIDE</div>
          <div className="flex items-center gap-3 text-secondary"><Bell className="h-4 w-4" /> 2025-26 ENROLLMENT WINDOW OPEN</div>
          <div className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> MATHEMATICS RESULTS VERIFIED</div>
        </div>
      </div>

      {/* GOD LEVEL HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover scale-105"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-transparent" />
        </div>
        
        <div className="absolute -top-40 -right-40 w-[60rem] h-[60rem] bg-secondary/5 rounded-full blur-[200px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mx-auto lg:mx-0">
                <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">The National Standard of Academic Honor</span>
              </div>
              
              <h1 className="font-headline text-5xl md:text-[7rem] font-black leading-[0.9] tracking-tighter">
                Defining <br />
                <span className="text-secondary italic underline decoration-secondary/10">National Merit.</span>
              </h1>

              <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Join 50,000+ elite scholars. Benchmark your potential with India's most rigorous academic evaluation framework.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-16 rounded-full text-xl shadow-2xl transition-all hover:-translate-y-2" asChild>
                  <Link href="/registration">Enroll Student <ArrowRight className="ml-3 h-6 w-6" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-xl backdrop-blur-sm" asChild>
                  <Link href="/syllabus">Explore Framework</Link>
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-5 hidden lg:block">
              <div className="p-10 bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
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

      {/* NATIONAL IMPACT - DYNAMIC COUNTERS */}
      <ImpactCounters />

      {/* DRONA IQ - INSTANT CHALLENGE (KILLER FEATURE) */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="bg-primary p-12 rounded-[4rem] text-white shadow-2xl relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <ZapIcon className="h-6 w-6 text-secondary fill-secondary" />
                  <span className="text-xs font-black uppercase tracking-[0.3em] text-secondary">Drona IQ - Instant Challenge</span>
                </div>
                <h3 className="text-3xl font-bold font-headline mb-6">Question of the Day</h3>
                <div className="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-6">
                   <p className="text-lg font-light leading-relaxed">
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
                <span className="text-[10px] font-black uppercase tracking-widest">Scientific Engagement</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tighter">Engagement <br /><span className="text-secondary italic">Redefined.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Gurukul isn't just an exam; it's a 365-day intellectual journey. Our Drona IQ challenges keep the mind sharp long after the competition ends.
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

      {/* NATIONAL BENCHMARKING - THE CONVINCER */}
      <section className="py-32 bg-[#F7F8FA] border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
                <BarChart3 className="h-4 w-4 text-secondary" />
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">Why Gurukul Benchmarking?</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tighter">School Grades <br /><span className="text-secondary italic">vs. National Merit.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                A 95% in school only measures memory. A National Percentile in Gurukul Olympiad measures **Potential**.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-10 bg-white rounded-[3rem] border border-border shadow-sm">
                  <h4 className="font-bold text-primary mb-2">School Exams</h4>
                  <p className="text-xs text-muted-foreground">Focus on rote learning and fixed syllabus. Lacks competitive pressure.</p>
                  <div className="mt-6 flex gap-2">
                    <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                       <div className="bg-primary/20 h-full w-[100%]" />
                    </div>
                  </div>
                </div>
                <div className="p-10 bg-primary text-white rounded-[3rem] shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                    <Trophy className="h-12 w-12" />
                  </div>
                  <h4 className="font-bold text-secondary mb-2">Gurukul Standard</h4>
                  <p className="text-xs text-white/60">Scientific Hot-Spot (HOTS) evaluation. National ranking against 50,000+ peers.</p>
                  <div className="mt-6 flex gap-2">
                    <div className="h-1.5 flex-1 bg-white/10 rounded-full overflow-hidden">
                       <div className="bg-secondary h-full w-[98%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-border">
                <h3 className="font-headline text-2xl font-bold text-primary mb-8 text-center">National Percentile Predictor</h3>
                <div className="space-y-8">
                   <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Expected Score (Mock)</label>
                     <input type="range" className="w-full accent-primary" />
                     <div className="flex justify-between text-[10px] font-bold">
                       <span>0</span>
                       <span>100</span>
                     </div>
                   </div>
                   <div className="p-8 bg-primary/5 rounded-3xl border border-dashed border-primary/20 text-center">
                      <div className="text-6xl font-black text-primary mb-2">94.2</div>
                      <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Predicted National Percentile</p>
                   </div>
                   <p className="text-[10px] text-center text-muted-foreground italic">
                     *Based on 2024 cycle historical data for Grade 6 Mathematics.
                   </p>
                   <Button className="w-full h-14 bg-secondary text-secondary-foreground font-black rounded-2xl shadow-xl hover:-translate-y-1 transition-all">
                     Download Full Analysis Roadmap
                   </Button>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-3xl shadow-2xl hidden md:block">
                 <Target className="h-10 w-10 text-secondary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ASSESSMENT DNA - SCIENTIFIC SECTION */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <Brain className="absolute -top-20 -left-20 w-[40rem] h-[40rem] text-primary" />
        </div>
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <div className="flex-1 space-y-12">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary text-white text-[10px] font-black uppercase tracking-widest">
                <Sparkles className="h-3 w-3 text-secondary" /> Drona IQ Methodology
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary leading-tight">Scientific <br /><span className="text-secondary italic">Assessment</span> DNA.</h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Our examinations are engineered to pinpoint intellectual potential using a globally calibrated scientific framework.
              </p>
              
              <div className="space-y-6">
                {pillars.map((pillar, i) => (
                  <div key={i} className="flex items-start gap-8 p-8 bg-[#F7F8FA] rounded-[3rem] border border-border shadow-sm hover:shadow-2xl transition-all group">
                    <div className="w-16 h-16 bg-primary/5 rounded-[1.5rem] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <pillar.icon className="h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-primary mb-2">{pillar.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full">
              <div className="aspect-square relative rounded-[6rem] overflow-hidden border-[15px] border-muted shadow-2xl">
                {awardImage && (
                  <Image src={awardImage.imageUrl} alt="National Recognition" fill className="object-cover" />
                )}
                <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-56 h-56 bg-white/10 backdrop-blur-3xl rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                     <ShieldCheck className="h-28 w-28 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST MARQUEE - ELITE INSTITUTIONS */}
      <section className="py-20 bg-primary overflow-hidden border-y border-white/5">
        <div className="container mx-auto px-4 mb-12 text-center">
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Trusted by over 500+ Prestigious Institutions Nationwide</p>
        </div>
        <div className="flex items-center animate-marquee gap-24 opacity-30">
          {[1,2,3,4,5,6,1,2,3,4,5,6].map((i, index) => (
            <div key={`${i}-${index}`} className="flex items-center gap-4 text-white">
              <School className="h-8 w-8" />
              <span className="font-headline text-2xl font-bold whitespace-nowrap">National School {i}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SUBJECT EXCELLENCE GALAXY */}
      <section className="py-32 bg-[#1C315E] text-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[50rem] h-[50rem] bg-secondary/5 rounded-full blur-[200px] pointer-events-none" />
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24 text-center lg:text-left">
            <div className="max-w-3xl">
              <h2 className="font-headline text-5xl md:text-[7rem] font-bold mb-8">Subject <br /><span className="text-secondary italic underline decoration-secondary/10">Excellence.</span></h2>
              <p className="text-2xl text-white/40 font-light leading-relaxed">
                Meticulously designed syllabus frameworks for Classes 1 to 12. Benchmark your potential against national standards.
              </p>
            </div>
            <Button size="lg" className="bg-secondary text-secondary-foreground font-black h-20 rounded-full px-16 text-xl shadow-2xl hover:scale-105 transition-transform" asChild>
              <Link href="/olympiads">Explore Blueprint</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Mathematics", icon: Calculator, color: "bg-blue-600", desc: "Logic & Precision" },
              { name: "Science", icon: Atom, color: "bg-emerald-600", desc: "Concept & Application" },
              { name: "English", icon: ScrollText, color: "bg-orange-600", desc: "Literacy & Command" },
              { name: "Reasoning", icon: Zap, color: "bg-purple-600", desc: "Synthesis & Patterns" }
            ].map((sub, i) => (
              <Link key={i} href="/syllabus" className="group">
                <div className="h-full bg-white/5 backdrop-blur-3xl border border-white/10 p-12 rounded-[4.5rem] transition-all duration-700 hover:bg-white/10 hover:border-secondary/50 hover:-translate-y-6">
                  <div className={`w-20 h-20 ${sub.color} rounded-[2rem] flex items-center justify-center mb-10 shadow-2xl group-hover:rotate-12 transition-all duration-500`}>
                    <sub.icon className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="text-3xl font-bold mb-2">{sub.name}</h4>
                  <p className="text-sm text-white/40 font-medium mb-12">{sub.desc}</p>
                  <div className="flex items-center text-secondary text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-3">
                    View Roadmap <ArrowRight className="ml-3 h-5 w-5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HALL OF MERIT - TOPPERS */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20 text-center lg:text-left">
            <div className="max-w-2xl">
              <h2 className="font-headline text-5xl md:text-[8rem] font-bold text-primary mb-6 tracking-tighter">Hall of <span className="text-secondary italic">Merit.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">Celebrating the national rank holders of the 2024 academic cycle.</p>
            </div>
            <Button variant="link" className="text-primary font-bold text-lg p-0" asChild>
               <Link href="/results">Full Merit List <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {toppers.map((topper, i) => (
              <div key={i} className="group">
                <div className="aspect-square relative rounded-[4rem] overflow-hidden mb-8 border-4 border-muted group-hover:border-secondary transition-all duration-700 shadow-xl shadow-primary/5">
                  <Image src={topper.image} alt={topper.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                  <div className="absolute top-6 right-6 bg-secondary text-secondary-foreground font-black px-5 py-2 rounded-full text-[10px] shadow-lg">
                    {topper.rank}
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors mb-2">{topper.name}</h4>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-black">{topper.subject} • {topper.school}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL - THE ELITE INVITATION */}
      <section className="py-40 bg-[#F7F8FA] relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-5xl mx-auto space-y-16">
            <div className="flex justify-center">
               <div className="p-5 bg-primary/5 rounded-[2rem] border border-primary/10">
                 <Trophy className="h-16 w-16 text-primary" />
               </div>
            </div>
            <h2 className="font-headline text-6xl md:text-[9.5rem] font-black text-primary leading-[0.8] tracking-tighter">
              Define Your <br /><span className="text-secondary italic underline decoration-secondary/10">Legacy.</span>
            </h2>
            <p className="text-2xl md:text-3xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto">
              The Drona IQ Merit Certificate is a national credential for life. Join the movement today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8 pt-6">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-black h-24 px-20 rounded-full text-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all" asChild>
                <Link href="/registration">Enroll Student Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary/5 h-24 px-20 rounded-full text-2xl" asChild>
                <Link href="/contact">Partner Your School</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
