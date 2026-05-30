
"use client"

import * as React from "react"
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
  Trophy
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const subjects = [
  { id: "math", name: "Mathematics", icon: Calculator, color: "text-blue-600" },
  { id: "science", name: "Science", icon: Atom, color: "text-green-600" },
  { id: "english", name: "English", icon: ScrollText, color: "text-orange-600" },
  { id: "gk", name: "General Knowledge", icon: Globe, color: "text-purple-600" },
  { id: "social", name: "Social Science", icon: Users, color: "text-red-600" },
  { id: "computer", name: "Computer Science", icon: Binary, color: "text-cyan-600" },
  { id: "reasoning", name: "Reasoning & Mental Ability", icon: Brain, color: "text-pink-600" },
]

const classes = Array.from({ length: 12 }, (_, i) => ({ id: (i + 1).toString(), name: `Class ${i + 1}` }))

// Helper to get rule description
const getWeightageRule = (classId: string) => {
  const c = parseInt(classId)
  if (c <= 2) return { current: 100, prev: 0, extra: 0, extraLabel: "" }
  if (c <= 5) return { current: 80, prev: 20, extra: 0, extraLabel: "" }
  if (c <= 8) return { current: 70, prev: 30, extra: 0, extraLabel: "" }
  if (c <= 10) return { current: 70, prev: 20, extra: 10, extraLabel: "Aptitude & Logical Reasoning" }
  return { current: 60, prev: 20, extra: 20, extraLabel: "Analytical & Competitive Aptitude" }
}

