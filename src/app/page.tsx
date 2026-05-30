
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ImpactCounters } from '@/components/ui/impact-counters';
import { 
  ArrowRight, 
  CheckCircle, 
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
  FileText,
  Medal,
  Flag,
  UserPlus,
  Monitor,
  Search,
  School as SchoolIcon,
  LayoutDashboard
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  { 
    title: "National Benchmarking", 
    desc: "Compare student performance against national standards to identify true potential and areas for growth.",
    icon: Flag,
    color: "text-blue-600"
  },
  { 
    title: "Standardized Evaluation", 
    desc: "Scientific marking schemes and rigorous proctoring trusted by premier schools across India.",
    icon: ShieldCheck,
    color: "text-green-600"
  },
  { 
    title: "Merit-Based Recognition", 
    desc: "Prestigious gold, silver, and bronze medals along with verifiable national merit certificates.",
    icon: Medal,
    color: "text-yellow-600"
  },
  { 
    title: "Curriculum Alignment", 
    desc: "Academic frameworks designed to bridge school boards with national competitive benchmarks.",
    icon: BookOpen,
    color: "text-purple-600"
  },
]

const subjectCards = [
  { name: "Mathematics", icon: Calculator, count: "Grade 1-12", color: "bg-blue-500", href: "/syllabus?subject=math" },
  { name: "Science", icon: Atom, count: "Grade 1-12", color: "bg-green-500", href: "/syllabus?subject=science" },
  { name: "English", icon: ScrollText, count: "Grade 1-12", color: "bg-orange-500", href: "/syllabus?subject=english" },
  { name: "Reasoning", icon: Users, count: "Grade 1-12", color: "bg-purple-500", href: "/syllabus?subject=reasoning" },
]

const roadmapSteps = [
  { title: "Enroll", desc: "Register individually or through school for the 2025 cycle.", icon: UserPlus },
  { title: "Prepare", desc: "Access standard syllabus and sample practice modules.", icon: BookOpen },
  { title: "Compete", desc: "Participate in proctored national level examinations.", icon: Monitor },
  { title: "Achieve", desc: "Win medals, scholarships, and merit certificates.", icon: Trophy },
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const awardImage = PlaceHolderImages.find(img => img.id === 'prize-distribution');

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-[#1C315E] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C315E] via-[#1C315E]/90 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm">
              <Star className="h-4 w-4 text-secondary fill-secondary" />
              <span className="text-xs font-bold text-secondary uppercase tracking-[0.3em]">National Talent Hunt 2025</span>
            </div>
            <h1 className="font-headline text-5xl md:text-8xl font-extrabold mb-8 leading-tight">
              Championing <span className="text-secondary italic">Academic</span> Excellence.
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-12 font-light leading-relaxed max-w-2xl">
              India's premier platform for identifying and nurturing student potential across 500+ schools through standardized competitive assessment.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold h-16 px-12 rounded-full text-lg shadow-2xl" asChild>
                <Link href="/registration">Register Now <ArrowRight className="ml-2 h-6 w-6" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 h-16 px-12 rounded-full text-lg backdrop-blur-sm" asChild>
                <Link href="/syllabus">Explore Framework</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <ImpactCounters />

      {/* The Journey Section */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-bold text-primary mb-4">Path to <span className="text-secondary italic">Excellence</span></h2>
            <p className="text-muted-foreground">A structured roadmap for your academic growth.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {roadmapSteps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-border shadow-sm group hover:-translate-y-2 transition-all">
                {i < roadmapSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/10 z-0" />
                )}
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-secondary mb-6 shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform">
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl font-bold text-primary mb-6">Built on Academic <span className="text-secondary italic">Integrity</span></h2>
            <p className="text-muted-foreground">We provide a transparent and rigorous evaluation system to help students identify their true academic standing at a national level.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="p-8 rounded-[2rem] bg-[#F7F8FA] border border-border/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Spotlight */}
      <section className="py-24 bg-[#1C315E] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
          <BookOpen className="h-[40rem] w-[40rem]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-16">
            <div className="max-w-2xl">
              <h2 className="font-headline text-4xl md:text-6xl font-bold mb-6">National <span className="text-secondary italic">Syllabus</span> Framework</h2>
              <p className="text-white/70 text-lg">Curriculum mapped for Classes 1 to 12, designed by expert panels to bridge school boards with competitive examinations.</p>
            </div>
            <Button className="bg-secondary text-secondary-foreground font-bold h-12 rounded-full px-8 shadow-lg shadow-secondary/20" asChild>
              <Link href="/olympiads">Explore All Subjects</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjectCards.map((sub, i) => (
              <Link key={i} href={sub.href}>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem] group hover:bg-white/10 transition-all cursor-pointer">
                  <div className={`w-12 h-12 ${sub.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <sub.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{sub.name}</h4>
                  <p className="text-xs text-white/50 uppercase tracking-widest font-semibold">{sub.count}</p>
                  <div className="mt-6 flex items-center text-secondary text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    View Syllabus <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Modes Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div>
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-6">Flexible <span className="text-secondary italic">Examination</span> Ecosystem</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  We offer multiple examination modes to ensure every student has the opportunity to compete comfortably and securely.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-[#F7F8FA] rounded-3xl border border-border">
                    <Globe className="h-8 w-8 text-secondary mb-4" />
                    <h4 className="font-bold text-primary mb-2">Online Proctored</h4>
                    <p className="text-xs text-muted-foreground">Secure AI-monitored exams from the comfort of your home.</p>
                  </div>
                  <div className="p-6 bg-[#F7F8FA] rounded-3xl border border-border">
                    <SchoolIcon className="h-8 w-8 text-secondary mb-4" />
                    <h4 className="font-bold text-primary mb-2">School Centered</h4>
                    <p className="text-xs text-muted-foreground">Traditional offline paper-based exams conducted at your school.</p>
                  </div>
                </div>
              </div>
              <Button size="lg" className="bg-primary text-white rounded-full h-14 px-10" asChild>
                <Link href="/registration">Choose Your Mode</Link>
              </Button>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-[3rem] overflow-hidden shadow-2xl border-[16px] border-muted/20">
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
              <div className="absolute -bottom-10 -right-10 bg-primary p-12 rounded-[2rem] shadow-2xl hidden md:block">
                 <p className="text-secondary font-black text-5xl">500+</p>
                 <p className="text-white/60 text-xs font-bold uppercase tracking-widest mt-2">Partner Schools</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Section */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-sm border border-border/50 flex flex-col md:flex-row items-center gap-12">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shrink-0 shadow-xl shadow-primary/20">
               <GraduationCap className="h-10 w-10 text-secondary" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">Empowering Merit with ₹25 Lakhs</h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl">
                Our national scholarship program recognizes academic brilliance. Top rankers receive educational grants to support their future academic endeavors.
              </p>
            </div>
            <Button size="lg" className="bg-secondary text-secondary-foreground font-bold h-14 px-10 rounded-full hover:scale-105 transition-transform" asChild>
              <Link href="/awards">View Merit Criteria</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Resources & CTA */}
      <section className="py-24 bg-[#1C315E] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h2 className="font-headline text-4xl md:text-7xl font-bold leading-tight">Empower Your Academic <span className="text-secondary italic">Future.</span></h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed font-light">
              Join thousands of students in the 2025 National Talent Hunt. Access sample papers, syllabus frameworks, and national guidelines.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold h-16 px-14 rounded-full text-xl shadow-2xl" asChild>
                <Link href="/registration">Student Enrollment</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-16 px-14 rounded-full text-xl backdrop-blur-md" asChild>
                <Link href="/contact">School Partnership</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
