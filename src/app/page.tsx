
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
  Zap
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

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const awardImage = PlaceHolderImages.find(img => img.id === 'prize-distribution');

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section - The Grand Entrance */}
      <section className="relative min-h-[95vh] flex items-center bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-8 backdrop-blur-md">
              <Star className="h-4 w-4 text-secondary fill-secondary animate-pulse" />
              <span className="text-xs font-bold text-secondary uppercase tracking-[0.4em]">National Excellence Hub 2025</span>
            </div>
            <h1 className="font-headline text-6xl md:text-9xl font-black mb-8 leading-[0.9] tracking-tight">
              Championing <span className="text-secondary italic">Scholastic</span> Pride.
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-12 font-light leading-relaxed max-w-3xl">
              India's premier standard for academic benchmarking. We identify, nurture, and celebrate the brightest minds through a standardized national framework.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-20 px-14 rounded-full text-xl shadow-[0_20px_50px_rgba(197,160,33,0.3)] transition-all hover:scale-105" asChild>
                <Link href="/registration">Enroll Now <ArrowRight className="ml-2 h-6 w-6" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-20 px-14 rounded-full text-xl backdrop-blur-sm" asChild>
                <Link href="/syllabus">Explore Framework</Link>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block animate-bounce opacity-30">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Impact Stats - Credibility in Numbers */}
      <ImpactCounters />

      {/* The Roadmap - Journey to the Podium */}
      <section className="py-32 bg-[#F7F8FA] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <h2 className="font-headline text-5xl md:text-6xl font-bold text-primary mb-6">Path to <span className="text-secondary italic">National Ranking</span></h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto mb-8 rounded-full" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">From registration to national recognition, we guide every student through a structured roadmap of growth.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {roadmapSteps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center group">
                <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center text-primary mb-8 shadow-xl shadow-primary/5 border border-border group-hover:bg-primary group-hover:text-white transition-all duration-500 hover:rotate-6">
                  <step.icon className="h-10 w-10 transition-transform group-hover:scale-110" />
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-black text-sm border-4 border-white">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed px-4">{step.desc}</p>
                {i < roadmapSteps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-[2px] bg-dashed-primary opacity-10 -z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars of Integrity */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div>
                <h2 className="font-headline text-5xl md:text-6xl font-bold text-primary mb-8">Built on <span className="text-secondary italic">Academic Rigor</span></h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                   Gurukul Olympiad isn't just a test; it's a scientific assessment ecosystem designed to identify the leaders of tomorrow.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {features.map((feature, i) => (
                    <div key={i} className="p-8 rounded-[2.5rem] bg-[#F7F8FA] border border-border group hover:bg-primary transition-all duration-500">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-secondary">
                        <feature.icon className={`h-7 w-7 ${feature.color} group-hover:text-white`} />
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-4 group-hover:text-white">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-white/70">{feature.desc}</p>
                    </div>
                  ))}
                </div>
             </div>
             
             <div className="relative">
                <div className="aspect-[4/5] relative rounded-[4rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] border-[20px] border-white">
                  {awardImage && (
                    <Image
                      src={awardImage.imageUrl}
                      alt={awardImage.description}
                      fill
                      className="object-cover"
                      data-ai-hint={awardImage.imageHint}
                    />
                  )}
                </div>
                <div className="absolute -bottom-12 -right-12 bg-primary p-12 rounded-[3rem] shadow-2xl hidden lg:block">
                   <p className="text-secondary font-black text-6xl">₹25L</p>
                   <p className="text-white/60 text-xs font-bold uppercase tracking-[0.2em] mt-3">Scholarship Pool 2025</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Subject Framework - The Core Hub */}
      <section className="py-32 bg-[#1C315E] text-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[40rem] h-[40rem] bg-secondary/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-[40rem] h-[40rem] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24">
            <div className="max-w-3xl">
              <h2 className="font-headline text-5xl md:text-7xl font-bold mb-8">National <span className="text-secondary italic">Curriculum</span> Hub</h2>
              <p className="text-white/60 text-xl font-light leading-relaxed">
                Meticulously designed for Classes 1 to 12. Our framework bridges international standards with Indian school board requirements.
              </p>
            </div>
            <Button size="lg" className="bg-secondary text-secondary-foreground font-black h-16 rounded-full px-12 text-lg shadow-xl shadow-secondary/20 hover:scale-105 transition-transform" asChild>
              <Link href="/olympiads">Explore All Modules</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {subjectCards.map((sub, i) => (
              <Link key={i} href={sub.href} className="group">
                <div className="h-full bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[3rem] transition-all duration-500 hover:bg-white/10 hover:border-secondary/30 hover:-translate-y-4">
                  <div className={`w-16 h-16 ${sub.color} rounded-[1.5rem] flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-transform`}>
                    <sub.icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold mb-3">{sub.name}</h4>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-black">{sub.count}</p>
                  <div className="mt-10 flex items-center text-secondary text-sm font-black opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2">
                    View Syllabus <ArrowRight className="ml-2 h-4 w-4" />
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
          <h2 className="font-headline text-5xl md:text-6xl font-bold text-primary mb-12">Seamless <span className="text-secondary italic">Examination</span> Ecosystem</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-20 leading-relaxed">
            Choose the mode that suits you best. Whether at school or from home, our proctoring ensures integrity.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="p-12 bg-[#F7F8FA] rounded-[4rem] border border-border group hover:shadow-2xl transition-all duration-500">
               <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <Globe className="h-10 w-10 text-secondary" />
               </div>
               <h3 className="text-3xl font-bold text-primary mb-4">Online Proctored</h3>
               <p className="text-muted-foreground leading-relaxed mb-8">Secure, AI-monitored exams conducted globally from the safety of your home.</p>
               <Button variant="outline" className="rounded-full h-12 px-8 border-primary/20 text-primary font-bold">Register Online</Button>
            </div>
            
            <div className="p-12 bg-primary text-white rounded-[4rem] group hover:shadow-2xl transition-all duration-500">
               <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
                  <SchoolIcon className="h-10 w-10 text-secondary" />
               </div>
               <h3 className="text-3xl font-bold mb-4">School Centered</h3>
               <p className="text-white/60 leading-relaxed mb-8">Traditional paper-based tests conducted at authorized partner school centers.</p>
               <Button className="bg-secondary text-secondary-foreground rounded-full h-12 px-8 font-bold border-none">Partner Your School</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call - Invitation to Excellence */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
           <Trophy className="absolute -bottom-20 -right-20 w-[40rem] h-[40rem]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="font-headline text-6xl md:text-8xl font-black text-white leading-[0.9]">
              Define Your <span className="text-secondary italic underline decoration-secondary/30">Future</span> Today.
            </h2>
            <p className="text-2xl text-white/50 font-light leading-relaxed max-w-2xl mx-auto">
              The 2025 National Talent Hunt is now open. Join thousands of students and compete for national prestige.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-black h-20 px-16 rounded-full text-2xl shadow-2xl transition-all hover:scale-105" asChild>
                <Link href="/registration">Register Student</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-20 px-16 rounded-full text-2xl backdrop-blur-md" asChild>
                <Link href="/contact">Partner with Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
