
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
  GraduationCap 
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'exam-hall');
  const awardImage = PlaceHolderImages.find(img => img.id === 'prize-distribution');

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-[#1C315E] text-white overflow-hidden">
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
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm">
              <Star className="h-4 w-4 text-secondary fill-secondary" />
              <span className="text-sm font-bold text-secondary uppercase tracking-[0.2em]">Serving Since 2023</span>
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Empowering the Next <span className="text-secondary italic">Generation</span> of Scholars
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 font-light leading-relaxed">
              Gurukul Olympiad conducts national-level competitions for students in classes 1 to 12. Compete. Learn. Achieve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold h-14 px-10 text-lg shadow-lg shadow-secondary/20" asChild>
                <Link href="/registration">Register Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 h-14 px-10 text-lg" asChild>
                <Link href="/olympiads">Explore Categories</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Heritage Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-6">A Trusted Legacy of Educational Excellence</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Since our inception in 2023, Gurukul Olympiad has been at the forefront of identifying and nurturing young talent across the nation. We provide students with a platform to test their skills in academic and creative fields.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: "Transparent Evaluation", desc: "Fair and accurate grading systems for all participants." },
                  { title: "Merit-Based Rewards", desc: "Recognizing talent through prestigious medals and trophies." },
                  { title: "Student Development", desc: "Focus on conceptual clarity and critical thinking." },
                  { title: "National Recognition", desc: "Compete with the best minds across India." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-muted transition-colors">
                    <CheckCircle className="h-6 w-6 text-secondary shrink-0" />
                    <div>
                      <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square relative rounded-2xl overflow-hidden shadow-2xl z-10 border-8 border-white">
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
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-secondary/10 rounded-2xl -z-0" />
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-primary/10 rounded-2xl -z-0" />
              <div className="absolute top-1/2 -right-4 translate-y-[-50%] bg-primary text-primary-foreground p-6 rounded-xl shadow-xl z-20 hidden md:block">
                <p className="font-headline text-4xl font-bold text-secondary">2023</p>
                <p className="text-xs uppercase tracking-widest font-semibold opacity-70">Established</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Counters Component */}
      <ImpactCounters />

      {/* Competition Categories */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-headline text-4xl font-bold text-primary mb-4">Competition Categories</h2>
            <p className="text-muted-foreground">Diverse domains to showcase your intellect and creativity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-border group hover:shadow-xl transition-all duration-500">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="font-headline text-3xl font-bold text-primary mb-6">Academic Excellence</h3>
              <p className="text-muted-foreground mb-8">Rigorous Olympiads designed to test conceptual understanding and application of knowledge.</p>
              <ul className="grid grid-cols-2 gap-4">
                {['Mathematics', 'Science', 'English', 'General Knowledge', 'Computers', 'Reasoning'].map((cat) => (
                  <li key={cat} className="flex items-center gap-2 text-primary/80 font-medium">
                    <CheckCircle className="h-4 w-4 text-secondary" /> {cat}
                  </li>
                ))}
              </ul>
              <Button variant="link" className="mt-8 p-0 text-primary font-bold group-hover:gap-2 transition-all" asChild>
                <Link href="/olympiads">View All Academic <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm border border-border group hover:shadow-xl transition-all duration-500">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
                <Trophy className="h-8 w-8" />
              </div>
              <h3 className="font-headline text-3xl font-bold text-primary mb-6">Creative & Arts</h3>
              <p className="text-muted-foreground mb-8">Nurturing creative talent through national-level painting and writing competitions.</p>
              <ul className="grid grid-cols-2 gap-4">
                {['Painting', 'Drawing', 'Essay Writing', 'Quiz', 'Creative Writing', 'Social Science'].map((cat) => (
                  <li key={cat} className="flex items-center gap-2 text-primary/80 font-medium">
                    <CheckCircle className="h-4 w-4 text-secondary" /> {cat}
                  </li>
                ))}
              </ul>
              <Button variant="link" className="mt-8 p-0 text-primary font-bold group-hover:gap-2 transition-all" asChild>
                <Link href="/creative">View Creative Portal <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Dehradun Society Initiative */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-2">
                <MapPin className="h-4 w-4 text-accent" />
                <span className="text-xs font-bold text-accent uppercase tracking-widest">Dehradun Society Outreach</span>
              </div>
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Bringing Excellence to <span className="text-secondary italic">Your Neighborhood</span></h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Drona IQ Gurukul Olympiad is proud to announce its special initiative for residential societies across Dehradun. We are conducting on-ground excellence examinations directly within your community to identify and nurture local talent.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: Building2, title: "Society Exams", desc: "On-site examinations conducted in Dehradun's premier societies." },
                  { icon: ShieldCheck, title: "Secure Testing", desc: "Safe and familiar environment for students to perform their best." },
                  { icon: Users, title: "Local Recognition", desc: "Honoring the bright minds within your residential community." },
                  { icon: GraduationCap, title: "Academic Guidance", desc: "Direct access to expert mentoring for participating students." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="p-2 bg-muted rounded-lg text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-sm">{item.title}</h4>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button className="bg-primary text-white rounded-full h-12 px-8 shadow-lg shadow-primary/20" asChild>
                <Link href="/contact">Request Exam in Your Society <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="aspect-[4/3] relative rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-muted/50">
                 <Image 
                   src="https://picsum.photos/seed/dehradun1/800/600" 
                   alt="Dehradun Society Event" 
                   fill 
                   className="object-cover"
                   data-ai-hint="residential building society Dehradun"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                 <div className="absolute bottom-8 left-8 text-white">
                    <p className="text-2xl font-bold">Drona IQ Initiative</p>
                    <p className="text-sm opacity-80 uppercase tracking-widest">Empowering Dehradun Societies</p>
                 </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-secondary p-4 rounded-2xl shadow-xl animate-bounce">
                <Trophy className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center text-white">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
               <Trophy className="absolute -top-20 -left-20 h-96 w-96 rotate-12" />
               <Trophy className="absolute -bottom-20 -right-20 h-96 w-96 -rotate-12" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-headline text-4xl md:text-6xl font-bold mb-8 italic">Ready to make your mark?</h2>
              <p className="text-xl text-white/70 mb-12 font-light">
                Join thousands of students and hundreds of schools in India's most trusted Olympiad platform. Register today and start your journey towards excellence.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold h-14 px-12 rounded-full text-lg shadow-xl" asChild>
                  <Link href="/registration">School Registration</Link>
                </Button>
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold h-14 px-12 rounded-full text-lg shadow-xl" asChild>
                  <Link href="/registration">Student Registration</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