export default function SyllabusPage() {
  const [selectedClass, setSelectedClass] = React.useState("6")
  const [selectedSubject, setSelectedSubject] = React.useState("math")

  const rule = getWeightageRule(selectedClass)
  const currentSubject = subjects.find(s => s.id === selectedSubject)

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero Header */}
      <section className="bg-primary py-20 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <BookOpen className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4 px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-bold">
              National Framework 2025-26
            </Badge>
            <h1 className="font-headline text-4xl md:text-6xl font-bold mb-6">Olympiad Syllabus <span className="text-secondary italic">Framework</span></h1>
            <p className="text-lg text-white/70 leading-relaxed">
              Explore the detailed Class 1 to 12 curriculum designed by national experts. Our progressive difficulty model ensures students are prepared for Olympiads, Scholarships, and Competitive Entrance Exams.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-20 z-40 bg-white border-b shadow-sm py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-muted-foreground uppercase ml-1">Select Class</span>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-[180px] bg-muted/50 border-none font-bold">
                  <SelectValue placeholder="Select Class" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-muted-foreground uppercase ml-1">Select Subject</span>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-[220px] bg-muted/50 border-none font-bold">
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map(s => (
                    <SelectItem key={s.id} value={s.id}>
                      <div className="flex items-center gap-2">
                        <s.icon className="h-4 w-4" /> {s.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button className="bg-secondary text-secondary-foreground font-bold rounded-full px-8">
            <Download className="mr-2 h-4 w-4" /> Download Syllabus PDF
          </Button>
        </div>
      </section>

      {/* Content Area */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-primary text-white p-6">
                <CardTitle className="text-lg">Examination Rule</CardTitle>
                <CardDescription className="text-white/60">Class {selectedClass} Distribution</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Current Class Concepts</span>
                    <span className="font-bold text-primary">{rule.current}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div className="bg-primary h-full" style={{ width: `${rule.current}%` }} />
                  </div>

                  {rule.prev > 0 && (
                    <>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Previous Class Revision</span>
                        <span className="font-bold text-secondary">{rule.prev}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div className="bg-secondary h-full" style={{ width: `${rule.prev}%` }} />
                      </div>
                    </>
                  )}

                  {rule.extra > 0 && (
                    <>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">{rule.extraLabel}</span>
                        <span className="font-bold text-accent">{rule.extra}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div className="bg-accent h-full" style={{ width: `${rule.extra}%` }} />
                      </div>
                    </>
                  )}
                </div>

                <div className="pt-4 border-t flex items-start gap-3">
                  <Info className="h-5 w-5 text-secondary shrink-0" />
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    Our syllabus follows a cumulative learning approach where foundational concepts from previous grades are integrated to ensure mastery.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="bg-white rounded-2xl p-6 shadow-sm border space-y-4">
              <h4 className="font-bold text-primary flex items-center gap-2">
                <Target className="h-4 w-4 text-secondary" /> Practice Highlights
              </h4>
              <ul className="space-y-3">
                {['Interactive Question Bank', 'Previous Year Papers', 'Mock Test Series', 'Video Concept Clarity'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle2 className="h-3 w-3 text-green-500" /> {item}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full text-xs h-9 border-primary/20 hover:bg-primary hover:text-white transition-colors">
                Enrol for Mock Tests
              </Button>
            </div>
          </div>

          {/* Main Syllabus Details */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center gap-4 p-8 bg-white rounded-3xl shadow-sm border">
              <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center">
                {currentSubject?.icon && <currentSubject.icon className={`h-10 w-10 ${currentSubject.color}`} />}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary">Class {selectedClass} {currentSubject?.name}</h2>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter">Olympiad Standard</Badge>
                  <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter">Scholarship Ready</Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2 text-primary uppercase tracking-wider">
                    <FileText className="h-4 w-4 text-secondary" /> Subject Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Designed to foster deep analytical thinking and application of {currentSubject?.name.toLowerCase()} principles in real-world scenarios. This module bridges the gap between school curriculum and competitive excellence.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2 text-primary uppercase tracking-wider">
                    <Trophy className="h-4 w-4 text-secondary" /> Learning Objectives
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex gap-2"><ChevronRight className="h-4 w-4 text-secondary shrink-0" /> Mastery over Grade {selectedClass} core topics.</li>
                    <li className="flex gap-2"><ChevronRight className="h-4 w-4 text-secondary shrink-0" /> Ability to solve multi-step problems.</li>
                    <li className="flex gap-2"><ChevronRight className="h-4 w-4 text-secondary shrink-0" /> Readiness for National Level Talent Hunts.</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="border-none shadow-sm overflow-hidden rounded-[2rem]">
              <CardHeader className="bg-muted/50 p-8 border-b">
                <CardTitle className="font-headline text-2xl text-primary">Detailed Topic Framework</CardTitle>
                <CardDescription>Comprehensive list of modules covered in the examination</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="current" className="border-none mb-4">
                    <AccordionTrigger className="bg-primary/5 hover:bg-primary/10 px-6 rounded-xl hover:no-underline font-bold text-primary">
                      Grade {selectedClass} Core Topics ({rule.current}%)
                    </AccordionTrigger>
                    <AccordionContent className="pt-6 px-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h5 className="font-bold text-sm text-secondary">Major Modules:</h5>
                          <ul className="space-y-2">
                             {['Advanced Concepts', 'Application Based Logic', 'Functional Principles', 'Theoretical Foundation'].map((t, idx) => (
                               <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                                 <div className="h-1.5 w-1.5 rounded-full bg-primary" /> {t} for {currentSubject?.name}
                               </li>
                             ))}
                          </ul>
                        </div>
                        <div className="space-y-4">
                          <h5 className="font-bold text-sm text-secondary">HOTS Topics:</h5>
                          <div className="flex flex-wrap gap-2">
                            {['Complex Analysis', 'Multi-disciplinary Links', 'Scenario Puzzles', 'Abstract Reasoning'].map(tag => (
                              <Badge key={tag} variant="secondary" className="text-[10px] bg-primary/10 text-primary border-none">{tag}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {rule.prev > 0 && (
                    <AccordionItem value="revision" className="border-none mb-4">
                      <AccordionTrigger className="bg-secondary/5 hover:bg-secondary/10 px-6 rounded-xl hover:no-underline font-bold text-secondary">
                        Previous Class Revision ({rule.prev}%)
                      </AccordionTrigger>
                      <AccordionContent className="pt-6 px-6">
                        <p className="text-sm text-muted-foreground mb-4">Review of Class {parseInt(selectedClass) - 1} essentials to ensure a solid foundation.</p>
                        <ul className="grid grid-cols-2 gap-2">
                          {['Fundamental Operations', 'Basic Terminologies', 'Standard Procedures', 'Core Theorems'].map(item => (
                            <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-secondary/40" /> {item}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  )}

                  <AccordionItem value="olympiad" className="border-none mb-4">
                    <AccordionTrigger className="bg-accent/5 hover:bg-accent/10 px-6 rounded-xl hover:no-underline font-bold text-accent">
                      Olympiad Special & Scholarship Section
                    </AccordionTrigger>
                    <AccordionContent className="pt-6 px-6">
                      <div className="p-6 bg-accent/5 rounded-2xl border border-dashed border-accent/20">
                        <h5 className="font-bold text-accent mb-4">Practice Focus Areas:</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-white p-4 rounded-xl shadow-sm">
                            <p className="font-bold text-xs text-primary mb-2">Logical Number Patterns</p>
                            <p className="text-[11px] text-muted-foreground">Identifying underlying structures in complex data sets.</p>
                          </div>
                          <div className="bg-white p-4 rounded-xl shadow-sm">
                            <p className="font-bold text-xs text-primary mb-2">Puzzle Based Questions</p>
                            <p className="text-[11px] text-muted-foreground">Critical thinking challenges that test IQ and lateral logic.</p>
                          </div>
                          <div className="bg-white p-4 rounded-xl shadow-sm">
                            <p className="font-bold text-xs text-primary mb-2">Data Interpretation</p>
                            <p className="text-[11px] text-muted-foreground">Extracting meaningful insights from charts, tables, and graphs.</p>
                          </div>
                          <div className="bg-white p-4 rounded-xl shadow-sm">
                            <p className="font-bold text-xs text-primary mb-2">Mental Mathematics</p>
                            <p className="text-[11px] text-muted-foreground">Speed and accuracy in solving multi-layered computational problems.</p>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            <div className="bg-primary p-10 rounded-[3rem] text-white flex flex-col md:flex-row items-center gap-8 shadow-xl">
               <div className="flex-1 space-y-4">
                  <h3 className="font-headline text-3xl font-bold">Ready to Start?</h3>
                  <p className="text-white/70 leading-relaxed">
                    Download the complete sample papers and syllabus PDF for Class {selectedClass} to jumpstart your preparation journey.
                  </p>
               </div>
               <div className="flex gap-4">
                  <Button className="bg-secondary text-secondary-foreground font-bold h-12 px-8 rounded-full">
                    Download PDF
                  </Button>
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 h-12 px-8 rounded-full">
                    Registration
                  </Button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
