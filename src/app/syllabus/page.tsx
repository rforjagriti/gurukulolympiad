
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
  Info,
  ChevronRight,
  Target,
  Trophy,
  Zap,
  Lightbulb,
  BarChart3,
  Star,
  BookMarked
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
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

const getDetailedSyllabus = (classId: string, subjectId: string) => {
  const c = parseInt(classId);
  
  const baseData = {
    overview: `This framework is meticulously curated for Class ${classId} students aiming for National and International Excellence. It bridges textbook knowledge with high-level conceptual application required for Drona IQ Gurukul Olympiads.`,
    difficulty: c <= 4 ? "Basic" : c <= 7 ? "Moderate" : c <= 10 ? "Advanced" : "Expert",
    learningObjectives: ["Mastery of Core Principles", "Development of Critical Thinking", "Preparedness for Competitive Formats"],
    scholarshipFocus: ["Time Management", "Precision Accuracy", "Rank-Building Concepts"],
    hots: ["Complex Reasoning", "Analytical Synthesis", "Error-Spotting Logic"],
  };

  const subjectData: Record<string, any> = {
    math: {
      modules: [
        {
          title: "Numbers & Operations",
          subtopics: ["Natural & Whole Numbers", "Place Value Systems (Indian & International)", "Large Number Comparison", "Fundamental Operations (+, -, x, /)", "Roman Numerals & Estimation"]
        },
        {
          title: "Algebraic Thinking",
          subtopics: ["Introduction to Variables", "Simple Expressions", "Linear Equations in One Variable", "Patterns and Sequences", "Operational Logic"]
        },
        {
          title: "Geometry & Spatial Sense",
          subtopics: ["Basic Geometrical Ideas (Points, Lines, Rays)", "Types of Angles & Measurement", "Polygon Properties", "3D Shape Visualization", "Symmetry & Construction"]
        },
        {
          title: "Commercial Mathematics",
          subtopics: ["Ratio and Proportion", "Unitary Method", "Percentage Calculations", "Profit, Loss & Simple Interest", "Data Interpretation (Bar Graphs/Pie Charts)"]
        }
      ]
    },
    science: {
      modules: [
        {
          title: "Food & Nutrition",
          subtopics: ["Components of Food", "Balanced Diet & Health", "Food Processing & Preservation", "Sources of Nutrients", "Digestion Processes"]
        },
        {
          title: "Materials & Matter",
          subtopics: ["Sorting Materials into Groups", "Separation of Substances", "Changes Around Us", "Fiber to Fabric", "States of Matter & Properties"]
        },
        {
          title: "The Living World",
          subtopics: ["Getting to Know Plants", "Body Movements & Skeleton System", "Living Organisms & Their Surroundings", "Cell Theory Basics", "Ecosystem Balance"]
        },
        {
          title: "Physical Phenomena",
          subtopics: ["Light, Shadows & Reflections", "Electricity & Circuits", "Fun with Magnets", "Motion & Measurement of Distances", "Force and Pressure"]
        }
      ]
    },
    english: {
      modules: [
        {
          title: "Grammar Mastery",
          subtopics: ["Nouns, Pronouns & Case", "Verb Tenses (Present, Past, Future)", "Adjectives & Degrees of Comparison", "Prepositions & Conjunctions", "Active & Passive Voice"]
        },
        {
          title: "Vocabulary Power",
          subtopics: ["Synonyms & Antonyms", "Idioms and Phrases", "One Word Substitution", "Spell Check & Homophones", "Contextual Word Usage"]
        },
        {
          title: "Reading & Writing",
          subtopics: ["Unseen Passage Analysis", "Poetry Appreciation", "Notice & Message Writing", "Letter Writing Formats", "Story Sequencing"]
        }
      ]
    },
    reasoning: {
      modules: [
        {
          title: "Verbal Reasoning",
          subtopics: ["Analogy & Classification", "Coding-Decoding", "Blood Relation Logic", "Direction Sense Test", "Logical Sequence of Words"]
        },
        {
          title: "Non-Verbal Reasoning",
          subtopics: ["Series Completion", "Mirror & Water Images", "Embedded Figures", "Paper Folding & Cutting", "Figure Matrix Analysis"]
        }
      ]
    }
  };

  const currentSubjectData = subjectData[subjectId] || { 
    modules: [
      { title: "Foundational Concepts", subtopics: ["General Subject Introduction", "Core Definitions", "Basic Problem Solving"] },
      { title: "Advanced Applications", subtopics: ["Complex Analysis", "Case Study Problems", "Applied Theory"] }
    ] 
  };

  return { ...baseData, ...currentSubjectData };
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
      title: "Generating Document",
      description: "Optimizing Class " + selectedClass + " " + (currentSubject?.name || "") + " framework for PDF.",
    })
    
    // Tiny delay to allow toast to show, then print
    setTimeout(() => {
      window.print();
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
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-6">
              <Badge variant="secondary" className="px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-bold bg-secondary text-secondary-foreground border-none">
                National Standard 2025-26
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/80 text-[10px] px-3">
                Drona IQ Verified
              </Badge>
            </div>
            <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6">Olympiad <span className="text-secondary italic">Syllabus</span></h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl font-light">
              Class-wise and subject-wise detailed educational framework designed for high-scoring preparation.
            </p>
          </div>
        </div>
      </section>

      {/* Control Panel */}
      <section className="sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b shadow-sm py-4 no-print">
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
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden bg-white card">
              <CardHeader className="bg-primary text-white p-6">
                <CardTitle className="text-lg font-headline flex items-center gap-3">
                  <BarChart3 className="h-5 w-5 text-secondary" /> Exam Weightage
                </CardTitle>
                <CardDescription className="text-white/60">Class {selectedClass} Analysis</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-primary">Current Class Syllabus</span>
                      <span className="font-black text-primary">{rule.current}%</span>
                    </div>
                    <Progress value={rule.current} className="h-2 bg-muted" />
                  </div>

                  {rule.prev > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-muted-foreground">Previous Year Revision</span>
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

            <Card className="border-none shadow-sm rounded-2xl p-6 bg-white card">
              <h4 className="font-bold text-primary flex items-center gap-2 text-md mb-6">
                <Target className="h-4 w-4 text-secondary" /> Suggested Difficulty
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

          {/* Syllabus Detail */}
          <div className="lg:col-span-8 space-y-8">
            <div className={cn("p-8 rounded-[2.5rem] shadow-sm border flex flex-col md:flex-row items-center gap-6", currentSubject?.bg)}>
              <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center shrink-0">
                {currentSubject?.icon && <currentSubject.icon className={cn("h-10 w-10", currentSubject.color)} />}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-primary font-headline mb-1">Class {selectedClass}: {currentSubject?.name}</h2>
                <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold">Standard Framework</Badge>
              </div>
            </div>

            <Card className="border-none shadow-xl overflow-hidden rounded-[2.5rem] bg-white card">
              <CardHeader className="bg-primary/5 p-8 border-b">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-2">
                  <BookMarked className="h-6 w-6 text-secondary" /> Detailed Roadmap
                </CardTitle>
                <CardDescription>Topic and Sub-topic wise classification for targeted preparation.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                
                <div className="space-y-10">
                   {syllabus.modules.map((module: any, mIdx: number) => (
                     <div key={mIdx} className="space-y-4 printable-section">
                        <div className="flex items-center gap-4 border-b pb-2 border-primary/10">
                           <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center font-bold text-primary text-sm">
                             {mIdx + 1}
                           </div>
                           <h3 className="text-xl font-bold text-primary">{module.title}</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 pl-14">
                           {module.subtopics.map((sub: string, sIdx: number) => (
                             <div key={sIdx} className="flex items-center gap-3 text-sm text-muted-foreground group">
                               <CheckCircle2 className="h-4 w-4 text-secondary/40 shrink-0" />
                               <span className="group-hover:text-primary transition-colors">{sub}</span>
                             </div>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>

                {/* Additional Sections */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-dashed">
                  <div className="space-y-4 p-6 bg-accent/5 rounded-3xl border border-accent/10 printable-section">
                    <h4 className="font-bold text-accent flex items-center gap-2 uppercase tracking-widest text-xs">
                      <Lightbulb className="h-4 w-4" /> Scholarship Strategy
                    </h4>
                    <ul className="space-y-2">
                      {syllabus.scholarshipFocus.map((f: string, i: number) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-2"><ChevronRight className="h-3 w-3 text-accent shrink-0" /> {f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4 p-6 bg-primary/5 rounded-3xl border border-primary/10 printable-section">
                    <h4 className="font-bold text-primary flex items-center gap-2 uppercase tracking-widest text-xs">
                      <Trophy className="h-4 w-4 text-secondary" /> HOTS / Advanced
                    </h4>
                    <ul className="space-y-2">
                      {syllabus.hots.map((h: string, i: number) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-2"><ChevronRight className="h-3 w-3 text-primary shrink-0" /> {h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
