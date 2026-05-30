
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ImpactCounters } from '@/components/ui/impact-counters';
import { 
  ArrowRight, 
  Trophy, 
  Users, 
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
  Brain
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  { 
    title: "National Benchmarking", 
    desc: "Every student's performance is mapped against national standards to pinpoint true academic potential.",
    icon: Flag,
    color: "text-blue-600"
  },
  { 
    title: "Standardized Evaluation", 
    desc: "Rigorous proctoring and scientific marking schemes trusted by over 500+ premier schools.",
    icon: ShieldCheck,
    color: "text-green-600"
  },
  { 
    title: "Merit-Based Awards", 
    desc: "High-security verifiable certificates and prestigious gold, silver, and bronze medals.",
    icon: Medal,
    color: "text-yellow-600"
  },
  { 
    title: "Strategic Curriculum", 
    desc: "A framework designed to bridge the gap between school boards and national competitive tests.",
    icon: Target,
    color: "text-purple-600"
  },
]

const subjectCards = [
  { name: "Mathematics", icon: Calculator, count: "Grade 1-12", color: "bg-blue-600", href: "/syllabus?subject=math" },
  { name: "Science", icon: Atom, count: "Grade 1-12", color: "bg-emerald-600", href: "/syllabus?subject=science" },
  { name: "English", icon: ScrollText, count: "Grade 1-12", color: "bg-orange-600", href: "/syllabus?subject=english" },
  { name: "Reasoning", icon: Zap, count: "Grade 1-12", color: "bg-purple-600", href: "/syllabus?subject=reasoning" },
]

const roadmapSteps = [
  { title: "Enroll", desc: "Register through school or individually for the 2025 cycle.", icon: UserPlus },
  { title: "Prepare", desc: "Access official syllabus and specialized practice modules.", icon: BookOpen },
  { title: "Compete", desc: "Participate in proctored national examinations.", icon: Monitor },
  { title: "Achieve", desc: "Unlock medals, merit certificates, and scholarships.", icon: Trophy },
]

