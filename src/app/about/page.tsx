
import { Trophy, Users, Shield, Rocket, Target, Heart, Plane, Globe, GraduationCap } from "lucide-react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "@/components/ui/badge"

const timeline = [
  { year: "2023", title: "Gurukul Olympiad Founded", desc: "Established with a vision to create a national-level excellence platform for school students." },
  { year: "2024", title: "Expanded School Participation", desc: "Partnered with over 200+ schools across Northern India, introducing regional talent hunts." },
  { year: "2025", title: "Academic & Creative Growth", desc: "Launched Painting and Essay Writing Olympiads to recognize creative intelligence alongside academic merit." },
  { year: "2026", title: "National Expansion Initiative", desc: "Achieved the milestone of establishing test centers in every major city across India with 100,000+ active scholars." },
]

export default function AboutPage() {
  const globalImage = PlaceHolderImages.find(img => img.id === 'global-exposure');

  return (
    <div className="flex flex-col w-full">
      {/* Intro */}
      <section className="bg-[#1C315E] py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl font-bold mb-6">Our Journey Towards 2026</h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Building a legacy of academic excellence and merit-based recognition for the future leaders of India in the 2026 cycle.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl font-bold text-primary mb-4">Milestones & History</h2>
            <p className="text-muted-foreground">The growth story of Gurukul Olympiad into 2026</p>
          </div>

          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-muted -translate-x-1/2 hidden md:block" />

            <div className="space-y-24">
              {timeline.map((item, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="flex-1 text-center md:text-right">
                    <div className={`${i % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                       <span className="font-headline text-6xl font-black text-secondary/20 block mb-2">{item.year}</span>
                       <h3 className="text-2xl font-bold text-primary mb-3">{item.title}</h3>
                       <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-primary rounded-full border-4 border-white shadow-xl flex items-center justify-center text-secondary">
                      <Trophy className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Exposure Section - NEW */}
      <section className="py-32 bg-primary text-white overflow-hidden relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8 relative z-10">
              <Badge className="bg-secondary text-primary font-black uppercase tracking-widest px-4 py-1">2026 Elite Opportunity</Badge>
              <h2 className="font-headline text-4xl lg:text-6xl font-bold tracking-tight">Global Academic <span className="text-secondary italic">Exposure.</span></h2>
              <p className="text-xl text-white/60 leading-relaxed font-light">
                Starting 2026, Gurukul Olympiad launches the "Global Scholar Program." National Rank #1 holders from senior categories will be sponsored for academic visits to world-renowned universities in the UK, Singapore, and USA.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: Plane, t: "International Tours", d: "Visiting Ivy League campuses." },
                  { icon: Globe, t: "Cross-Cultural Labs", d: "Interaction with global research teams." },
                  { icon: GraduationCap, t: "Foreign Mentorship", d: "Seminars by international professors." },
                  { icon: Shield, t: "Fully Sponsored", d: "Powered by the Rahul & Aurora Foundation." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                    <item.icon className="h-6 w-6 text-secondary shrink-0" />
                    <div>
                      <h4 className="font-bold text-white text-sm">{item.t}</h4>
                      <p className="text-white/40 text-xs mt-1">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full relative">
              <div className="aspect-[4/3] relative rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white/5 group">
                {globalImage && (
                  <Image
                    src={globalImage.imageUrl}
                    alt={globalImage.description}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    data-ai-hint={globalImage.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60" />
                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-2xl font-headline font-bold italic">"Connecting Indian Talent to the World."</p>
                </div>
              </div>
              {/* Decorative Floating Card */}
              <div className="absolute -top-6 -left-6 bg-secondary p-6 rounded-2xl shadow-2xl hidden md:block animate-bounce">
                <Globe className="h-8 w-8 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
             <h2 className="font-headline text-4xl font-bold text-primary mb-4">Why Schools Trust Us in 2026</h2>
             <p className="text-muted-foreground">Our commitment to transparency and excellence for the new academic year</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Credibility", desc: "Rigorous and transparent evaluation systems trusted by educators since 2023." },
              { icon: Target, title: "Precision", desc: "Scientific assessment methods that pinpoint a student's true potential and areas for growth." },
              { icon: Heart, title: "Student-First", desc: "Our 2026 programs are designed to inspire confidence and a love for learning in every child." },
            ].map((value, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-border text-center group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center text-primary mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <value.icon className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-4">{value.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
