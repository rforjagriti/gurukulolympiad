"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { 
  BookOpen, 
  Download, 
  Search, 
  FileText, 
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
  Star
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
    topics: ["Conceptual Foundation", "Applied Logic", "Integrated Problem Solving"],
    learningObjectives: ["Mastery of Core Principles", "Development of Critical Thinking", "Preparedness for Competitive Formats"],
    difficulty: c <= 4 ? "Basic" : c <= 7 ? "Moderate" : c <= 10 ? "Advanced" : "Expert",
    hots: ["Complex Reasoning", "Analytical Synthesis", "Error-Spotting Logic"],
    scholarshipFocus: ["Time Management", "Precision Accuracy", "Rank-Building Concepts"],
    practiceAreas: ["Online Mock Exams", "Previous Year Trends", "Topic-wise Quizzes", "Grand Finals Prep"],
    importantConcepts: ["Theorems", "Formulas", "Critical Definitions"]
  };

  const subjectData: Record<string, any> = {
    math: {
      topics: ["Number Systems & Operations", "Algebraic Expressions", "Geometry & Spatial Logic", "Ratio, Proportion & Percentage", "Data Handling & Probability", "Mensuration (Area & Volume)", "Trigonometry Basics"],
      importantConcepts: ["Calculation Speed", "Geometric Intuition", "Logical Deduction"],
      learningObjectives: ["Mental Math Proficiency", "Logical Reasoning in Geometry", "Advanced Problem Solving Techniques"]
    },
    science: {
      topics: ["Matter & Chemical Substances", "The World of Living (Biology)", "Physical Phenomena (Light, Sound, Electricity)", "Force, Work & Energy", "Natural Resources & Environment", "Space Science & Technology"],
      importantConcepts: ["Scientific Observation", "Hypothesis Testing", "Structural Analysis"],
      learningObjectives: ["Conceptual Clarity of Laws", "Experimental Application Knowledge", "Critical Environmental Awareness"]
    },
    english: {
      topics: ["Advanced Grammar (Tenses, Parts of Speech)", "Vocabulary & Word Power", "Reading Comprehension (Unseen Passages)", "Spoken & Written Expression", "Sentence Structuring & Error Spotting", "Idioms, Phrases & Proverbs"],
      importantConcepts: ["Contextual Usage", "Grammatical Accuracy", "Linguistic Fluency"],
      learningObjectives: ["Effective Communication Skills", "Analytical Reading Ability", "Precision in Language usage"]
    },
    gk: {
      topics: ["Current Affairs (National & International)", "Indian History & Culture", "Geography of India & World", "Sports, Awards & Honors", "Science & Everyday Life", "Civics & Governance", "Environment & Conservation"],
      importantConcepts: ["Factual Retention", "Global Awareness", "Quick Recall Capability"],
      learningObjectives: ["Broadened Global Perspective", "Historical Context Understanding", "Updated Knowledge of Social Trends"]
    },
    computer: {
      topics: ["Fundamentals of Computing", "Software & Operating Systems", "Internet & Cyber Security", "Coding Logic (Algorithms & Flowcharts)", "Latest Trends (AI, Robotics, Cloud)", "Computational Thinking"],
      importantConcepts: ["Binary Logic", "Data Privacy Awareness", "Hardware-Software Interface"],
      learningObjectives: ["Digital Literacy Excellence", "Logic Development for Programming", "Tech-Future Readiness"]
    },
    reasoning: {
      topics: ["Verbal Reasoning (Analogy, Classification)", "Non-Verbal Reasoning (Series, Mirror Images)", "Logical Sequences", "Blood Relations & Direction Sense", "Coding-Decoding", "Pattern Recognition", "Mathematical Reasoning"],
      importantConcepts: ["Abstract Thinking", "Visual Logic", "Deductive Reasoning"],
      learningObjectives: ["Enhanced Mental Agility", "Pattern Detection Proficiency", "Systematic Problem-Solving Skills"]
    }
  };

  const override = subjectData[subjectId] || {};
  return { ...baseData, ...override };
};

