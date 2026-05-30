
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
      title: "Generating Document...",
      description: `Preparing Class ${selectedClass} ${currentSubject?.name} syllabus for export.`,
    })
    
    // Simulating delay for generation feel
    setTimeout(() => {
      window.print();
    }, 800)
  }

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden no-print">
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
            <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6">Syllabus <span className="text-secondary italic">Framework</span></h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-2xl font-light">
              Dive deep into our scientifically structured curriculum. Designed to transition students from classroom learning to national-level excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Control Panel */}
      <section className="sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b shadow-sm py-6 no-print">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="flex flex-wrap gap-6 items-center w-full lg:w-auto">
              <div className="space-y-2 flex-1 md:flex-none">
                <span className="text-[10px] font-black text-primary/40 uppercase tracking-widest ml-1">Grade Level</span>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-full md:w-[200px] bg-muted/50 border-none font-bold h-12 rounded-xl">
                    <SelectValue placeholder="Select Class" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 flex-1 md:flex-none">
                <span className="text-[10px] font-black text-primary/40 uppercase tracking-widest ml-1">Academic Domain</span>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger className="w-full md:w-[260px] bg-muted/50 border-none font-bold h-12 rounded-xl">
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
              className="bg-primary text-white font-bold rounded-full px-10 h-12 shadow-lg shadow-primary/20 w-full lg:w-auto hover:bg-primary/90 transition-all"
            >
              <Download className="mr-2 h-5 w-5" /> Download Syllabus PDF
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Metadata & Weightage */}
          <div className="lg:col-span-4 space-y-8">
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white card">
              <CardHeader className="bg-primary text-white p-8">
                <CardTitle className="text-xl font-headline flex items-center gap-3">
                  <BarChart3 className="h-6 w-6 text-secondary" /> Weightage Analysis
                </CardTitle>
                <CardDescription className="text-white/60">Statistical breakdown for Class {selectedClass}</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-bold text-primary">Class {selectedClass} Core</span>
                      <span className="font-black text-primary px-3 py-1 bg-primary/5 rounded-full">{rule.current}%</span>
                    </div>
                    <Progress value={rule.current} className="h-3 bg-muted" />
                  </div>

                  {rule.prev > 0 && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-muted-foreground">Previous Revision</span>
                        <span className="font-black text-secondary px-3 py-1 bg-secondary/5 rounded-full">{rule.prev}%</span>
                      </div>
                      <Progress value={rule.prev} className="h-3 bg-muted" />
                    </div>
                  )}

                  {rule.extra > 0 && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-accent">{rule.extraLabel}</span>
                        <span className="font-black text-accent px-3 py-1 bg-accent/5 rounded-full">{rule.extra}%</span>
                      </div>
                      <Progress value={rule.extra} className="h-3 bg-muted" />
                    </div>
                  )}
                </div>

                <div className="p-6 bg-muted/30 rounded-3xl border border-dashed border-primary/10 flex items-start gap-4 no-print">
                  <Zap className="h-6 w-6 text-secondary shrink-0 animate-pulse" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>National Expert Tip:</strong> Focus on the {rule.current}% core topics for primary scoring, but don't ignore {rule.prev}% revision—it often differentiates the top rankers.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-border/40 space-y-6 card">
              <h4 className="font-bold text-primary flex items-center gap-3 text-lg">
                <Target className="h-5 w-5 text-secondary" /> Difficulty Meter
              </h4>
              <div className="flex items-center justify-between gap-4">
                {['Basic', 'Moderate', 'Advanced', 'Expert'].map((level) => (
                  <div key={level} className="flex flex-col items-center gap-2">
                    <div className={cn(
                      "w-4 h-12 rounded-full transition-all duration-500",
                      syllabus.difficulty === level ? "bg-primary shadow-[0_0_15px_rgba(28,49,94,0.3)]" : "bg-muted"
                    )} />
                    <span className={cn("text-[9px] font-bold uppercase", syllabus.difficulty === level ? "text-primary" : "text-muted-foreground")}>
                      {level}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center bg-muted/20 p-3 rounded-lg">
                Recommended Proficiency: <strong>{syllabus.difficulty}</strong>
              </p>
            </div>
          </div>

          {/* Right: Detailed Syllabus Content */}
          <div className="lg:col-span-8 space-y-10">
            {/* Header Info */}
            <div className={cn("p-10 rounded-[3rem] shadow-sm border flex flex-col md:flex-row items-center gap-8 transition-colors duration-500", currentSubject?.bg)}>
              <div className="w-24 h-24 bg-white rounded-[2rem] shadow-xl flex items-center justify-center shrink-0">
                {currentSubject?.icon && <currentSubject.icon className={cn("h-12 w-12", currentSubject.color)} />}
              </div>
              <div className="text-center md:text-left space-y-2">
                <h2 className="text-4xl font-bold text-primary font-headline">Class {selectedClass}: {currentSubject?.name}</h2>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <Badge variant="secondary" className="bg-white text-primary font-bold border shadow-sm">Scholarship Oriented</Badge>
                  <Badge variant="secondary" className="bg-white text-secondary font-bold border shadow-sm">Olympiad Grade</Badge>
                  <Badge variant="secondary" className="bg-white text-accent font-bold border shadow-sm">100% Comprehensive</Badge>
                </div>
              </div>
            </div>

            {/* Quick Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white card">
                <CardHeader className="p-6 border-b bg-muted/10">
                  <CardTitle className="text-sm font-black flex items-center gap-3 text-primary uppercase tracking-widest">
                    <FileText className="h-5 w-5 text-secondary" /> Subject Framework
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {syllabus.overview}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white card">
                <CardHeader className="p-6 border-b bg-muted/10">
                  <CardTitle className="text-sm font-black flex items-center gap-3 text-primary uppercase tracking-widest">
                    <Star className="h-5 w-5 text-secondary" /> Academic Goals
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="text-sm text-muted-foreground space-y-3">
                    {syllabus.learningObjectives.map((obj: string, i: number) => (
                      <li key={i} className="flex gap-3"><CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" /> {obj}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Comprehensive Topic Tree */}
            <Card className="border-none shadow-xl overflow-hidden rounded-[3rem] bg-white card">
              <CardHeader className="bg-primary/5 p-10 border-b">
                <CardTitle className="font-headline text-3xl text-primary">National Curriculum Roadmap</CardTitle>
                <CardDescription className="text-lg">Structured modules for total class mastery.</CardDescription>
              </CardHeader>
              <CardContent className="p-10">
                <Accordion type="single" collapsible defaultValue="core" className="w-full space-y-4">
                  
                  {/* Section 1: Core Topics */}
                  <AccordionItem value="core" className="border-none">
                    <AccordionTrigger className="bg-primary/5 hover:bg-primary/10 px-8 py-6 rounded-2xl hover:no-underline font-bold text-primary group transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-black group-data-[state=open]:rotate-12 transition-transform">
                          {rule.current}
                        </div>
                        <div className="text-left">
                          <p className="text-lg">Class {selectedClass} Core Topics</p>
                          <p className="text-xs text-muted-foreground font-normal">Primary focus for Olympiad Round 1</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-8 px-8 accordion-content">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-6">
                          <h5 className="font-black text-xs text-secondary uppercase tracking-[0.2em]">Syllabus Modules</h5>
                          <ul className="space-y-4">
                             {syllabus.topics.map((t: string, idx: number) => (
                               <li key={idx} className="flex items-center gap-4 text-sm text-muted-foreground group">
                                 <div className="h-2 w-2 rounded-full bg-primary/30 group-hover:bg-primary transition-colors" /> 
                                 <span className="group-hover:text-primary transition-colors">{t}</span>
                               </li>
                             ))}
                          </ul>
                        </div>
                        <div className="space-y-6">
                          <h5 className="font-black text-xs text-secondary uppercase tracking-[0.2em]">Essential Concepts</h5>
                          <div className="flex flex-wrap gap-2">
                            {syllabus.importantConcepts.map((tag: string) => (
                              <Badge key={tag} variant="secondary" className="text-[10px] bg-primary/5 text-primary border-none px-3 py-1 font-bold">{tag}</Badge>
                            ))}
                          </div>
                          <div className="p-5 bg-secondary/5 rounded-2xl border border-secondary/20 no-print">
                            <p className="text-[11px] font-bold text-secondary mb-2 flex items-center gap-2">
                              <Lightbulb className="h-3 w-3" /> Note:
                            </p>
                            <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                              Questions in this segment test deeper conceptual clarity. Avoid rote learning; focus on "How" and "Why".
                            </p>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Section 2: Previous Revision */}
                  {rule.prev > 0 && (
                    <AccordionItem value="revision" className="border-none">
                      <AccordionTrigger className="bg-secondary/5 hover:bg-secondary/10 px-8 py-6 rounded-2xl hover:no-underline font-bold text-secondary group transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-secondary text-white flex items-center justify-center font-black group-data-[state=open]:-rotate-12 transition-transform">
                            {rule.prev}
                          </div>
                          <div className="text-left">
                            <p className="text-lg">Foundation Revision</p>
                            <p className="text-xs text-muted-foreground font-normal">Bridge curriculum from Grade {parseInt(selectedClass) - 1}</p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-8 px-8 accordion-content">
                        <div className="space-y-6">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            To ensure top national ranking, students must revisit essential concepts from Grade {parseInt(selectedClass) - 1}.
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {['Logical Foundations', 'Revision Sets', 'Base Definitions', 'Conceptual Bridging'].map(item => (
                              <div key={item} className="flex items-center gap-3 p-3 bg-white border border-secondary/10 rounded-xl">
                                <CheckCircle2 className="h-4 w-4 text-secondary/40" />
                                <span className="text-xs font-medium text-muted-foreground">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  )}

                  {/* Section 3: HOTS & Scholarship */}
                  <AccordionItem value="hots" className="border-none">
                    <AccordionTrigger className="bg-accent/5 hover:bg-accent/10 px-8 py-6 rounded-2xl hover:no-underline font-bold text-accent group transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center font-black group-data-[state=open]:scale-110 transition-transform">
                          <Trophy className="h-5 w-5" />
                        </div>
                        <div className="text-left">
                          <p className="text-lg">HOTS & Scholarship Special</p>
                          <p className="text-xs text-muted-foreground font-normal">Advanced Ranking Segment (Round 2 Prep)</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-8 px-8 accordion-content">
                      <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="p-6 bg-accent/5 rounded-[2rem] border border-dashed border-accent/30 space-y-4">
                            <h5 className="font-bold text-accent flex items-center gap-2">
                              <Zap className="h-4 w-4" /> Scholarship Prep Focus:
                            </h5>
                            <ul className="space-y-3">
                              {syllabus.scholarshipFocus.map((s: string, i: number) => (
                                <li key={i} className="text-xs text-muted-foreground flex gap-3"><ChevronRight className="h-3 w-3 text-accent shrink-0" /> {s}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-6 bg-primary/5 rounded-[2rem] border border-dashed border-primary/30 space-y-4">
                            <h5 className="font-bold text-primary flex items-center gap-2">
                              <Brain className="h-4 w-4" /> HOTS Methodology:
                            </h5>
                            <ul className="space-y-3">
                              {syllabus.hots.map((h: string, i: number) => (
                                <li key={i} className="text-xs text-muted-foreground flex gap-3"><ChevronRight className="h-3 w-3 text-primary shrink-0" /> {h}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-8 bg-muted/20 rounded-3xl no-print">
                          <h5 className="font-black text-xs text-primary uppercase tracking-widest mb-6">Expert Practice Channels</h5>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {syllabus.practiceAreas.map((area: string) => (
                              <div key={area} className="bg-white p-5 rounded-2xl text-center shadow-sm border hover:border-accent transition-all cursor-default">
                                <p className="text-xs font-bold text-primary">{area}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* School Coordinator CTA */}
            <div className="bg-gradient-to-r from-primary to-accent p-12 rounded-[4rem] text-white flex flex-col md:flex-row items-center gap-12 shadow-2xl relative overflow-hidden no-print">
               <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <BookOpen className="absolute -top-10 -right-10 h-64 w-64 rotate-12" />
               </div>
               <div className="flex-1 space-y-6 relative z-10">
                  <h3 className="font-headline text-4xl font-bold">Register Your School</h3>
                  <p className="text-white/70 leading-relaxed text-lg font-light">
                    Join over 500 partner institutes. Get official Class {selectedClass} test papers, detailed answer keys, and merit certificates for your students.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button className="bg-secondary text-secondary-foreground font-bold h-14 px-10 rounded-full shadow-lg border-none hover:bg-secondary/90">
                      Institute Registration
                    </Button>
                    <Button variant="outline" className="border-white text-white hover:bg-white/10 h-14 px-10 rounded-full">
                      Bulk Sample Papers
                    </Button>
                  </div>
               </div>
               <div className="w-full md:w-auto flex justify-center">
                  <div className="w-48 h-48 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 animate-pulse">
                    <Trophy className="h-20 w-20 text-secondary" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
