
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

// EXHAUSTIVE SYLLABUS DATABASE
const SYLLABUS_DATABASE: Record<string, Record<string, any>> = {
  math: {
    "1": { modules: [{ title: "Arithmetic Foundations", subtopics: ["Number Names 1-100", "Before, After, Between", "Single Digit Addition & Subtraction", "Skip Counting by 2s and 5s", "Basic Shapes Identification"] }] },
    "6": { 
      modules: [
        { title: "Number System Mastery", subtopics: ["Knowing our Numbers (Indian & International)", "Whole Numbers & Properties", "Factors & Multiples (HCF/LCM)", "Integers (Addition/Subtraction on Line)", "Fractions & Decimals (Comparison)"] },
        { title: "Algebraic Foundations", subtopics: ["Introduction to Variables", "Formation of Equations", "Ratio and Proportion Concepts", "Unitary Method Application"] },
        { title: "Geometry & Mensuration", subtopics: ["Basic Geometrical Ideas", "Symmetry & Practical Geometry", "Perimeter and Area of Square/Rectangle", "Visualization of Solid Shapes"] },
        { title: "Analytical Math", subtopics: ["Data Handling & Pictographs", "Bar Graphs Construction", "Mathematical Logic Puzzles"] }
      ],
      hots: ["Crypto-Arithmetic", "Logic Number Series", "Advanced Visual Patterns"],
      scholarshipFocus: ["NTSE Foundation", "Mental Calculation Hacks", "Time-Bound Problem Solving"]
    },
    "10": {
      modules: [
        { title: "Advanced Algebra", subtopics: ["Euclid’s Division Lemma & Fundamental Theorem", "Polynomials (Relationship between Zeroes)", "Pair of Linear Equations (Cross Multiplication)", "Quadratic Equations (Nature of Roots)", "Arithmetic Progressions (Sum of N terms)"] },
        { title: "Geometry & Trigonometry", subtopics: ["Triangles (Similarity & Pythagoras Application)", "Trigonometric Identities (Sin/Cos/Tan)", "Heights and Distances (Shadow Problems)", "Circles (Tangent Properties)", "Constructions (Tangent to a Circle)"] },
        { title: "Statistics & Coordination", subtopics: ["Grouped Data Mean, Median, Mode", "Probability (Dice, Cards, Coins)", "Distance & Section Formula", "Area of Triangle using Coordinates"] }
      ],
      hots: ["Applied Mensuration in Real Life", "Coordinate Geometry Logic", "Probability Complex Events"],
      scholarshipFocus: ["Olympiad Level Quantitative Aptitude", "Competitive Shortcut Methods", "Previous Year Board Hard Questions"]
    }
  },
  science: {
    "6": {
      modules: [
        { title: "Biological Foundations", subtopics: ["Food: Components & Sources", "Getting to know Plants", "Body Movements", "The Living Organisms & Habitat"] },
        { title: "Matter & Materials", subtopics: ["Sorting Materials into Groups", "Separation of Substances", "Fibre to Fabric", "Changes Around Us"] },
        { title: "Physics Fundamentals", subtopics: ["Motion & Measurement of Distance", "Light, Shadows & Reflections", "Electricity & Circuits", "Fun with Magnets"] }
      ],
      hots: ["Scientific Reasoning", "Assertion-Reason Scenarios", "Experimental Design Logic"],
      scholarshipFocus: ["NSO Preparation", "NCERT Exemplar Solutions", "Observation Based Science"]
    },
    "9": {
      modules: [
        { title: "Matter & Particles", subtopics: ["Matter in our Surroundings", "Is Matter Around Us Pure?", "Atoms & Molecules", "Structure of the Atom"] },
        { title: "Biological Systems", subtopics: ["Cell: Fundamental Unit of Life", "Tissues (Plant & Animal)", "Diversity in Living Organisms", "Why do we Fall Ill?"] },
        { title: "Motion & Energy", subtopics: ["Motion (Distance/Time Graphs)", "Force & Laws of Motion", "Gravitation (Universal Law)", "Work & Energy", "Sound (Propagation & Echo)"] }
      ],
      hots: ["Mole Concept Problems", "Kinematics Numerical Logic", "Genetic Foundation Reasoning"],
      scholarshipFocus: ["National Talent Search (NTSE) Stage 1", "Competitive Physics Numerical Mastery"]
    }
  },
  reasoning: {
    "all": {
      modules: [
        { title: "Verbal Reasoning", subtopics: ["Analogy & Classification", "Coding-Decoding", "Blood Relations", "Direction Sense Test", "Logical Venn Diagrams"] },
        { title: "Non-Verbal Reasoning", subtopics: ["Series Completion (Figures)", "Mirror & Water Images", "Paper Folding & Cutting", "Embedded Figures", "Cubes and Dice Problems"] }
      ]
    }
  }
}

