
import { BookOpen, Calculator, Globe, Atom, Binary, Brain, ScrollText, Palette, ArrowRight, Sparkles, Trophy, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

const academicOlympiads = [
  { name: "Mathematics Olympiad", icon: Calculator, desc: "Challenging students to apply logical reasoning to solve complex numerical problems for the 2026 cycle.", color: "text-blue-600" },
  { name: "Science Olympiad", icon: Atom, desc: "Focusing on conceptual understanding of Physics, Chemistry, and Biology fundamentals in 2026.", color: "text-emerald-600" },
  { name: "English Olympiad", icon: ScrollText, desc: "Enhancing linguistic competence, grammar, and reading comprehension skills for national honors.", color: "text-orange-600" },
  { name: "GK Olympiad", icon: Globe, desc: "Broadening horizons through current affairs, history, and static general knowledge for 2026.", color: "text-purple-600" },
  { name: "Computer Olympiad", icon: Binary, desc: "Testing computational thinking, coding logic, and latest technological trends under Ajinkya Standard.", color: "text-cyan-600" },
  { name: "Reasoning Olympiad", icon: Brain, desc: "Improving mental ability through verbal and non-verbal logical reasoning for elite benchmarking.", color: "text-pink-600" },
]

export default function OlympiadsPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Trophy className="absolute -bottom-10 -right-10 h-[30rem] w-[30rem] rotate-12" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm">
             <Sparkles className="h-4 w-4 text-secondary" />
             <span className="text-[10px] font-black uppercase tracking-widest text-secondary">National Standard 2026-27</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6 tracking-tighter">Academic <span className="text-secondary italic underline decoration-secondary/10">Olympiads.</span></h1>
          <p className="text-xl text-white/50 max-w-3xl mx-auto font-light leading-relaxed">
            Our national competitions are designed by subject-matter experts to challenge and inspire the top 1% of young minds in India.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <div className="container mx-auto px-4 py-24 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {academicOlympiads.map((item, i) => (
            <div key={i} className="bg-white rounded-[2.5rem] p-10 border border-border shadow-sm hover:shadow-2xl transition-all group hover:-translate-y-2">
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500">
                <item.icon className={`h-8 w-8 ${item.color} group-hover:text-white transition-colors duration-500`} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">{item.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">{item.desc}</p>
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-dashed">
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Grades 1-12</span>
                <Button variant="outline" size="sm" className="rounded-full px-6 font-bold hover:bg-primary hover:text-white" asChild>
                   <Link href="/registration">Enroll for 2026</Link>
                </Button>
              </div>
            </div>
          ))}

          {/* CREATIVE OLYMPIAD PROMINENT LINK */}
          <div className="bg-primary text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all cursor-pointer ring-4 ring-secondary/20">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
               <Palette className="h-32 w-32 text-secondary" />
            </div>
            <div className="relative z-10 h-full flex flex-col">
              <Badge className="bg-secondary text-primary font-black mb-6 w-fit">2026 CREATIVE PILLAR</Badge>
              <h3 className="text-3xl font-headline font-bold mb-4">Creative Intelligence <br /><span className="text-secondary italic">Olympiads.</span></h3>
              <p className="text-white/60 text-sm leading-relaxed mb-10 font-light">
                Painting, Essay Writing, and Creative Arts. Benchmarking the imaginative potential of the 2026-27 national cohort.
              </p>
              <div className="mt-auto">
                <Button className="w-full bg-secondary text-primary font-black h-14 rounded-2xl shadow-xl" asChild>
                  <Link href="/creative">Explore Creative Portal <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SYLLABUS SECTION */}
      <section className="bg-white py-32 border-y">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-20">
             <div className="flex-1 space-y-8">
                <h2 className="font-headline text-4xl lg:text-5xl font-bold text-primary tracking-tight">The 2026 Exam <span className="text-secondary italic">Pattern.</span></h2>
                <p className="text-lg text-muted-foreground leading-relaxed font-light italic">
                  "Every 2026 question is calibrated against the Ajinkya Standard of Scholastic Mastery. We focus on 'Logical Synthesis' rather than mere memorization."
                </p>
                <ul className="space-y-6">
                   {[
                     { t: "Standard MCQ Format", d: "35-50 questions depending on grade level." },
                     { t: "60-Minute Duration", d: "Testing cognitive speed and accuracy DNA." },
                     { t: "National Level Jury", d: "Manual vetting of top-tier answer scripts." }
                   ].map((point, i) => (
                     <li key={i} className="flex gap-4">
                        <div className="h-6 w-6 rounded-full bg-primary/5 flex items-center justify-center text-secondary shrink-0">
                           <ShieldCheck className="h-4 w-4" />
                        </div>
                        <div>
                           <h4 className="font-bold text-primary text-sm">{point.t}</h4>
                           <p className="text-xs text-muted-foreground">{point.d}</p>
                        </div>
                     </li>
                   ))}
                </ul>
                <Button className="bg-primary text-white h-14 px-10 rounded-full font-black shadow-xl" asChild>
                   <Link href="/syllabus">Download 2026 Manuals</Link>
                </Button>
             </div>
             <div className="flex-1 w-full relative">
                <div className="aspect-[4/3] bg-primary/5 rounded-[3rem] border border-primary/10 flex items-center justify-center p-12 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                   <div className="text-center space-y-4">
                      <BookOpen className="h-24 w-24 text-primary mx-auto animate-pulse" />
                      <div className="text-xs font-black text-primary/40 uppercase tracking-[0.3em]">Official Ajinkya Blueprints</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CREATIVE SPOTLIGHT SECTION */}
      <section className="py-32 bg-[#F7F8FA]">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6 mb-20">
            <Badge className="bg-secondary/10 text-secondary border-secondary/20 font-black">THE BEYOND ACADEMIC VISION</Badge>
            <h2 className="text-4xl md:text-6xl font-headline font-bold text-primary tracking-tighter">Unlocking Creative <span className="text-secondary italic">DNA.</span></h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              We recognize that intelligence manifests in many forms. Our 2026 creative domains benchmark non-academic excellence on a national ledger.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { t: "Painting & Drawing", d: "National themes released for 2026 cycle.", icon: Palette },
              { t: "Essay & Literacy", d: "Critical thinking and structured prose excellence.", icon: ScrollText },
              { t: "Digital Arts", d: "Exploring the intersection of logic and imagination.", icon: Binary }
            ].map((item, i) => (
              <div key={i} className="bg-white p-12 rounded-[3rem] border border-border shadow-sm hover:shadow-xl transition-all">
                <item.icon className="h-12 w-12 text-secondary mx-auto mb-8" />
                <h4 className="text-2xl font-bold text-primary mb-4">{item.t}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">{item.d}</p>
                <Button variant="ghost" className="text-primary font-black uppercase tracking-widest text-[10px] hover:bg-primary hover:text-white rounded-xl h-10 px-8" asChild>
                  <Link href="/creative">Explore Domain</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