const getWeightageRule = (classId: string) => {
  const c = parseInt(classId)
  if (c <= 2) return { current: 100, prev: 0, extra: 0, extraLabel: "" }
  if (c <= 5) return { current: 80, prev: 20, extra: 0, extraLabel: "" }
  if (c <= 8) return { current: 70, prev: 30, extra: 0, extraLabel: "" }
  if (c <= 10) return { current: 70, prev: 20, extra: 10, extraLabel: "Aptitude & Logical Reasoning" }
  return { current: 60, prev: 20, extra: 20, extraLabel: "Analytical & Competitive Aptitude" }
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
      title: "Preparing PDF...",
      description: "Optimizing layout for Class " + selectedClass + " " + (currentSubject?.name || "") + " Syllabus.",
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
            <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6">Syllabus <span className="text-secondary italic">Framework</span></h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl font-light">
              Dive deep into our scientifically structured curriculum. Designed to transition students from classroom learning to national-level excellence.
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
                <span className="text-[9px] font-black text-primary/40 uppercase tracking-widest ml-1">Grade Level</span>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-full md:w-[160px] bg-muted/50 border-none font-bold h-10 rounded-xl">
                    <SelectValue placeholder="Select Class" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1 flex-1 md:flex-none">
                <span className="text-[9px] font-black text-primary/40 uppercase tracking-widest ml-1">Academic Domain</span>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger className="w-full md:w-[220px] bg-muted/50 border-none font-bold h-10 rounded-xl">
                    <SelectValue placeholder="Select Subject" />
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
              <Download className="mr-2 h-4 w-4" /> Download PDF Syllabus
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Sidebar Info - Weightage & Level */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden bg-white card">
              <CardHeader className="bg-primary text-white p-6">
                <CardTitle className="text-lg font-headline flex items-center gap-3">
                  <BarChart3 className="h-5 w-5 text-secondary" /> Weightage Breakdown
                </CardTitle>
                <CardDescription className="text-white/60">Class {selectedClass} Analysis</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-primary">Core Content</span>
                      <span className="font-black text-primary px-2 py-0.5 bg-primary/5 rounded-full">{rule.current}%</span>
                    </div>
                    <Progress value={rule.current} className="h-2 bg-muted" />
                  </div>

                  {rule.prev > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-muted-foreground">Revision (Prev Class)</span>
                        <span className="font-black text-secondary px-2 py-0.5 bg-secondary/5 rounded-full">{rule.prev}%</span>
                      </div>
                      <Progress value={rule.prev} className="h-2 bg-muted" />
                    </div>
                  )}

                  {rule.extra > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-accent">{rule.extraLabel}</span>
                        <span className="font-black text-accent px-2 py-0.5 bg-accent/5 rounded-full">{rule.extra}%</span>
                      </div>
                      <Progress value={rule.extra} className="h-2 bg-muted" />
                    </div>
                  )}
                </div>

                <div className="p-4 bg-muted/30 rounded-2xl border border-dashed border-primary/10 flex items-start gap-3 no-print">
                  <Zap className="h-5 w-5 text-secondary shrink-0" />
                  <p className="text-[10px] text-muted-foreground leading-relaxed">
                    <strong>Note:</strong> Higher ranks are achieved by mastering the "Revision" and "Aptitude" sections.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-2xl p-6 bg-white card">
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

          {/* Syllabus Main Detail */}
          <div className="lg:col-span-8 space-y-8">
            <div className={cn("p-8 rounded-[2.5rem] shadow-sm border flex flex-col md:flex-row items-center gap-6", currentSubject?.bg)}>
              <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center shrink-0">
                {currentSubject?.icon && <currentSubject.icon className={cn("h-10 w-10", currentSubject.color)} />}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-primary font-headline mb-1">Class {selectedClass}: {currentSubject?.name}</h2>
                <div className="flex flex-wrap justify-center md:justify-start gap-2">
                  <Badge variant="secondary" className="bg-white/80 text-[10px] font-bold">Scholarship Grade</Badge>
                  <Badge variant="secondary" className="bg-white/80 text-[10px] font-bold">National Standard</Badge>
                </div>
              </div>
            </div>

            <Card className="border-none shadow-xl overflow-hidden rounded-[2.5rem] bg-white card">
              <CardHeader className="bg-primary/5 p-8 border-b">
                <CardTitle className="font-headline text-2xl text-primary">Comprehensive Topic Roadmap</CardTitle>
                <CardDescription>Structured modules for total class mastery.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                {/* Print Tip */}
                <p className="text-[10px] text-primary italic mb-6 no-print bg-primary/5 p-3 rounded-lg border border-dashed border-primary/20">
                  <Info className="inline h-3 w-3 mr-1" /> Use the "Download" button to get a clean PDF for printing. All topics will be visible in the PDF.
                </p>

                <Accordion type="multiple" defaultValue={["core", "revision", "hots"]} className="w-full space-y-4">
                  
                  <AccordionItem value="core" className="border-none">
                    <AccordionTrigger className="bg-primary/5 hover:bg-primary/10 px-6 py-4 rounded-xl hover:no-underline font-bold text-primary">
                      <div className="flex items-center gap-4 text-left">
                        <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-black text-xs">
                          {rule.current}%
                        </div>
                        <div>
                          <p className="text-md">Grade {selectedClass} Core Topics</p>
                          <p className="text-[10px] text-muted-foreground font-normal">Primary Exam Focus</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-6 px-4 accordion-content">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <h5 className="font-black text-[10px] text-secondary uppercase tracking-widest">Syllabus Modules</h5>
                          <ul className="space-y-3">
                             {syllabus.topics.map((t: string, idx: number) => (
                               <li key={idx} className="flex items-center gap-3 text-sm text-muted-foreground">
                                 <CheckCircle2 className="h-4 w-4 text-primary/30" /> 
                                 <span>{t}</span>
                               </li>
                             ))}
                          </ul>
                        </div>
                        <div className="space-y-4">
                          <h5 className="font-black text-[10px] text-secondary uppercase tracking-widest">Key Concepts</h5>
                          <div className="flex flex-wrap gap-1.5">
                            {syllabus.importantConcepts.map((tag: string) => (
                              <Badge key={tag} className="text-[9px] bg-primary/5 text-primary border-none px-2 py-0.5 font-bold">{tag}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {rule.prev > 0 && (
                    <AccordionItem value="revision" className="border-none">
                      <AccordionTrigger className="bg-secondary/5 hover:bg-secondary/10 px-6 py-4 rounded-xl hover:no-underline font-bold text-secondary">
                        <div className="flex items-center gap-4 text-left">
                          <div className="w-8 h-8 rounded-lg bg-secondary text-white flex items-center justify-center font-black text-xs">
                            {rule.prev}%
                          </div>
                          <div>
                            <p className="text-md">Foundation Revision</p>
                            <p className="text-[10px] text-muted-foreground font-normal">Bridge from Grade {parseInt(selectedClass) - 1}</p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-6 px-4 accordion-content">
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          Mastering these foundational concepts is crucial for high national ranks.
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          {['Core Logic Revision', 'Previous Year Mastery', 'Conceptual Bridging'].map(item => (
                            <div key={item} className="flex items-center gap-2 p-2 bg-white border border-secondary/10 rounded-lg text-xs font-medium text-muted-foreground">
                              <CheckCircle2 className="h-3 w-3 text-secondary/40" /> {item}
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  )}

                  <AccordionItem value="hots" className="border-none">
                    <AccordionTrigger className="bg-accent/5 hover:bg-accent/10 px-6 py-4 rounded-xl hover:no-underline font-bold text-accent">
                      <div className="flex items-center gap-4 text-left">
                        <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center font-black text-xs">
                          <Trophy className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-md">Scholarship & HOTS</p>
                          <p className="text-[10px] text-muted-foreground font-normal">Advanced Competitive Preparation</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-6 px-4 accordion-content">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-accent/5 rounded-2xl border border-dashed border-accent/20">
                          <h6 className="text-[11px] font-bold text-accent mb-3 flex items-center gap-2 uppercase tracking-widest"><Lightbulb className="h-3 w-3" /> Scholarship Focus</h6>
                          <ul className="space-y-2">
                             {syllabus.scholarshipFocus.slice(0, 3).map((f: string, i: number) => (
                               <li key={i} className="text-[11px] text-muted-foreground flex gap-2"><ChevronRight className="h-3 w-3 text-accent shrink-0" /> {f}</li>
                             ))}
                          </ul>
                        </div>
                        <div className="p-4 bg-primary/5 rounded-2xl border border-dashed border-primary/20">
                          <h6 className="text-[11px] font-bold text-primary mb-3 flex items-center gap-2 uppercase tracking-widest"><Brain className="h-3 w-3" /> HOTS Strategy</h6>
                          <ul className="space-y-2">
                             {syllabus.hots.slice(0, 3).map((h: string, i: number) => (
                               <li key={i} className="text-[11px] text-muted-foreground flex gap-2"><ChevronRight className="h-3 w-3 text-primary shrink-0" /> {h}</li>
                             ))}
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            <div className="bg-primary p-8 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center gap-8 shadow-lg no-print">
               <div className="flex-1 space-y-3">
                  <h3 className="font-headline text-2xl font-bold">Institutional Registration</h3>
                  <p className="text-white/60 text-sm font-light">
                    Schools can register for bulk student enrollments and receive detailed performance analytics for all students.
                  </p>
                  <Button className="bg-secondary text-secondary-foreground font-bold rounded-full h-10 px-8 mt-4 border-none hover:bg-secondary/90">
                    School Enrollment
                  </Button>
               </div>
               <div className="shrink-0 opacity-20">
                  <Trophy className="h-24 w-24" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
