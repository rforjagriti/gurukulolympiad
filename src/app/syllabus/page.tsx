
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { 
  BookOpen, 
  Download, 
  Calculator, 
  Atom, 
  ScrollText, 
  Globe, 
  Binary, 
  Brain, 
  Users,
  CheckCircle2,
  ChevronRight,
  Target,
  Trophy,
  Zap,
  Lightbulb,
  BarChart3,
  BookMarked
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"

const subjects = [
  { id: "math", name: "Mathematics", icon: Calculator, color: "text-blue-600", bg: "bg-blue-50" },
  { id: "science", name: "Science", icon: Atom, color: "text-green-600", bg: "bg-green-50" },
  { id: "english", name: "English", icon: ScrollText, color: "text-orange-600", bg: "bg-orange-50" },
  { id: "gk", name: "General Knowledge", icon: Globe, color: "text-purple-600", bg: "bg-purple-50" },
  { id: "social", name: "Social Science", icon: Users, color: "text-red-600", bg: "bg-red-50" },
  { id: "computer", name: "Computer Science", icon: Binary, color: "text-cyan-600", bg: "bg-cyan-50" },
  { id: "reasoning", name: "Reasoning & Mental Ability", icon: Brain, color: "text-pink-600", bg: "bg-pink-50" },
]

const classes = Array.from({ length: 12 }, (_, i) => ({ id: (i + 1).toString(), name: `Class ${i + 1}` }))

// Detailed Syllabus Data Store
const SYLLABUS_DATABASE: Record<string, Record<string, any>> = {
  math: {
    "1": { modules: [{ title: "Numbers & Counting", subtopics: ["Comparison of Numbers", "Number Names 1-100", "Before/After/Between", "Basic Addition (Single Digit)", "Shapes & Space"] }] },
    "6": { 
      modules: [
        { title: "Number System", subtopics: ["Knowing our Numbers", "Whole Numbers", "Factors & Multiples", "HCF & LCM (Prime Factorization Method)", "Integers Introduction"] },
        { title: "Algebra & Arithmetic", subtopics: ["Introduction to Variables", "Ratio and Proportion", "Unitary Method", "Simplification (BODMAS)"] },
        { title: "Geometry & Mensuration", subtopics: ["Basic Geometrical Ideas", "Understanding Elementary Shapes", "Perimeter and Area of Square/Rectangle", "Symmetry Visualization"] },
        { title: "Data Handling", subtopics: ["Pictographs", "Bar Graphs Interpretation", "Mean and Median Basics"] }
      ],
      hots: ["Mathematical Puzzle Logic", "Pattern Recognition in Series", "Crypto-Arithmetic"],
      scholarshipFocus: ["Mental Calculation Speed", "Approximation Techniques", "Competitive Time Management"]
    },
    "10": {
      modules: [
        { title: "Real Numbers & Algebra", subtopics: ["Euclid’s Division Lemma", "Polynomials (Relationship between Zeroes)", "Pair of Linear Equations (Substitution/Elimination)", "Quadratic Equations", "Arithmetic Progressions (Nth term & Sum)"] },
        { title: "Geometry & Trigonometry", subtopics: ["Triangles (Similarity & Theorems)", "Introduction to Trigonometry", "Trigonometric Identities", "Heights and Distances", "Circles (Tangents & Properties)"] },
        { title: "Coordinate Geometry", subtopics: ["Distance Formula", "Section Formula", "Area of Triangle"] },
        { title: "Statistics & Probability", subtopics: ["Mean, Median, Mode of Grouped Data", "Cumulative Frequency Graph", "Theoretical Probability Calculations"] }
      ],
      hots: ["Applied Mensuration", "Logic-Based Coordinate Problems", "Probability in Complex Events"],
      scholarshipFocus: ["NTSE Level Quantitative Aptitude", "Rapid Trigonometric Ratio Solving", "Previous Year Board Integration"]
    }
  },
  science: {
    "6": {
      modules: [
        { title: "Food & Nutrition", subtopics: ["Food: Where does it come from?", "Components of Food", "Balanced Diet", "Vitamins & Minerals Deficiency"] },
        { title: "Materials", subtopics: ["Fiber to Fabric", "Sorting Materials into Groups", "Separation of Substances", "Changes around Us"] },
        { title: "The Living World", subtopics: ["Getting to know Plants", "Body Movements", "The Living Organisms and their Surroundings"] },
        { title: "Physical Phenomena", subtopics: ["Motion and Measurement", "Light, Shadows & Reflections", "Electricity & Circuits", "Fun with Magnets"] }
      ],
      hots: ["Scientific Reasoning (Assertion-Reason)", "Experimental Design Scenarios", "Practical Lab Logic"],
      scholarshipFocus: ["NCERT Exemplar Integration", "Competitive Science Olympiad (NSO) Standards"]
    }
  }
}

const getDetailedSyllabus = (classId: string, subjectId: string) => {
  const data = SYLLABUS_DATABASE[subjectId]?.[classId];
  
  if (data) return {
    overview: `Detailed National Excellence Framework for Class ${classId} ${subjects.find(s=>s.id===subjectId)?.name}. Designed for Gurukul Olympiad Standard.`,
    difficulty: parseInt(classId) <= 5 ? "Moderate" : parseInt(classId) <= 10 ? "Advanced" : "Expert",
    learningObjectives: ["Conceptual Mastery", "Higher Order Problem Solving", "Analytical Thinking Development"],
    ...data
  };

  // Default fallback for combinations not fully explicitly mapped
  return {
    overview: `This framework for Class ${classId} students bridges textbook knowledge with high-level conceptual application.`,
    difficulty: parseInt(classId) <= 4 ? "Basic" : parseInt(classId) <= 7 ? "Moderate" : parseInt(classId) <= 10 ? "Advanced" : "Expert",
    learningObjectives: ["Core Principle Mastery", "Logical Reasoning", "Competitive Readiness"],
    modules: [
      { title: "Core Fundamentals", subtopics: ["Subject Introduction", "Primary Concepts", "Level 1 Problem Solving", "Application of Principles"] },
      { title: "Advanced Modules", subtopics: ["Complex Analysis", "Thematic Problem Solving", "Analytical Reasoning", "Scenario Based Questions"] }
    ],
    scholarshipFocus: ["Time Management", "Precision Accuracy", "Rank-Building Concepts"],
    hots: ["Complex Reasoning", "Analytical Synthesis", "Error-Spotting Logic"],
  };
};

const getWeightageRule = (classId: string) => {
  const c = parseInt(classId)
  if (c <= 2) return { current: 100, prev: 0, extra: 0, extraLabel: "" }
  if (c <= 5) return { current: 80, prev: 20, extra: 0, extraLabel: "" }
  if (c <= 8) return { current: 70, prev: 30, extra: 0, extraLabel: "" }
  if (c <= 10) return { current: 70, prev: 20, extra: 10, extraLabel: "Aptitude & Logic" }
  return { current: 60, prev: 20, extra: 20, extraLabel: "Competitive Aptitude" }
}

export default function SyllabusPage() {
  const { toast } = useToast()
  const [selectedClass, setSelectedClass] = React.useState("6")
  const [selectedSubject, setSelectedSubject] = React.useState("math")

  const rule = getWeightageRule(selectedClass)
  const currentSubject = subjects.find(s => s.id === selectedSubject)
  const syllabus = getDetailedSyllabus(selectedClass, selectedSubject)

  const handleDownloadPDF = () => {
    toast({
      title: "Generating PDF Document",
      description: `Formatting Class ${selectedClass} ${currentSubject?.name} Syllabus for A4 layout.`,
    })
    
    // Tiny delay to ensure UI reflects the latest state before printing
    setTimeout(() => {
      window.print();
    }, 800)
  }

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero Header */}
      <section className="bg-primary py-16 text-white relative overflow-hidden no-print">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <BookOpen className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-6">
              <Badge variant="secondary" className="px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-bold bg-secondary text-secondary-foreground border-none">
                National Standard 2025-26
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/80 text-[10px] px-3">
                Drona IQ Verified
              </Badge>
            </div>
            <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6">Olympiad <span className="text-secondary italic">Syllabus</span></h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl font-light">
              Class-wise and subject-wise detailed educational framework designed for national scholarship preparation.
            </p>
          </div>
        </div>
      </section>

      {/* Control Panel */}
      <section className="sticky top-20 z-40 bg-white/90 backdrop-blur-md border-b shadow-md py-4 no-print">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4 items-center w-full lg:w-auto">
              <div className="space-y-1 flex-1 md:flex-none">
                <span className="text-[9px] font-black text-primary/40 uppercase tracking-widest ml-1">Grade</span>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-full md:w-[140px] bg-muted/50 border-none font-bold h-10 rounded-xl">
                    <SelectValue placeholder="Class" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1 flex-1 md:flex-none">
                <span className="text-[9px] font-black text-primary/40 uppercase tracking-widest ml-1">Subject</span>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger className="w-full md:w-[220px] bg-muted/50 border-none font-bold h-10 rounded-xl">
                    <SelectValue placeholder="Subject" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {subjects.map(s => (
                      <SelectItem key={s.id} value={s.id}>
                        <div className="flex items-center gap-3">
                          <s.icon className={cn("h-4 w-4", s.color)} /> {s.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button 
              onClick={handleDownloadPDF}
              className="bg-primary text-white font-bold rounded-full px-8 h-10 shadow-lg shadow-primary/20 w-full lg:w-auto hover:bg-primary/90 transition-all"
            >
              <Download className="mr-2 h-4 w-4" /> Download Syllabus PDF
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 py-12" id="syllabus-content">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Sidebar Stats */}
          <div className="lg:col-span-4 space-y-6 no-print">
            <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden bg-white">
              <CardHeader className="bg-primary text-white p-6">
                <CardTitle className="text-lg font-headline flex items-center gap-3">
                  <BarChart3 className="h-5 w-5 text-secondary" /> Exam Weightage
                </CardTitle>
                <CardDescription className="text-white/60">Analytical Distribution for Class {selectedClass}</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-primary">Class {selectedClass} Concepts</span>
                      <span className="font-black text-primary">{rule.current}%</span>
                    </div>
                    <Progress value={rule.current} className="h-2 bg-muted" />
                  </div>

                  {rule.prev > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-muted-foreground">Revision Focus</span>
                        <span className="font-black text-secondary">{rule.prev}%</span>
                      </div>
                      <Progress value={rule.prev} className="h-2 bg-muted" />
                    </div>
                  )}

                  {rule.extra > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-accent">{rule.extraLabel}</span>
                        <span className="font-black text-accent">{rule.extra}%</span>
                      </div>
                      <Progress value={rule.extra} className="h-2 bg-muted" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-2xl p-6 bg-white">
              <h4 className="font-bold text-primary flex items-center gap-2 text-md mb-6">
                <Target className="h-4 w-4 text-secondary" /> Proficiency Level
              </h4>
              <div className="flex items-center justify-between gap-2 px-2">
                {['Basic', 'Moderate', 'Advanced', 'Expert'].map((level) => (
                  <div key={level} className="flex flex-col items-center gap-1.5">
                    <div className={cn(
                      "w-3 h-8 rounded-full transition-all duration-500",
                      syllabus.difficulty === level ? "bg-primary shadow-md" : "bg-muted"
                    )} />
                    <span className={cn("text-[8px] font-bold uppercase", syllabus.difficulty === level ? "text-primary" : "text-muted-foreground")}>
                      {level}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Detailed Roadmap */}
          <div className="lg:col-span-8 space-y-8">
            <div className={cn("p-8 rounded-[2.5rem] shadow-sm border flex flex-col md:flex-row items-center gap-6", currentSubject?.bg)}>
              <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center shrink-0">
                {currentSubject?.icon && <currentSubject.icon className={cn("h-10 w-10", currentSubject.color)} />}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-primary font-headline mb-1">Class {selectedClass}: {currentSubject?.name}</h2>
                <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold">Comprehensive Excellence Roadmap</Badge>
              </div>
            </div>

            <Card className="border-none shadow-xl overflow-hidden rounded-[2.5rem] bg-white print:shadow-none print:border">
              <CardHeader className="bg-primary/5 p-8 border-b">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-2">
                  <BookMarked className="h-6 w-6 text-secondary" /> Detailed Framework
                </CardTitle>
                <CardDescription>Topic and Sub-topic wise classification for National Merit Preparation.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                
                <div className="space-y-12">
                   {syllabus.modules.map((module: any, mIdx: number) => (
                     <div key={mIdx} className="space-y-5 print:break-inside-avoid print:mb-8">
                        <div className="flex items-center gap-4 border-b pb-3 border-primary/10">
                           <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center font-bold text-primary text-sm shrink-0">
                             {mIdx + 1}
                           </div>
                           <h3 className="text-xl font-bold text-primary">{module.title}</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 pl-0 md:pl-14">
                           {module.subtopics.map((sub: string, sIdx: number) => (
                             <div key={sIdx} className="flex items-start gap-3 text-sm text-muted-foreground group">
                               <CheckCircle2 className="h-4 w-4 text-secondary/40 shrink-0 mt-0.5" />
                               <span className="group-hover:text-primary transition-colors leading-snug">{sub}</span>
                             </div>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>

                {/* Print Special Sections */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-dashed">
                  <div className="space-y-4 p-6 bg-accent/5 rounded-3xl border border-accent/10 print:break-inside-avoid">
                    <h4 className="font-bold text-accent flex items-center gap-2 uppercase tracking-widest text-xs">
                      <Lightbulb className="h-4 w-4" /> Scholarship Strategy
                    </h4>
                    <ul className="space-y-2">
                      {(syllabus.scholarshipFocus || []).map((f: string, i: number) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-2 items-start">
                          <ChevronRight className="h-3 w-3 text-accent shrink-0 mt-1" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4 p-6 bg-primary/5 rounded-3xl border border-primary/10 print:break-inside-avoid">
                    <h4 className="font-bold text-primary flex items-center gap-2 uppercase tracking-widest text-xs">
                      <Trophy className="h-4 w-4 text-secondary" /> HOTS / Advanced Focus
                    </h4>
                    <ul className="space-y-2">
                      {(syllabus.hots || []).map((h: string, i: number) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-2 items-start">
                          <ChevronRight className="h-3 w-3 text-primary shrink-0 mt-1" /> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-12 text-center text-[10px] text-muted-foreground italic no-print">
                  Note: The syllabus follows National Curriculum Standards with 15% added difficulty for Olympiad levels.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
