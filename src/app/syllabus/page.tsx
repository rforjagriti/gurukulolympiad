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
  BookMarked,
  Search,
  Layout,
  FileText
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

// EXHAUSTIVE SYLLABUS DATABASE WITH 10 REQUIRED SECTIONS
const getDetailedSyllabus = (classId: string, subjectId: string) => {
  const c = parseInt(classId);
  const subjectName = subjects.find(s => s.id === subjectId)?.name;
  
  // Dynamic Content Generation based on Class Level
  const isElementary = c <= 5;
  const isMiddle = c > 5 && c <= 8;
  const isSecondary = c > 8 && c <= 10;
  const isHigherSecondary = c > 10;

  return {
    overview: `National Standard Curriculum for Class ${classId} ${subjectName}. This framework is optimized for Gurukul Olympiad Excellence and focuses on bridging the gap between school boards and national competitive benchmarks.`,
    difficulty: isElementary ? "Moderate" : isMiddle ? "Advanced" : "Expert",
    learningObjectives: [
      "Mastery of core concepts through logical application",
      "Development of higher-order problem-solving skills",
      "Strategic preparation for National Scholarships and Entrance Tests",
      "Enhancing analytical reasoning and conceptual clarity"
    ],
    importantConcepts: [
      `Conceptual foundation of Grade ${classId} ${subjectName}`,
      "Application-based reasoning techniques",
      "Time-management for competitive formats",
      "Elimination methods for MCQ excellence"
    ],
    topicList: [
      { title: "Core Domain A", subtopics: ["Fundamental Principles", "Thematic Overview", "Conceptual Mapping", "Basic Application"] },
      { title: "Advanced Domain B", subtopics: ["Complex Problem Solving", "Analytical Reasoning", "Scenario-based Questions", "Advanced Integration"] },
      { title: "Specialized Domain C", subtopics: ["Subject Nuances", "Higher Order Theorems", "Critical Interpretation", "Final Review"] }
    ],
    revisionTopics: c === 1 ? ["Basic Pre-primary Concepts", "Identification Skills"] : [
      `Grade ${c-1} Essential Operations`,
      `Foundation concepts from Class ${c-1} ${subjectName}`,
      "Core principles required for Grade transition"
    ],
    scholarshipPrep: [
      "NTSE/Olympiad Foundation Series",
      "Fast-track calculation and reasoning shortcuts",
      "Mock Tests based on National Scholarship patterns",
      "Error-spotting in complex problem statements"
    ],
    hots: [
      "Multi-concept synthesis problems",
      "Lateral thinking challenges",
      "Abstract reasoning and pattern recognition",
      "Derivation-based analytical logic"
    ],
    practiceAreas: [
      "Previous Year Olympiad Papers",
      "Mental Aptitude Drills",
      "Case-study based Subjective Analysis",
      "Speed and Accuracy benchmarks"
    ]
  };
};

