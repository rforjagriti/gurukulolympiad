"use client"

import * as React from "react"
import { 
  FileText, 
  Download, 
  BookOpen, 
  Lightbulb, 
  Layout, 
  Trophy, 
  Search,
  CheckCircle2,
  Brain,
  Star,
  Library,
  GraduationCap,
  Sparkles,
  Loader2,
  CalendarDays,
  Target
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { generateStudyRoadmap, type StudyRoadmapOutput } from "@/ai/flows/generate-study-roadmap"

const resourceCategories = [
  {
    title: "Sample Question Papers",
    icon: FileText,
    desc: "Experience the actual exam environment with our expert-vetted sample papers.",
    items: [
      { name: "Mathematics Class 1-12", type: "PDF", count: "12 Files" },
      { name: "Science Class 1-12", type: "PDF", count: "12 Files" },
      { name: "Reasoning & Aptitude", type: "PDF", count: "8 Files" },
    ]
  },
  {
    title: "Topper's Blueprints",
    icon: Trophy,
    desc: "Learn from the best. Detailed analysis of previous year toppers' approaches.",
    items: [
      { name: "Logic Synthesis Guide", type: "eBook", count: "250+ Tips" },
      { name: "Winning Essays 2024", type: "PDF", count: "10 Samples" },
      { name: "Creative Arts Portfolios", type: "Gallery", count: "50+ Works" },
    ]
  },
  {
    title: "Strategy Guides",
    icon: Lightbulb,
    desc: "Expert-crafted strategy manuals to boost your national percentile.",
    items: [
      { name: "Foundation Masterclass", type: "PDF", count: "100 Pages" },
      { name: "Fast Math Shortcuts", type: "PDF", count: "50+ Tricks" },
      { name: "Vocabulary Builder", type: "eBook", count: "2000 Words" },
    ]
  }
]

export default function ResourcesPage() {
  // Ajinkya Blueprint State
  const [loading, setLoading] = React.useState(false);
  const [roadmap, setRoadmap] = React.useState<StudyRoadmapOutput | null>(null);
  const [roadmapData, setRoadmapData] = React.useState({
    studentClass: "6",
    subject: "Mathematics",
    prepLevel: "Intermediate" as const
  });

  const handleGenerateRoadmap = async () => {
    setLoading(true);
    try {
      const result = await generateStudyRoadmap({
        studentClass: roadmapData.studentClass,
        subject: roadmapData.subject,
        currentPrepLevel: roadmapData.prepLevel,
        dailyCommitment: "2 hours"
      });
      setRoadmap(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <Library className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <Badge className="bg-secondary text-secondary-foreground font-black px-4 py-1 mb-6 rounded-full uppercase tracking-[0.2em] text-[10px]">
              The Ajinkya Standard Hub
            </Badge>
            <h1 className="font-headline text-5xl md:text-7xl font-bold mb-8 leading-tight">National <br /><span className="text-secondary italic underline decoration-secondary/10">Resource Hub.</span></h1>
            <p className="text-xl text-white/60 leading-relaxed font-light max-w-2xl">
              Access the most comprehensive library of Olympiad preparation materials, curated by the Ajinkya Expert Panel.
            </p>
          </div>
        </div>
      </section>

      {/* AJINKYA BLUEPRINT GENERATOR */}
      <section className="py-20 -mt-20 relative z-20">
        <div className="container mx-auto px-4">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-primary text-white p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-secondary" />
                  <CardTitle className="text-3xl font-headline">Ajinkya Scholastic Blueprint</CardTitle>
                </div>
                <CardDescription className="text-white/60">Generate a personalized 30-day elite study plan powered by the Ajinkya Standard.</CardDescription>
              </div>
              <Button 
                onClick={handleGenerateRoadmap} 
                disabled={loading}
                className="bg-secondary text-secondary-foreground font-black h-14 px-10 rounded-2xl shadow-xl hover:scale-105 transition-all"
              >
                {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Crafting Blueprint...</> : "Generate My Blueprint"}
              </Button>
            </CardHeader>
            <CardContent className="p-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Student Class</p>
                  <Select value={roadmapData.studentClass} onValueChange={(v) => setRoadmapData({...roadmapData, studentClass: v})}>
                    <SelectTrigger className="h-12 rounded-xl bg-muted/30 border-none font-bold">
                      <SelectValue placeholder="Select Class" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({length: 12}, (_, i) => (
                        <SelectItem key={i+1} value={(i+1).toString()}>Grade {i+1}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Subject Focus</p>
                  <Select value={roadmapData.subject} onValueChange={(v) => setRoadmapData({...roadmapData, subject: v})}>
                    <SelectTrigger className="h-12 rounded-xl bg-muted/30 border-none font-bold">
                      <SelectValue placeholder="Select Subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Science">Science</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Reasoning">Reasoning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Current Level</p>
                  <Select value={roadmapData.prepLevel} onValueChange={(v: any) => setRoadmapData({...roadmapData, prepLevel: v})}>
                    <SelectTrigger className="h-12 rounded-xl bg-muted/30 border-none font-bold">
                      <SelectValue placeholder="Current Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {roadmap && (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-dashed border-primary/20 text-center">
                    <h3 className="text-3xl font-headline font-bold text-primary mb-2">{roadmap.roadmapTitle}</h3>
                    <div className="flex flex-wrap justify-center gap-2 mt-4">
                      {roadmap.focusAreas.map((area, i) => (
                        <Badge key={i} className="bg-primary text-white text-[10px] px-4 py-1">{area}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {roadmap.weeklyMilestones.map((milestone, i) => (
                      <div key={i} className="p-8 bg-white border border-border rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all">
                        <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-secondary-foreground font-black mb-6">
                          W{milestone.week}
                        </div>
                        <h4 className="font-bold text-primary mb-3 text-sm">{milestone.goal}</h4>
                        <ul className="space-y-2">
                          {milestone.topics.map((topic, idx) => (
                            <li key={idx} className="text-[10px] text-muted-foreground flex items-center gap-2">
                              <CheckCircle2 className="h-3 w-3 text-secondary" /> {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="p-8 bg-primary text-white rounded-[2.5rem] relative overflow-hidden">
                    <div className="absolute top-0 right-0 opacity-10 p-6">
                       <Target className="h-20 w-20" />
                    </div>
                    <div className="relative z-10 flex items-start gap-6">
                      <div className="p-4 bg-white/10 rounded-2xl">
                        <Lightbulb className="h-8 w-8 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-secondary mb-2 uppercase tracking-widest text-[10px]">National Advisor's Take</h4>
                        <p className="text-lg font-light italic leading-relaxed">"{roadmap.expertAdvice}"</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {resourceCategories.map((cat, i) => (
              <Card key={i} className="border-none shadow-xl rounded-[3rem] overflow-hidden bg-white group">
                <CardHeader className="p-10 bg-muted/30">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-secondary mb-6 shadow-xl group-hover:scale-110 transition-all">
                    <cat.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl font-headline text-primary mb-2">{cat.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{cat.desc}</CardDescription>
                </CardHeader>
                <CardContent className="p-10 space-y-4">
                  {cat.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors border border-transparent hover:border-border">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary text-[10px] font-black shadow-sm">
                           {item.type}
                         </div>
                         <span className="text-xs font-bold text-primary/80">{item.name}</span>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                        <Download className="h-4 w-4 text-secondary" />
                      </Button>
                    </div>
                  ))}
                  <Button className="w-full mt-6 bg-primary text-white font-bold h-12 rounded-xl group-hover:bg-primary/90">
                    Explore All {cat.title}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Preparation Framework */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-8">The Ajinkya <br /><span className="text-secondary italic">Preparation DNA.</span></h2>
              <div className="space-y-6">
                {[
                  { title: "Conceptual Depth", desc: "Our resources focus on why things work, rooted in human logical synthesis.", icon: Brain },
                  { title: "Manual Synthesis", desc: "Expert vetting of every complex concept for maximum clarity.", icon: Layout },
                  { title: "Elite Benchmarking", desc: "Questions calibrated against India's highest merit standards.", icon: Star }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 p-6 rounded-3xl border border-border hover:shadow-lg transition-all">
                    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <div className="bg-primary p-12 rounded-[4rem] text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 opacity-10 translate-x-1/4 -translate-y-1/4">
                  <GraduationCap className="h-64 w-64" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Preparation Checklist</h3>
                <div className="space-y-4 relative z-10">
                  {[
                    "Download Class-wise Syllabus",
                    "Solve at least 5 Sample Papers",
                    "Analyze Topper's Answer Guide",
                    "Enroll in Ajinkya Mock Series",
                    "Review Revision Topics (Class-1)"
                  ].map((check, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                      <CheckCircle2 className="h-5 w-5 text-secondary" />
                      <span className="text-sm font-medium">{check}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-10 bg-secondary text-secondary-foreground font-black h-14 rounded-2xl text-lg hover:scale-105 transition-transform">
                  Start Your Journey <Download className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manual Result Lookup CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto bg-white p-12 rounded-[3.5rem] shadow-2xl border border-border">
            <Search className="h-12 w-12 text-secondary mx-auto mb-6" />
            <h3 className="font-headline text-3xl font-bold text-primary mb-4">Validate Your Progress</h3>
            <p className="text-muted-foreground mb-8">Access official merit lists to benchmark your self-study against the national top-tier.</p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input 
                type="text" 
                placeholder="Search Subject or Topic..." 
                className="flex-1 bg-muted/50 border border-border rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-primary text-white font-bold px-8 h-12 rounded-xl">Search</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}