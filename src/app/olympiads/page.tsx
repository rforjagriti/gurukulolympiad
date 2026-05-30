
import { BookOpen, Calculator, Globe, Atom, Binary, Brain, ScrollText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const olympiads = [
  { name: "Mathematics Olympiad", icon: Calculator, desc: "Challenging students to apply logical reasoning to solve complex numerical problems." },
  { name: "Science Olympiad", icon: Atom, desc: "Focusing on conceptual understanding of Physics, Chemistry, and Biology fundamentals." },
  { name: "English Olympiad", icon: ScrollText, desc: "Enhancing linguistic competence, grammar, and reading comprehension skills." },
  { name: "GK Olympiad", icon: Globe, desc: "Broadening horizons through current affairs, history, and static general knowledge." },
  { name: "Computer Olympiad", icon: Binary, desc: "Testing computational thinking, coding logic, and latest technological trends." },
  { name: "Reasoning Olympiad", icon: Brain, desc: "Improving mental ability through verbal and non-verbal logical reasoning." },
]

export default function OlympiadsPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-primary py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl font-bold mb-6">Academic Olympiads</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Our academic competitions are designed by subject-matter experts to challenge and inspire students from classes 1 to 12.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {olympiads.map((item, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">{item.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{item.desc}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">Classes 1-12</span>
                <Button variant="outline" size="sm" asChild>
                   <Link href="/registration">Register Now</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-white py-20">
        <div className="container mx-auto px-4 text-center">
           <h2 className="font-headline text-3xl font-bold mb-8">Exam Pattern & Syllabus</h2>
           <div className="max-w-4xl mx-auto bg-muted/30 p-8 rounded-2xl border border-dashed border-primary/20">
              <p className="text-muted-foreground leading-relaxed">
                All our academic Olympiads follow a standardized multiple-choice question (MCQ) format. Each paper consists of 35-50 questions (depending on the class) to be completed within 60 minutes. The syllabus primarily follows the CBSE/ICSE and State Board curricula corresponding to the student's grade level.
              </p>
              <Button className="mt-8 bg-secondary text-secondary-foreground font-bold h-12 px-8">Download Syllabus PDF</Button>
           </div>
        </div>
      </section>
    </div>
  )
}