const getDetailedSyllabus = (classId: string, subjectId: string) => {
  // Check specifically for the subject+class combination
  let data = SYLLABUS_DATABASE[subjectId]?.[classId];
  
  // Check for reasoning 'all' fallback if applicable
  if (!data && subjectId === 'reasoning') data = SYLLABUS_DATABASE['reasoning']?.['all'];

  if (data) return {
    overview: `National Standard Curriculum for Class ${classId} ${subjects.find(s=>s.id===subjectId)?.name}. Optimized for Gurukul Olympiad Excellence.`,
    difficulty: parseInt(classId) <= 5 ? "Moderate" : parseInt(classId) <= 10 ? "Advanced" : "Expert",
    learningObjectives: ["Conceptual Mastery", "Higher Order Problem Solving", "Analytical Thinking Development", "Competitive Readiness"],
    ...data
  };

  // Fallback for subjects not explicitly mapped in detail yet
  return {
    overview: `A comprehensive bridge between school curriculum and competitive benchmarks for Class ${classId} students.`,
    difficulty: parseInt(classId) <= 4 ? "Basic" : parseInt(classId) <= 7 ? "Moderate" : parseInt(classId) <= 10 ? "Advanced" : "Expert",
    learningObjectives: ["Core Principle Mastery", "Logical Reasoning", "Competitive Readiness"],
    modules: [
      { title: "Core Fundamentals", subtopics: ["Subject Introduction", "Primary Concepts", "Level 1 Problem Solving", "Application of Principles", "Thematic Overview"] },
      { title: "Advanced Application", subtopics: ["Complex Analysis", "Scenario Based Questions", "Analytical Reasoning", "Competitive Pattern Solving", "Advanced Review"] }
    ],
    scholarshipFocus: ["Speed & Accuracy", "Time Management", "Error-Spotting Techniques"],
    hots: ["Conceptual Synthesis", "Lateral Thinking", "Logical Extension"],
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
  const [isPrinting, setIsPrinting] = React.useState(false)

  const rule = getWeightageRule(selectedClass)
  const currentSubject = subjects.find(s => s.id === selectedSubject)
  const syllabus = getDetailedSyllabus(selectedClass, selectedSubject)

  const handleDownloadPDF = () => {
    setIsPrinting(true)
    toast({
      title: "Generating Syllabus Document",
      description: `Preparing Class ${selectedClass} ${currentSubject?.name} for PDF export.`,
    })
    
    // Tiny delay to ensure UI reflects the latest state before printing
    setTimeout(() => {
      window.print();
      setIsPrinting(false)
    }, 500)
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
              Detailed educational framework for Classes 1 to 12. Bridge the gap between school curriculum and competitive excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Control Panel */}
      <section className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b shadow-md py-4 no-print">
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
              disabled={isPrinting}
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
            {/* Subject Overview Card */}
            <div className={cn("p-8 rounded-[2.5rem] shadow-sm border flex flex-col md:flex-row items-center gap-6", currentSubject?.bg, "print:bg-transparent print:border print:mb-10")}>
              <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center shrink-0 print:border">
                {currentSubject?.icon && <currentSubject.icon className={cn("h-10 w-10", currentSubject.color)} />}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-primary font-headline mb-1">Class {selectedClass}: {currentSubject?.name}</h2>
                <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold">Official Examination Framework</Badge>
                <p className="text-xs text-muted-foreground mt-2 italic no-print">{syllabus.overview}</p>
              </div>
            </div>

            {/* Detailed Content Modules */}
            <Card className="border-none shadow-xl overflow-hidden rounded-[2.5rem] bg-white print:shadow-none print:border print:rounded-2xl">
              <CardHeader className="bg-primary/5 p-8 border-b">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-2">
                  <BookMarked className="h-6 w-6 text-secondary" /> Detailed Topic Database
                </CardTitle>
                <CardDescription>Topic and Sub-topic wise classification for scholarship excellence.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                
                <div className="space-y-12">
                   {syllabus.modules.map((module: any, mIdx: number) => (
                     <div key={mIdx} className="space-y-5 print:break-inside-avoid print:mb-10">
                        <div className="flex items-center gap-4 border-b pb-3 border-primary/10">
                           <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center font-bold text-primary text-sm shrink-0 print:border">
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

                {/* Print Special Sections - Side by Side in Desktop, Stacked in Print */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-dashed">
                  <div className="space-y-4 p-6 bg-accent/5 rounded-3xl border border-accent/10 print:break-inside-avoid print:bg-transparent print:border">
                    <h4 className="font-bold text-accent flex items-center gap-2 uppercase tracking-widest text-[10px]">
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
                  <div className="space-y-4 p-6 bg-primary/5 rounded-3xl border border-primary/10 print:break-inside-avoid print:bg-transparent print:border">
                    <h4 className="font-bold text-primary flex items-center gap-2 uppercase tracking-widest text-[10px]">
                      <Trophy className="h-4 w-4 text-secondary" /> HOTS / Advanced Prep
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

                <div className="mt-12 text-center text-[9px] text-muted-foreground italic no-print">
                  Note: The framework is designed to bridge the gap between classroom teaching and national excellence standards.
                </div>
                <div className="hidden print:block text-center text-[10px] text-muted-foreground mt-12 border-t pt-4">
                  © Gurukul Olympiad Hub - National Excellence Framework 2025-26
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
