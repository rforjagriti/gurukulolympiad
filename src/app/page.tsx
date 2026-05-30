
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
  Flag
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  { 
    title: "National Benchmarking", 
    desc: "Compare student performance against national standards to identify true potential.",
    icon: Flag,
    color: "text-blue-600"
  },
  { 
    title: "Standardized Evaluation", 
    desc: "Scientific marking schemes trusted by over 500+ premier schools across India.",
    icon: ShieldCheck,
    color: "text-green-600"
  },
  { 
    title: "Merit-Based Awards", 
    desc: "Prestigious gold, silver, and bronze medals along with national certificates.",
    icon: Medal,
    color: "text-yellow-600"
  },
  { 
    title: "Comprehensive Syllabus", 
    desc: "Curriculum designed to bridge the gap between school boards and competitive exams.",
    icon: BookOpen,
    color: "text-purple-600"
  },
]

const subjectCards = [
  { name: "Mathematics", icon: Calculator, count: "Grade 1-12", color: "bg-blue-500" },
  { name: "Science", icon: Atom, count: "Grade 1-12", color: "bg-green-500" },
  { name: "English", icon: ScrollText, count: "Grade 1-12", color: "bg-orange-500" },
  { name: "Gen. Knowledge", icon: Globe, count: "Grade 1-12", color: "bg-purple-500" },
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const awardImage = PlaceHolderImages.find(img => img.id === 'prize-distribution');

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-[#1C315E] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm animate-in fade-in slide-in-from-left duration-700">
              <Star className="h-4 w-4 text-secondary fill-secondary" />
              <span className="text-xs font-bold text-secondary uppercase tracking-[0.3em]">India's Premier Olympiad Hub</span>
            </div>
            <h1 className="font-headline text-5xl md:text-8xl font-extrabold mb-8 leading-tight animate-in fade-in slide-in-from-bottom duration-700">
              Identifying <span className="text-secondary italic">Excellence</span>, Shaping Futures.
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-12 font-light leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom duration-1000">
              Providing a national platform for students from Classes 1 to 12 to showcase their academic brilliance and win prestigious honors.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom duration-1000">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold h-16 px-12 rounded-full text-lg shadow-2xl" asChild>
                <Link href="/registration">Enroll for 2025 Cycle <ArrowRight className="ml-2 h-6 w-6" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 h-16 px-12 rounded-full text-lg backdrop-blur-sm" asChild>
                <Link href="/syllabus">View Framework</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <ImpactCounters />

      {/* Core Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl font-bold text-primary mb-6">Built on Foundation of <span className="text-secondary italic">Trust</span></h2>
            <p className="text-muted-foreground">We provide a transparent and rigorous evaluation system to help students identify their academic standing at a national level.</p>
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
              <h2 className="font-headline text-4xl md:text-6xl font-bold mb-6">Academic <span className="text-secondary italic">Roadmap</span></h2>
              <p className="text-white/70 text-lg">Detailed curriculum mapping for diverse subjects, designed to test conceptual clarity and logical application.</p>
            </div>
            <Button className="bg-secondary text-secondary-foreground font-bold h-12 rounded-full px-8" asChild>
              <Link href="/olympiads">Explore All Subjects</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjectCards.map((sub, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem] group hover:bg-white/10 transition-all cursor-pointer">
                <div className={`w-12 h-12 ${sub.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <sub.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">{sub.name}</h4>
                <p className="text-xs text-white/50 uppercase tracking-widest font-semibold">{sub.count}</p>
                <div className="mt-6 flex items-center text-secondary text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  View Syllabus <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage & Schools Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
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
                 <p className="text-secondary font-black text-5xl">25+</p>
                 <p className="text-white/60 text-xs font-bold uppercase tracking-widest mt-2">States covered</p>
              </div>
            </div>

            <div className="space-y-10">
              <div>
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-6">A Trusted Partner for <span className="text-secondary italic">Schools</span></h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Gurukul Olympiad Hub works in tandem with premier educational institutions to conduct smooth, nationwide examinations. We provide end-to-end logistics, verification, and certification support.
                </p>
                <div className="space-y-4">
                   {[
                     "Secure Offline & Online Examination Modes",
                     "Detailed Result Analysis for Institutions",
                     "School Topper Medals and Merit Certificates",
                     "Teacher Recognition & Appreciation Awards"
                   ].map((item, i) => (
                     <div key={i} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-secondary" />
                        <span className="text-sm font-medium text-primary/80">{item}</span>
                     </div>
                   ))}
                </div>
              </div>
              <Button size="lg" className="bg-primary text-white rounded-full h-14 px-10" asChild>
                <Link href="/registration">Register Your School</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Section */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-sm border border-border/50 flex flex-col md:flex-row items-center gap-12">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shrink-0">
               <GraduationCap className="h-10 w-10 text-secondary" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">Nurturing Merit with ₹25 Lakhs Pool</h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl">
                Our scholarship program is designed to support the brightest minds. Top national rankers receive direct educational grants to fuel their academic journey and dreams.
              </p>
            </div>
            <Button size="lg" className="bg-secondary text-secondary-foreground font-bold h-14 px-10 rounded-full" asChild>
              <Link href="/awards">View Merit List</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Resources & CTA */}
      <section className="py-24 bg-[#1C315E] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="flex justify-center mb-8">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-16 h-16 rounded-full border-4 border-[#1C315E] bg-muted overflow-hidden">
                    <Image 
                      src={`https://picsum.photos/seed/student${i}/200/200`} 
                      alt="Student" 
                      width={64} 
                      height={64} 
                      className="object-cover"
                      data-ai-hint="student face"
                    />
                  </div>
                ))}
                <div className="w-16 h-16 rounded-full border-4 border-[#1C315E] bg-secondary flex items-center justify-center font-bold text-primary text-xs">
                  50K+
                </div>
              </div>
            </div>
            <h2 className="font-headline text-4xl md:text-7xl font-bold leading-tight">Empower Your Academic <span className="text-secondary italic">Journey Today.</span></h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              Access sample papers, syllabus frameworks, and national guidelines. Join thousands of students in the 2025 National Talent Hunt.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold h-16 px-14 rounded-full text-xl" asChild>
                <Link href="/registration">Individual Registration</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-16 px-14 rounded-full text-xl" asChild>
                <Link href="/contact">Partner With Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