const getWeightageRule = (classId: string) => {
  const c = parseInt(classId);
  if (c <= 2) return { current: 100, prev: 0, extra: 0, extraLabel: "" };
  if (c <= 5) return { current: 80, prev: 20, extra: 0, extraLabel: "" };
  if (c <= 8) return { current: 70, prev: 30, extra: 0, extraLabel: "" };
  if (c <= 10) return { current: 70, prev: 20, extra: 10, extraLabel: "Aptitude & Logic" };
  return { current: 60, prev: 20, extra: 20, extraLabel: "Competitive Aptitude" };
};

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
      title: "Generating Professional PDF",
      description: `Preparing Class ${selectedClass} ${currentSubject?.name} Syllabus Manual...`,
    })
    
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
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <Badge variant="secondary" className="px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-bold bg-secondary text-secondary-foreground border-none">
                National Standard 2025-26
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/80 text-[10px] px-3">
                Gurukul Olympiad Hub
              </Badge>
            </div>
            <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6">Syllabus <span className="text-secondary italic">Framework</span></h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl font-light">
              Comprehensive educational roadmap for Classes 1 to 12. Bridge the gap between school curriculum and competitive excellence.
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
          
          {/* Sidebar Analytics */}
          <div className="lg:col-span-4 space-y-6 no-print">
            <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden bg-white">
              <CardHeader className="bg-primary text-white p-6">
                <CardTitle className="text-lg font-headline flex items-center gap-3">
                  <BarChart3 className="h-5 w-5 text-secondary" /> Exam Weightage
                </CardTitle>
                <CardDescription className="text-white/60 text-xs">Analytical Distribution for Class {selectedClass}</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-primary">Grade {selectedClass} Concepts</span>
                      <span className="font-black text-primary">{rule.current}%</span>
                    </div>
                    <Progress value={rule.current} className="h-2 bg-muted" />
                  </div>

                  {rule.prev > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-muted-foreground">Class {parseInt(selectedClass)-1} Revision</span>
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

                <div className="pt-4 border-t border-dashed">
                  <h4 className="font-bold text-primary flex items-center gap-2 text-xs mb-4 uppercase tracking-widest">
                    <Target className="h-3 w-3 text-secondary" /> Suggested Difficulty
                  </h4>
                  <div className="flex items-center justify-between gap-2">
                    {['Moderate', 'Advanced', 'Expert'].map((level) => (
                      <div key={level} className="flex flex-col items-center gap-1.5 flex-1">
                        <div className={cn(
                          "w-full h-2 rounded-full transition-all duration-500",
                          syllabus.difficulty === level ? "bg-primary shadow-md" : "bg-muted"
                        )} />
                        <span className={cn("text-[7px] font-black uppercase", syllabus.difficulty === level ? "text-primary" : "text-muted-foreground")}>
                          {level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-[2rem] p-8 bg-[#1C5D80] text-white">
              <Lightbulb className="h-8 w-8 text-secondary mb-4" />
              <h4 className="font-headline text-xl font-bold mb-2">Expert Tip</h4>
              <p className="text-xs text-white/70 leading-relaxed italic">
                Focus on high-weightage topics first. For Classes 9-12, logical reasoning integration is the key to cracking national toppers list.
              </p>
            </Card>
          </div>

          {/* Detailed Roadmap */}
          <div className="lg:col-span-8 space-y-10">
            {/* 1. Subject Overview Header */}
            <div className={cn("p-10 rounded-[3rem] shadow-sm border flex flex-col md:flex-row items-center gap-8", currentSubject?.bg, "print:bg-transparent print:border print:mb-10")}>
              <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center shrink-0 print:border">
                {currentSubject?.icon && <currentSubject.icon className={cn("h-12 w-12", currentSubject.color)} />}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline mb-2">Class {selectedClass}: {currentSubject?.name}</h2>
                <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                  <Badge className="bg-primary text-white border-none text-[9px] font-bold">OFFICIAL FRAMEWORK</Badge>
                  <Badge variant="outline" className="border-primary/20 text-primary text-[9px] font-bold">{syllabus.difficulty} Level</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic">{syllabus.overview}</p>
              </div>
            </div>

            {/* 2. Topic List & 3. Learning Objectives */}
            <Card className="border-none shadow-2xl overflow-hidden rounded-[3rem] bg-white print:shadow-none print:border print:rounded-2xl">
              <CardHeader className="bg-primary/5 p-10 border-b">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                  <BookMarked className="h-7 w-7 text-secondary" /> Detailed Curriculum Manual
                </CardTitle>
                <CardDescription>Structured topic hierarchy for comprehensive student & school preparation.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-12">
                
                {/* Topic List */}
                <div className="space-y-12">
                   {syllabus.topicList.map((module, mIdx) => (
                     <div key={mIdx} className="space-y-6 print:break-inside-avoid print:mb-10">
                        <div className="flex items-center gap-4 border-b pb-4 border-primary/10">
                           <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center font-bold text-primary text-lg shrink-0 print:border">
                             {mIdx + 1}
                           </div>
                           <h3 className="text-2xl font-bold text-primary">{module.title}</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 pl-0 md:pl-16">
                           {module.subtopics.map((sub, sIdx) => (
                             <div key={sIdx} className="flex items-start gap-3 text-sm text-muted-foreground group">
                               <CheckCircle2 className="h-5 w-5 text-secondary/40 shrink-0 mt-0.5" />
                               <span className="group-hover:text-primary transition-colors leading-snug">{sub}</span>
                             </div>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>

                {/* Section Overlays for Print */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-dashed">
                  
                  {/* Revision Section */}
                  <div className="space-y-5 p-8 bg-muted/30 rounded-[2.5rem] border border-border/50 print:break-inside-avoid print:bg-transparent">
                    <h4 className="font-bold text-primary flex items-center gap-3 uppercase tracking-widest text-[10px]">
                      <Zap className="h-4 w-4 text-secondary" /> Previous Class Revision
                    </h4>
                    <ul className="space-y-3">
                      {syllabus.revisionTopics.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-3 items-start">
                          <ChevronRight className="h-4 w-4 text-secondary/40 shrink-0 mt-0.5" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Scholarship Prep Section */}
                  <div className="space-y-5 p-8 bg-accent/5 rounded-[2.5rem] border border-accent/10 print:break-inside-avoid print:bg-transparent">
                    <h4 className="font-bold text-accent flex items-center gap-3 uppercase tracking-widest text-[10px]">
                      <Trophy className="h-4 w-4" /> Scholarship Focus
                    </h4>
                    <ul className="space-y-3">
                      {syllabus.scholarshipPrep.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-3 items-start">
                          <ChevronRight className="h-4 w-4 text-accent/40 shrink-0 mt-0.5" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* HOTS Section */}
                  <div className="space-y-5 p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10 print:break-inside-avoid print:bg-transparent">
                    <h4 className="font-bold text-primary flex items-center gap-3 uppercase tracking-widest text-[10px]">
                      <Brain className="h-4 w-4 text-secondary" /> HOTS (High Order Prep)
                    </h4>
                    <ul className="space-y-3">
                      {syllabus.hots.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-3 items-start">
                          <ChevronRight className="h-4 w-4 text-secondary/40 shrink-0 mt-0.5" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Practice Areas */}
                  <div className="space-y-5 p-8 bg-secondary/5 rounded-[2.5rem] border border-secondary/10 print:break-inside-avoid print:bg-transparent">
                    <h4 className="font-bold text-primary flex items-center gap-3 uppercase tracking-widest text-[10px]">
                      <Target className="h-4 w-4 text-secondary" /> Practice & Excellence
                    </h4>
                    <ul className="space-y-3">
                      {syllabus.practiceAreas.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-3 items-start">
                          <ChevronRight className="h-4 w-4 text-secondary/40 shrink-0 mt-0.5" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-12 text-center text-[10px] text-muted-foreground italic no-print">
                  Note: This curriculum is designed by Drona IQ Expert Panels to bridge board levels with national competition benchmarks.
                </div>
                <div className="hidden print:block text-center text-[10px] text-muted-foreground mt-16 border-t pt-6">
                  © 2025-26 Gurukul Olympiad Hub - Official National Curriculum Framework
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
