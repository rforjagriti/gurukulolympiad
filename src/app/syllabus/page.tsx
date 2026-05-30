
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
  FileText,
  ShieldAlert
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

const getDetailedSyllabus = (classId: string, subjectId: string) => {
  const c = parseInt(classId);
  const subjectName = subjects.find(s => s.id === subjectId)?.name;
  
  const isElementary = c <= 5;
  const isMiddle = c > 5 && c <= 8;

  return {
    overview: `National Standard Curriculum for Class ${classId} ${subjectName}. Manually vetted by the Ajinkya Expert Panel for elite competition prep.`,
    difficulty: isElementary ? "Moderate" : isMiddle ? "Advanced" : "Expert",
    learningObjectives: [
      "Mastery of core concepts through logical application",
      "Development of higher-order problem-solving skills",
      "Strategic preparation for National Scholarships",
      "Enhancing analytical reasoning and conceptual clarity"
    ],
    topicList: [
      { title: "Manual Synthesis: Domain A", subtopics: ["Fundamental Principles", "Thematic Overview", "Conceptual Mapping", "Basic Application"] },
      { title: "Advanced Expert Domain B", subtopics: ["Complex Problem Solving", "Analytical Reasoning", "Scenario-based Questions", "Advanced Integration"] },
      { title: "Elite Mastery Domain C", subtopics: ["Subject Nuances", "Higher Order Theorems", "Critical Interpretation", "Final Review"] }
    ],
    revisionTopics: [
      `Grade ${c-1} Essential Operations`,
      `Foundation principles required for Grade transition`
    ],
    scholarshipPrep: [
      "NTSE/Olympiad Foundation Series",
      "Fast-track calculation and reasoning shortcuts",
      "Mock Tests based on National patterns"
    ],
    hots: [
      "Multi-concept synthesis problems",
      "Lateral thinking challenges",
      "Abstract reasoning and pattern recognition"
    ],
    practiceAreas: [
      "Official Sample Papers",
      "Mental Aptitude Drills",
      "Case-study based Analysis"
    ]
  };
};

export default function SyllabusPage() {
  const { toast } = useToast()
  const [selectedClass, setSelectedClass] = React.useState("6")
  const [selectedSubject, setSelectedSubject] = React.useState("math")
  const [isPrinting, setIsPrinting] = React.useState(false)

  const currentSubject = subjects.find(s => s.id === selectedSubject)
  const syllabus = getDetailedSyllabus(selectedClass, selectedSubject)

  const handleDownloadPDF = () => {
    setIsPrinting(true)
    toast({
      title: "Generating Official Manual",
      description: `Preparing Class ${selectedClass} ${currentSubject?.name} Expert Manual...`,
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
          <ShieldAlert className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
            <Badge className="bg-secondary text-secondary-foreground font-black px-4 py-1 mb-6 rounded-full uppercase tracking-[0.2em] text-[10px]">
              The Ajinkya Standard: Manual Authority
            </Badge>
            <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6">Expert <span className="text-secondary italic">Manuals.</span></h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto font-light">
              Comprehensive educational roadmap for Classes 1 to 12. Bridge the gap between school curriculum and national honor.
            </p>
        </div>
      </section>

      {/* Control Panel */}
      <section className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b shadow-md py-4 no-print">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4 items-center w-full lg:w-auto">
              <div className="space-y-1">
                <span className="text-[9px] font-black text-primary/40 uppercase tracking-widest ml-1">Select Grade</span>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-full md:w-[140px] bg-muted/50 border-none font-bold h-10 rounded-xl">
                    <SelectValue placeholder="Class" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-black text-primary/40 uppercase tracking-widest ml-1">Select Domain</span>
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
              className="bg-primary text-white font-bold rounded-full px-8 h-10 shadow-lg shadow-primary/20"
              disabled={isPrinting}
            >
              <Download className="mr-2 h-4 w-4" /> Authenticated PDF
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
                  <BarChart3 className="h-5 w-5 text-secondary" /> Merit Weightage
                </CardTitle>
                <CardDescription className="text-white/60 text-xs">Expert Manual Calibration</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="p-4 bg-muted/30 rounded-2xl border border-dashed border-primary/20 mb-6">
                   <p className="text-xs text-muted-foreground italic">
                     "Every module in this blueprint is manually vetted to ensure it meets the highest national competitive benchmarks."
                   </p>
                </div>
                <div className="space-y-4">
                   <div className="flex justify-between items-center text-xs font-bold text-primary">
                     <span>Conceptual Depth</span>
                     <span>Elite Standard</span>
                   </div>
                   <Progress value={90} className="h-2 bg-muted" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Roadmap */}
          <div className="lg:col-span-8 space-y-10">
            <div className={cn("p-10 rounded-[3rem] shadow-sm border flex flex-col md:flex-row items-center gap-8", currentSubject?.bg, "print:bg-transparent")}>
              <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center shrink-0">
                {currentSubject?.icon && <currentSubject.icon className={cn("h-12 w-12", currentSubject.color)} />}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-primary font-headline mb-2">Class {selectedClass}: {currentSubject?.name}</h2>
                <Badge className="bg-primary text-white mb-4">OFFICIAL AJINKYA MANUAL</Badge>
                <p className="text-sm text-muted-foreground italic leading-relaxed">{syllabus.overview}</p>
              </div>
            </div>

            <Card className="border-none shadow-2xl overflow-hidden rounded-[3rem] bg-white print:border print:shadow-none">
              <CardHeader className="bg-primary/5 p-10 border-b">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                  <BookMarked className="h-7 w-7 text-secondary" /> National Merit Manual
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-12">
                <div className="space-y-12">
                   {syllabus.topicList.map((module, mIdx) => (
                     <div key={mIdx} className="space-y-6">
                        <div className="flex items-center gap-4 border-b pb-4">
                           <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center font-bold text-primary text-lg">
                             {mIdx + 1}
                           </div>
                           <h3 className="text-xl font-bold text-primary">{module.title}</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           {module.subtopics.map((sub, sIdx) => (
                             <div key={sIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                               <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5" />
                               <span>{sub}</span>
                             </div>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-dashed">
                  <div className="space-y-5 p-8 bg-muted/30 rounded-[2.5rem]">
                    <h4 className="font-bold text-primary uppercase tracking-widest text-[10px]">Manual Synthesis Revision</h4>
                    <ul className="space-y-2">
                      {syllabus.revisionTopics.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-2">
                          <ChevronRight className="h-3 w-3 text-secondary mt-0.5" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-5 p-8 bg-primary/5 rounded-[2.5rem]">
                    <h4 className="font-bold text-primary uppercase tracking-widest text-[10px]">Elite Merit Focus</h4>
                    <ul className="space-y-2">
                      {syllabus.scholarshipPrep.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex gap-2">
                          <ChevronRight className="h-3 w-3 text-secondary mt-0.5" /> {item}
                        </li>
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
