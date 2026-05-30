
import { GraduationCap, Microscope, Users2, Star, Zap, ArrowRight, ShieldCheck, BrainCircuit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const mentors = [
  { name: "Dr. Vikram Seth", role: "Theoretical Physicist, IISc", expertise: "Quantum Mechanics & Logic", avatar: "https://picsum.photos/seed/m1/200/200" },
  { name: "Prof. Ananya Iyer", role: "Senior Mathematician", expertise: "Abstract Algebra & Number Theory", avatar: "https://picsum.photos/seed/m2/200/200" },
  { name: "Dr. Kabir Das", role: "AI Research Lead", expertise: "Computational Thinking", avatar: "https://picsum.photos/seed/m3/200/200" },
]

export default function MentorshipPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <GraduationCap className="absolute -bottom-10 -right-10 h-[30rem] w-[30rem]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-8 backdrop-blur-sm">
            <Star className="h-4 w-4 text-secondary fill-secondary" />
            <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Elite Scholarship Pillar</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-8 tracking-tighter">Professor-Scholar <br /><span className="text-secondary italic underline decoration-secondary/10">Mentorship.</span></h1>
          <p className="text-xl text-white/50 max-w-3xl mx-auto font-light leading-relaxed">
            Bridging the gap between National Toppers and India's elite academic researchers. A sanctuary for the top 1% to expand their intellectual horizons.
          </p>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <h2 className="font-headline text-4xl font-bold text-primary">Nurturing the <br />Future of Research.</h2>
              <div className="space-y-6">
                {[
                  { icon: Microscope, title: "Lab Access", desc: "Selected Drona Gold scholars get access to university-level research labs." },
                  { icon: Users2, title: "1-on-1 Sessions", desc: "Monthly deep-dive sessions with National Academy members." },
                  { icon: Zap, title: "Project Incubation", desc: "Turning high-order concepts into real-world scientific papers." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 p-8 bg-white rounded-[2.5rem] border border-border hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <item.icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-xl mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <Card className="border-none shadow-2xl rounded-[3rem] bg-primary p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <ShieldCheck className="h-32 w-32" />
                </div>
                <h3 className="text-2xl font-bold mb-8">Current National Mentors</h3>
                <div className="space-y-8">
                  {mentors.map((mentor, i) => (
                    <div key={i} className="flex items-center gap-6 group">
                      <div className="relative h-16 w-16 rounded-2xl overflow-hidden border-2 border-secondary shadow-lg transition-transform group-hover:scale-110">
                        <Image src={mentor.avatar} alt={mentor.name} fill className="object-cover" />
                      </div>
                      <div>
                        <h5 className="font-bold text-lg">{mentor.name}</h5>
                        <p className="text-xs text-secondary font-black uppercase tracking-widest">{mentor.role}</p>
                        <p className="text-[10px] text-white/40 mt-1 italic">{mentor.expertise}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-10 bg-secondary text-secondary-foreground font-black h-14 rounded-2xl shadow-xl hover:-translate-y-1 transition-all">
                  Apply for Mentorship (Top 1% Only) <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Intellectual DNA */}
      <section className="py-24 bg-white border-y">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <BrainCircuit className="h-16 w-16 text-secondary mx-auto mb-4" />
            <h2 className="font-headline text-5xl font-bold text-primary tracking-tighter">Where Dreams Become <span className="text-secondary italic">Hypotheses.</span></h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-light italic">
              "The goal of Gurukul isn't to make students memorize formulas, but to empower them to challenge the boundaries of what is known. Our mentorship bridge is the final step in creating a National Asset."
            </p>
            <div className="flex justify-center gap-4">
              <div className="h-1 flex-1 bg-primary/10 rounded-full" />
              <div className="h-1 w-1/4 bg-secondary rounded-full" />
              <div className="h-1 flex-1 bg-primary/10 rounded-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
