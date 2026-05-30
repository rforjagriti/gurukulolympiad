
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
  Monitor,
  School as SchoolIcon,
  Medal,
  Target,
  Zap,
  Award,
  Bell,
  CheckCircle2,
  TrendingUp,
  Search,
  Brain,
  QrCode,
  Globe2,
  Lock
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const toppers = [
  { name: "Aditya Sharma", rank: "Rank 1", school: "Global Academy", subject: "Mathematics", image: "https://picsum.photos/seed/topper1/200/200" },
  { name: "Ishita Gupta", rank: "Rank 1", school: "Modern School", subject: "Science", image: "https://picsum.photos/seed/topper2/200/200" },
  { name: "Rahul Verma", rank: "Rank 1", school: "St. Xavier's", subject: "English", image: "https://picsum.photos/seed/topper3/200/200" },
  { name: "Sneha Roy", rank: "Rank 2", school: "Delhi Public", subject: "Reasoning", image: "https://picsum.photos/seed/topper4/200/200" },
]

const pillars = [
  { title: "Conceptual Mastery", desc: "Scientific evaluation of fundamental depth.", icon: Brain },
  { title: "Logical Synthesis", desc: "Applying logic to complex real-world data.", icon: Target },
  { title: "HOTS Integration", desc: "Higher Order Thinking Skills benchmarks.", icon: Zap }
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const awardImage = PlaceHolderImages.find(img => img.id === 'prize-distribution');

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden selection:bg-secondary selection:text-secondary-foreground">
      
      {/* ELITE TICKER - URGENCY & SCALE */}
      <div className="bg-primary text-white border-b border-white/5 py-4 overflow-hidden whitespace-nowrap sticky top-20 z-40 backdrop-blur-xl bg-primary/95">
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
      <section className="relative min-h-screen flex items-center bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover scale-110 animate-pulse duration-[15000ms]"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-transparent" />
        </div>
        
        {/* Abstract Shapes */}
        <div className="absolute -top-40 -right-40 w-[60rem] h-[60rem] bg-secondary/5 rounded-full blur-[200px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[50rem] h-[50rem] bg-accent/10 rounded-full blur-[200px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="max-w-6xl">
            <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 mb-12 backdrop-blur-md">
              <div className="h-2.5 w-2.5 rounded-full bg-secondary shadow-[0_0_15px_rgba(197,160,33,1)] animate-pulse" />
              <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">The National Standard of Academic Honor</span>
            </div>
            
            <h1 className="font-headline text-[5rem] md:text-[11rem] font-black mb-12 leading-[0.82] tracking-tighter">
              Inspiring <br />
              <span className="text-secondary italic underline decoration-secondary/10">Meritocracy.</span>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="text-2xl md:text-4xl text-white/50 mb-16 font-light leading-snug max-w-2xl">
                  Building a legacy of <span className="text-white font-medium">intellectual excellence</span>. The premier platform for national benchmarking and scholastic recognition.
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-16 rounded-full text-xl shadow-[0_25px_60px_rgba(197,160,33,0.4)] transition-all hover:-translate-y-2 active:scale-95" asChild>
                    <Link href="/registration">Enroll for 2025 <ArrowRight className="ml-3 h-6 w-6" /></Link>
                  </Button>
                  <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-xl backdrop-blur-sm" asChild>
                    <Link href="/syllabus">Explore Framework</Link>
                  </Button>
                </div>
              </div>
              
              {/* Quick Verification Widget */}
              <div className="lg:col-span-5 pb-4 hidden lg:block">
                <div className="p-10 bg-white/5 backdrop-blur-2xl rounded-[3.5rem] border border-white/10 shadow-2xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-secondary rounded-2xl">
                      <QrCode className="h-6 w-6 text-secondary-foreground" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">Instant Verification</h4>
                      <p className="text-xs text-white/40 uppercase tracking-widest font-black">Merit ID Lookup</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Enter Roll Number / Merit ID" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>
                    <Button className="w-full h-14 bg-primary border border-white/10 hover:bg-white/5 font-bold rounded-2xl">
                      Validate Achievement
                    </Button>
                    <p className="text-[10px] text-white/30 text-center uppercase tracking-widest font-black flex items-center justify-center gap-2">
                      <Lock className="h-3 w-3" /> Encrypted National Database
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT COUNTERS */}
      <ImpactCounters />

      {/* THE MERIT JOURNEY - GOD LEVEL STEPPER */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-24">
            <h2 className="font-headline text-5xl md:text-8xl font-bold text-primary mb-8 tracking-tighter">Road to <span className="text-secondary italic underline decoration-secondary/20">The Podium</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">From initial enrollment to receiving national honors, we provide a structured path for every scholar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 relative">
            <div className="hidden md:block absolute top-14 left-0 right-0 h-[2px] bg-muted-foreground/10 -z-10" />
            {[
              { title: "Enroll", desc: "Secure your spot in the national hunt.", icon: UserPlus, status: "Open" },
              { title: "Excel", desc: "Access the Drona IQ preparation modules.", icon: BookOpen, status: "2025" },
              { title: "Compete", desc: "Take part in proctored examinations.", icon: Flag, status: "Nationwide" },
              { title: "Achieve", desc: "Unlock medals, grants, and prestige.", icon: Trophy, status: "Finals" }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-28 h-28 bg-white border border-border rounded-[2.5rem] flex items-center justify-center text-primary mb-10 shadow-xl group-hover:bg-primary group-hover:text-white transition-all duration-700 relative hover:rotate-6">
                  <step.icon className="h-12 w-12" />
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-secondary rounded-full border-4 border-white flex items-center justify-center text-xs font-black shadow-lg">
                    {i + 1}
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-primary mb-3">{step.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed px-4">{step.desc}</p>
                <div className="mt-6 text-[10px] font-black uppercase tracking-[0.3em] text-secondary opacity-0 group-hover:opacity-100 transition-all">
                  {step.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ASSESSMENT DNA - SCIENTIFIC SECTION */}
      <section className="py-32 bg-[#F7F8FA] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <Brain className="absolute -top-20 -left-20 w-[40rem] h-[40rem] text-primary" />
        </div>
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1 space-y-12">
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary leading-tight">Scientific <br /><span className="text-secondary italic underline decoration-secondary/10">Assessment</span> DNA.</h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Our proctored examinations are built on three scientific pillars designed by elite subject matter experts to pinpoint true intellectual potential.
              </p>
              
              <div className="space-y-8">
                {pillars.map((pillar, i) => (
                  <div key={i} className="flex items-start gap-6 p-8 bg-white rounded-[2.5rem] border border-border shadow-sm hover:shadow-xl transition-all group">
                    <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <pillar.icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-primary mb-1">{pillar.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full">
              <div className="aspect-square relative rounded-[5rem] overflow-hidden border-[20px] border-white shadow-2xl">
                {awardImage && (
                  <Image src={awardImage.imageUrl} alt="National Recognition" fill className="object-cover" />
                )}
                <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 bg-white/10 backdrop-blur-3xl rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                     <ShieldCheck className="h-24 w-24 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NATIONAL SYLLABUS GALAXY */}
      <section className="py-32 bg-[#1C315E] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-secondary/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24">
            <div className="max-w-3xl">
              <h2 className="font-headline text-5xl md:text-8xl font-bold mb-8">Subject <br /><span className="text-secondary italic underline decoration-secondary/10">Excellence.</span></h2>
              <p className="text-2xl text-white/40 font-light leading-relaxed">
                A meticulously designed framework for Classes 1 to 12. Validated against national and international scholastic standards.
              </p>
            </div>
            <Button size="lg" className="bg-secondary text-secondary-foreground font-black h-20 rounded-full px-16 text-xl shadow-2xl shadow-secondary/20 hover:scale-110 transition-transform active:scale-95" asChild>
              <Link href="/olympiads">Explore All Modules</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Mathematics", icon: Calculator, color: "bg-blue-600" },
              { name: "Science", icon: Atom, color: "bg-emerald-600" },
              { name: "English", icon: ScrollText, color: "bg-orange-600" },
              { name: "Reasoning", icon: Zap, color: "bg-purple-600" }
            ].map((sub, i) => (
              <Link key={i} href="/syllabus" className="group">
                <div className="h-full bg-white/5 backdrop-blur-3xl border border-white/10 p-12 rounded-[4rem] transition-all duration-700 hover:bg-white/10 hover:border-secondary/50 hover:-translate-y-6">
                  <div className={`w-20 h-20 ${sub.color} rounded-[2rem] flex items-center justify-center mb-10 shadow-2xl group-hover:rotate-12 transition-all duration-500`}>
                    <sub.icon className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="text-3xl font-bold mb-4">{sub.name}</h4>
                  <p className="text-xs text-white/30 uppercase tracking-[0.3em] font-black">Classes 1-12</p>
                  <div className="mt-12 flex items-center text-secondary text-sm font-black opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-3">
                    View Blueprint <ArrowRight className="ml-3 h-5 w-5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HALL OF FAME - TOPPERS SECTION */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="font-headline text-5xl md:text-8xl font-bold text-primary mb-6 tracking-tighter">Hall of <span className="text-secondary italic">Merit.</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">Celebrating the brilliant minds who defined academic standards in the 2024 Cycle.</p>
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
                  <div className="absolute top-6 right-6 bg-secondary text-secondary-foreground font-black px-5 py-2 rounded-full text-xs shadow-lg">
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
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-5xl mx-auto space-y-20">
            <h2 className="font-headline text-[5rem] md:text-[10rem] font-black text-primary leading-[0.8] tracking-tighter">
              Define Your <br /><span className="text-secondary italic underline decoration-secondary/10">Legacy.</span>
            </h2>
            <p className="text-3xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto">
              Join the thousands of students who compete for national prestige and academic grants. Enrollment for the 2025 cycle is now open.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-black h-24 px-20 rounded-full text-2xl shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all" asChild>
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
