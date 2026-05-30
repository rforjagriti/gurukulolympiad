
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
  Calendar, 
  MapPin, 
  Building2, 
  ShieldCheck, 
  GraduationCap,
  BrainCircuit,
  Sparkles,
  Zap,
  Lightbulb
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const successSteps = [
  { 
    title: "Registration", 
    desc: "Join through your school or register individually via our secure portal.",
    icon: Users,
    color: "bg-blue-500"
  },
  { 
    title: "Preparation", 
    desc: "Access detailed syllabus manuals and practice sets tailored for your grade.",
    icon: BookOpen,
    iconColor: "text-blue-500",
    color: "bg-orange-500"
  },
  { 
    title: "Excellence Exam", 
    desc: "Compete at National, State, or Society levels in a structured environment.",
    icon: Zap,
    color: "bg-yellow-500"
  },
  { 
    title: "AI Analysis", 
    desc: "Receive deep AI-powered insights into your academic strengths and weaknesses.",
    icon: BrainCircuit,
    color: "bg-purple-500"
  },
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const awardImage = PlaceHolderImages.find(img => img.id === 'prize-distribution');

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-[#1C315E] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C315E] via-[#1C315E]/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm animate-in fade-in slide-in-from-left duration-700">
              <Star className="h-4 w-4 text-secondary fill-secondary" />
              <span className="text-xs font-bold text-secondary uppercase tracking-[0.3em]">National Excellence Hub Since 2023</span>
            </div>
            <h1 className="font-headline text-5xl md:text-8xl font-extrabold mb-8 leading-tight animate-in fade-in slide-in-from-bottom duration-700">
              Nurturing <span className="text-secondary italic">Brilliance</span> Beyond Boundaries
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-12 font-light leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom duration-1000">
              India's premier Olympiad platform for Classes 1 to 12. Identifying talent, providing scholarships, and shaping future leaders.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom duration-1000">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold h-16 px-12 rounded-full text-lg shadow-2xl shadow-secondary/30" asChild>
                <Link href="/registration">Register for 2025 <ArrowRight className="ml-2 h-6 w-6" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 h-16 px-12 rounded-full text-lg backdrop-blur-sm" asChild>
                <Link href="/olympiads">Explore Syllabi</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Heritage Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div>
                <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-6">A Legacy of <span className="text-secondary italic">Excellence</span></h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Established in 2023, Gurukul Olympiad has transformed from a regional excellence platform to a national-level academic beacon. We believe every child has a unique spark that needs the right stage to shine.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { title: "Standard Evaluation", desc: "Scientific assessment mapping for transparent grading." },
                  { title: "National Rankings", desc: "Compare your performance with the best minds in India." },
                  { title: "High-Value Medals", desc: "Authentic merit recognition through trophies and certificates." },
                  { title: "School Support", desc: "End-to-end institutional support for over 500+ schools." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square relative rounded-[3rem] overflow-hidden shadow-2xl border-[16px] border-muted/30">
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
              <div className="absolute -top-10 -right-10 bg-secondary text-secondary-foreground p-10 rounded-full shadow-2xl hidden md:flex flex-col items-center justify-center border-4 border-white">
                <p className="font-headline text-4xl font-black">2Y+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest">Heritage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Counters */}
      <ImpactCounters />

      {/* Success Steps Section */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-6">Your Journey to <span className="text-secondary italic">Victory</span></h2>
            <p className="text-muted-foreground">A structured roadmap designed to help students achieve national recognition.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 hidden lg:block" />
            
            {successSteps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-[2rem] bg-white shadow-xl flex items-center justify-center mb-8 border border-border group-hover:border-secondary transition-all">
                  <step.icon className="h-8 w-8 text-primary group-hover:text-secondary" />
                </div>
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-border w-full group-hover:-translate-y-2 transition-transform">
                  <span className="text-[10px] font-black text-secondary uppercase tracking-widest mb-4 block">Step 0{i+1}</span>
                  <h3 className="text-xl font-bold text-primary mb-4">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Feature Spotlight */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[4rem] p-12 md:p-24 text-white flex flex-col lg:flex-row items-center gap-16 relative">
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
              <BrainCircuit className="h-[40rem] w-[40rem]" />
            </div>
            
            <div className="lg:w-1/2 space-y-10 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-bold text-xs">
                <Sparkles className="h-4 w-4" /> NEW AI FEATURE
              </div>
              <h2 className="font-headline text-4xl md:text-6xl font-bold leading-tight">AI Performance <span className="text-secondary">Insight Tool</span></h2>
              <p className="text-lg text-white/70 leading-relaxed">
                Go beyond scores. Our AI-powered feedback engine analyzes your exam results to pinpoint exact topic-wise weaknesses and provides a personalized study roadmap for future competitive excellence.
              </p>
              <div className="space-y-4">
                {[
                  "Topic-wise Performance Analytics",
                  "Personalized Study Roadmap Generation",
                  "Competitive Strength Identification",
                  "Progress Tracking Over Multiple Years"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="bg-white text-primary font-bold hover:bg-white/90" asChild>
                <Link href="/results">Try Feedback Demo</Link>
              </Button>
            </div>
            
            <div className="lg:w-1/2 relative z-10 w-full">
              <div className="bg-white/10 backdrop-blur-xl rounded-[3rem] p-8 border border-white/20 shadow-2xl">
                 <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-primary">
                      <BrainCircuit className="h-6 w-6" />
                    </div>
                    <div>
                       <p className="text-xs font-bold uppercase tracking-widest text-secondary">Analysis Preview</p>
                       <p className="font-bold">Mathematics Olympiad Report</p>
                    </div>
                 </div>
                 <div className="space-y-6">
                    <div className="space-y-2">
                       <div className="flex justify-between text-xs">
                          <span>Algebraic Reasoning</span>
                          <span className="text-secondary font-bold">92%</span>
                       </div>
                       <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-secondary w-[92%]" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <div className="flex justify-between text-xs">
                          <span>Conceptual Geometry</span>
                          <span className="text-secondary font-bold">45%</span>
                       </div>
                       <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-orange-500 w-[45%]" />
                       </div>
                    </div>
                    <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 italic text-sm text-white/60">
                       "AI Insight: Focus on Grade 6 Fundamental Geometry theorems. Your Arithmetic speed is top 1% nationwide."
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Section */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto">
              <GraduationCap className="h-10 w-10 text-primary" />
            </div>
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary">₹25 Lakhs Scholarship <span className="text-secondary italic">Pool</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We reward the brightest minds. Top rankers in our academic and creative competitions receive direct educational grants to fuel their dreams.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-border">
                <Trophy className="h-8 w-8 text-secondary mx-auto mb-4" />
                <h4 className="font-bold text-primary mb-2">Gold Grant</h4>
                <p className="text-2xl font-black text-secondary">₹50,000</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2">National Rank 1</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-border">
                <Trophy className="h-8 w-8 text-slate-400 mx-auto mb-4" />
                <h4 className="font-bold text-primary mb-2">Silver Grant</h4>
                <p className="text-2xl font-black text-slate-400">₹25,000</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2">National Rank 2-5</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-border">
                <Trophy className="h-8 w-8 text-amber-700 mx-auto mb-4" />
                <h4 className="font-bold text-primary mb-2">Merit Grant</h4>
                <p className="text-2xl font-black text-amber-700">₹10,000</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2">National Rank 6-10</p>
              </div>
            </div>
            <Button size="lg" className="bg-primary text-white px-10 h-14 rounded-full font-bold" asChild>
              <Link href="/awards">View All Awards <Lightbulb className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Dehradun Society Outreach */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 space-y-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                <MapPin className="h-4 w-4 text-accent" />
                <span className="text-xs font-bold text-accent uppercase tracking-widest">Drona IQ Initiative</span>
              </div>
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary leading-tight">Bringing Excellence to <span className="text-secondary italic">Your Society</span></h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Special on-ground excellence examinations directly within premier residential societies across Dehradun. Identifying talent where it lives.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center shrink-0">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm">Society Centers</h4>
                    <p className="text-xs text-muted-foreground">Exams conducted in the comfort of your community halls.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm">Direct Mentoring</h4>
                    <p className="text-xs text-muted-foreground">Face-to-face interaction with academic advisors.</p>
                  </div>
                </div>
              </div>
              
              <Button size="lg" className="bg-primary text-white rounded-full px-10 h-14" asChild>
                <Link href="/contact">Host an Exam in Your Society</Link>
              </Button>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="aspect-[4/3] relative rounded-[3rem] overflow-hidden shadow-2xl border-[16px] border-white">
                 <Image 
                   src="https://picsum.photos/seed/dehradun2/1200/900" 
                   alt="Dehradun Society Event" 
                   fill 
                   className="object-cover"
                   data-ai-hint="luxury residential apartment building"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                 <div className="absolute bottom-10 left-10 text-white">
                    <p className="text-3xl font-bold">Empowering Dehradun</p>
                    <p className="text-sm opacity-80 uppercase tracking-[0.2em] font-semibold mt-2">Drona IQ Community Outreach</p>
                 </div>
              </div>
              <div className="absolute -top-10 -right-10 bg-secondary p-12 rounded-[2rem] shadow-2xl animate-bounce duration-[3000ms] hidden lg:block">
                <Trophy className="h-12 w-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[#1C315E]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h2 className="font-headline text-4xl md:text-7xl font-bold text-white leading-tight">Ready to join the <span className="text-secondary italic">Gurukul Legacy?</span></h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              Don't miss the 2025 cycle. Register today to test your limits and win prestigious national honors.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold h-16 px-14 rounded-full text-xl shadow-2xl" asChild>
                <Link href="/registration">Register Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-16 px-14 rounded-full text-xl" asChild>
                <Link href="/contact">Partner with Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