const toppers = [
  { name: "Aditya Sharma", rank: "Rank 1", school: "Global Academy", subject: "Mathematics", image: "https://picsum.photos/seed/topper1/200/200" },
  { name: "Ishita Gupta", rank: "Rank 1", school: "Modern School", subject: "Science", image: "https://picsum.photos/seed/topper2/200/200" },
  { name: "Rahul Verma", rank: "Rank 1", school: "St. Xavier's", subject: "English", image: "https://picsum.photos/seed/topper3/200/200" },
  { name: "Sneha Roy", rank: "Rank 2", school: "Delhi Public", subject: "Reasoning", image: "https://picsum.photos/seed/topper4/200/200" },
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const awardImage = PlaceHolderImages.find(img => img.id === 'prize-distribution');

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden">
      {/* Breaking News Ticker - URGENCY */}
      <div className="bg-secondary/10 border-b border-secondary/20 py-3 overflow-hidden whitespace-nowrap">
        <div className="flex items-center animate-marquee gap-12 text-primary font-bold text-xs uppercase tracking-widest">
          <div className="flex items-center gap-2 text-secondary"><Bell className="h-4 w-4" /> REGISTRATIONS OPEN FOR 2025-26 CYCLE</div>
          <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> RESULTS DECLARED FOR SCIENCE OLYMPIAD 2024</div>
          <div className="flex items-center gap-2 text-secondary"><Star className="h-4 w-4" /> ₹25 LAKH SCHOLARSHIP FUND ANNOUNCED</div>
          <div className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-blue-600" /> 500+ PARTNER SCHOOLS ALREADY ENROLLED</div>
          <div className="flex items-center gap-2 text-secondary"><Bell className="h-4 w-4" /> REGISTRATIONS OPEN FOR 2025-26 CYCLE</div>
          <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> RESULTS DECLARED FOR SCIENCE OLYMPIAD 2024</div>
        </div>
      </div>

      {/* Hero Section - The Grand Entrance */}
      <section className="relative min-h-[90vh] flex items-center bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover scale-110 animate-pulse duration-[10000ms]"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-10 backdrop-blur-md">
              <div className="h-2 w-2 rounded-full bg-secondary animate-ping" />
              <span className="text-[10px] font-black text-secondary uppercase tracking-[0.4em]">National Excellence Hub 2025-26</span>
            </div>
            <h1 className="font-headline text-7xl md:text-[9.5rem] font-black mb-10 leading-[0.85] tracking-tight">
              Honoring <br />
              <span className="text-secondary italic underline decoration-secondary/10">Scholastic</span> Pride.
            </h1>
            <p className="text-xl md:text-3xl text-white/60 mb-16 font-light leading-relaxed max-w-3xl">
              India's premier standard for academic benchmarking. Identifying the brightest minds through a standardized national framework.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-16 rounded-full text-xl shadow-[0_20px_50px_rgba(197,160,33,0.3)] transition-all hover:scale-105 active:scale-95" asChild>
                <Link href="/registration">Enroll Student <ArrowRight className="ml-3 h-6 w-6" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-xl backdrop-blur-sm" asChild>
                <Link href="/syllabus">Explore Framework</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats - Credibility in Numbers */}
      <ImpactCounters />

      {/* Hall of Fame - GOD LEVEL SOCIAL PROOF */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-6">Hall of <span className="text-secondary italic">Excellence</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed">Celebrating the National Toppers of the 2024 Academic Cycle. Their journey inspires thousands.</p>
            </div>
            <Button variant="link" className="text-primary font-bold text-lg p-0" asChild>
               <Link href="/results">View Full Merit List <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {toppers.map((topper, i) => (
              <div key={i} className="group relative">
                <div className="aspect-square relative rounded-[3rem] overflow-hidden mb-6 border-4 border-muted group-hover:border-secondary transition-all duration-500 shadow-xl group-hover:shadow-secondary/20">
                  <Image src={topper.image} alt={topper.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground font-black px-4 py-1.5 rounded-full text-xs shadow-lg">
                    {topper.rank}
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors">{topper.name}</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-black mt-1">{topper.subject} • {topper.school}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scientific Assessment DNA */}
      <section className="py-32 bg-[#F7F8FA] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <Search className="absolute -top-20 -left-20 w-[40rem] h-[40rem] text-primary" />
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-24">
            <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-8">Assessment <span className="text-secondary italic">DNA</span></h2>
            <p className="text-xl text-muted-foreground leading-relaxed">Our proctored examinations are built on three scientific pillars to pinpoint true intellectual potential.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Conceptual Mastery", desc: "Going beyond rote learning to test the depth of fundamental understanding in every subject.", icon: Brain },
              { title: "Logical Application", desc: "Scientific scenarios that challenge students to apply concepts in real-world problem solving.", icon: Target },
              { title: "HOTS Framework", desc: "Higher Order Thinking Skills questions that distinguish national toppers from the crowd.", icon: Zap }
            ].map((pillar, i) => (
              <div key={i} className="p-12 bg-white rounded-[4rem] border border-border shadow-sm hover:shadow-2xl transition-all duration-500 text-center group hover:-translate-y-4">
                <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <pillar.icon className="h-10 w-10 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{pillar.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Roadmap - Journey to the Podium */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <h2 className="font-headline text-5xl md:text-[6rem] font-bold text-primary mb-6">Path to <span className="text-secondary italic underline decoration-secondary/20">Prestige</span></h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">From registration to national ranking, we guide every scholar through a structured roadmap of growth.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {roadmapSteps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center group">
                <div className="w-28 h-28 bg-white rounded-[2.5rem] flex items-center justify-center text-primary mb-10 shadow-xl shadow-primary/5 border border-border group-hover:bg-primary group-hover:text-white transition-all duration-700 hover:rotate-6">
                  <step.icon className="h-12 w-12 transition-transform group-hover:scale-110" />
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-black text-sm border-4 border-white shadow-lg">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-primary mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed px-6 font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* National Curriculum Hub */}
      <section className="py-32 bg-[#1C315E] text-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[40rem] h-[40rem] bg-secondary/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-[40rem] h-[40rem] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24">
            <div className="max-w-3xl">
              <h2 className="font-headline text-5xl md:text-8xl font-bold mb-10 leading-tight">National <br /><span className="text-secondary italic underline decoration-secondary/10">Curriculum</span> Hub</h2>
              <p className="text-white/50 text-2xl font-light leading-relaxed">
                Meticulously designed for Classes 1 to 12. Our framework bridges international standards with Indian school board requirements.
              </p>
            </div>
            <Button size="lg" className="bg-secondary text-secondary-foreground font-black h-20 rounded-full px-16 text-xl shadow-2xl shadow-secondary/30 hover:scale-110 transition-transform active:scale-95" asChild>
              <Link href="/olympiads">Explore All Modules</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {subjectCards.map((sub, i) => (
              <Link key={i} href={sub.href} className="group">
                <div className="h-full bg-white/5 backdrop-blur-3xl border border-white/10 p-12 rounded-[4rem] transition-all duration-700 hover:bg-white/10 hover:border-secondary/50 hover:-translate-y-6">
                  <div className={`w-20 h-20 ${sub.color} rounded-[2rem] flex items-center justify-center mb-10 shadow-2xl group-hover:scale-125 group-hover:rotate-6 transition-all duration-500`}>
                    <sub.icon className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="text-3xl font-bold mb-4">{sub.name}</h4>
                  <p className="text-xs text-white/30 uppercase tracking-[0.3em] font-black">{sub.count}</p>
                  <div className="mt-12 flex items-center text-secondary text-sm font-black opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-3">
                    Detailed Syllabus <ArrowRight className="ml-3 h-5 w-5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Examination Ecosystem */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-5xl md:text-8xl font-bold text-primary mb-12">Seamless <span className="text-secondary italic">Examination</span> Ecosystem</h2>
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto mb-24 leading-relaxed font-light">
            Choose the mode that suits you best. Whether at school or from home, our proctoring ensures complete academic integrity.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            <div className="p-16 bg-[#F7F8FA] rounded-[5rem] border border-border group hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] transition-all duration-700">
               <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-lg group-hover:rotate-12 transition-transform">
                  <Globe className="h-12 w-12 text-secondary" />
               </div>
               <h3 className="text-4xl font-bold text-primary mb-6">Online Proctored</h3>
               <p className="text-muted-foreground leading-relaxed mb-12 text-lg">Secure, AI-monitored exams conducted globally from the safety of your home environment.</p>
               <Button variant="outline" className="rounded-full h-16 px-12 border-primary/20 text-primary font-bold text-lg hover:bg-primary hover:text-white transition-all">Register Online</Button>
            </div>
            
            <div className="p-16 bg-primary text-white rounded-[5rem] group hover:shadow-[0_50px_100px_-20px_rgba(28,49,94,0.4)] transition-all duration-700">
               <div className="w-24 h-24 bg-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-10 group-hover:rotate-12 transition-transform">
                  <SchoolIcon className="h-12 w-12 text-secondary" />
               </div>
               <h3 className="text-4xl font-bold mb-6">School Centered</h3>
               <p className="text-white/50 leading-relaxed mb-12 text-lg">Traditional paper-based tests conducted at authorized partner school centers nationwide.</p>
               <Button className="bg-secondary text-secondary-foreground rounded-full h-16 px-12 font-bold text-lg border-none hover:scale-105 active:scale-95 transition-all">Partner Your School</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Pool - PRESTIGE SECTION */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4">
           <GraduationCap className="h-[45rem] w-[45rem]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <h2 className="font-headline text-5xl md:text-8xl font-black text-white leading-tight">National <br /><span className="text-secondary italic underline decoration-secondary/10">Merit</span> Grants</h2>
              <p className="text-2xl text-white/50 font-light leading-relaxed">
                Empowering the bright minds of India. We offer annual scholarships totaling ₹25 Lakhs to support the further education of our national toppers.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="p-10 bg-white/5 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all group">
                   <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Medal className="h-7 w-7 text-secondary-foreground" />
                   </div>
                   <h4 className="text-2xl font-bold text-secondary mb-3">Academic Excellence</h4>
                   <p className="text-sm text-white/40 font-medium">Cash grants for Top 10 National Ranks in Core subjects.</p>
                </div>
                <div className="p-10 bg-white/5 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all group">
                   <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Award className="h-7 w-7 text-white" />
                   </div>
                   <h4 className="text-2xl font-bold text-white mb-3">Creative Merit</h4>
                   <p className="text-sm text-white/40 font-medium">Fellowships for top performers in Art and Literature.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-[5rem] overflow-hidden border-[25px] border-white/10 shadow-2xl">
                {awardImage && (
                  <Image src={awardImage.imageUrl} alt="Award Ceremony" fill className="object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-16 left-16">
                   <div className="text-7xl font-black text-secondary tracking-tight">₹25L</div>
                   <div className="text-white/60 text-xs font-bold uppercase tracking-[0.3em] mt-2">Annual Merit Pool</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call - Invitation to Excellence */}
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-5xl mx-auto space-y-16">
            <h2 className="font-headline text-7xl md:text-[9.5rem] font-black text-primary leading-[0.85] tracking-tighter">
              Define Your <br /><span className="text-secondary italic underline decoration-secondary/10">Legacy.</span>
            </h2>
            <p className="text-3xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto">
              The 2025 National Talent Hunt is now open. Join thousands of students and compete for national prestige.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-black h-24 px-20 rounded-full text-2xl shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all" asChild>
                <Link href="/registration">Register Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary/5 h-24 px-20 rounded-full text-2xl" asChild>
                <Link href="/contact">Partner Schools</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

