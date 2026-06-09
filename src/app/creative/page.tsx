
"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Palette, PenTool, BookOpen, Quote, Trophy, Sparkles, Loader2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { generateCertificateCitation } from "@/ai/flows/generate-certificate-citation"

const creativeCategories = [
  { 
    name: "Painting & Drawing 2026", 
    icon: Palette, 
    desc: "Expressing imagination through colors and strokes. National level themes provided for each grade in 2026.",
    color: "bg-orange-500" 
  },
  { 
    name: "Essay Writing 2026", 
    icon: PenTool, 
    desc: "Sharpening literacy and critical thinking through structured prose and creative storytelling in the 2026 cycle.",
    color: "bg-blue-500" 
  },
  { 
    name: "General Quiz 2026", 
    icon: BookOpen, 
    desc: "Testing speed and accuracy across diverse topics from mythology to modern science in 2026.",
    color: "bg-purple-500" 
  },
  { 
    name: "Creative Writing 2026", 
    icon: Quote, 
    desc: "Poetry, short stories, and script writing competitions for budding young authors of 2026.",
    color: "bg-pink-500" 
  },
]

export default function CreativePage() {
  const artImage = PlaceHolderImages.find(img => img.id === 'painting-competition');
  
  // AI Flow State
  const [loading, setLoading] = React.useState(false);
  const [citation, setCitation] = React.useState("");
  const [formData, setFormData] = React.useState({
    studentName: "",
    achievement: "Outstanding Creativity 2026",
    competitionName: "Painting Olympiad 2026"
  });

  async function handleGenerateCitation(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.studentName) return;
    
    setLoading(true);
    try {
      const result = await generateCertificateCitation({
        studentName: formData.studentName,
        competitionName: formData.competitionName,
        competitionCategory: "Creative Arts",
        achievement: formData.achievement,
        performanceDetails: "demonstrated exceptional artistic vision and technical mastery in the 2026 theme 'Sustainable Future'",
        awardType: "Merit Certificate 2026",
        year: 2026
      });
      setCitation(result.citation);
    } catch (error) {
      console.error("Citation generation failed", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col w-full bg-[#F7F8FA]">
      {/* Hero Section */}
      <section className="bg-[#1C5D80] py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-xs font-bold uppercase tracking-widest">Nurturing Creativity 2026</span>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6">Unleash Your <span className="text-secondary italic">Imagination in 2026.</span></h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Beyond academics, Gurukul Olympiad celebrates the artists, writers, and thinkers of the 2026-27 cycle.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {creativeCategories.map((cat, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all group hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 ${cat.color}`}>
                  <cat.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{cat.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{cat.desc}</p>
                <Link href="/registration" className="text-primary font-bold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Register 2026 <ArrowRight className="h-4 w-4 text-secondary" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artwork/Gallery */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="font-headline text-4xl font-bold text-primary mb-6">Visual Excellence 2026</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Our 2026 Painting and Drawing Olympiads are designed to give students a national platform. Selected artworks are exhibited in our annual virtual gallery and winning students receive certificates signed by renowned artists.
              </p>
              <ul className="space-y-4 mb-8">
                {['2026 National Level Jury', 'Themes Based on Global Impact', '2026 Art Scholarships'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary/80 font-medium">
                    <Trophy className="h-5 w-5 text-secondary" /> {item}
                  </li>
                ))}
              </ul>
              <Button className="bg-primary text-white h-12 px-8 rounded-full" asChild>
                <Link href="/registration">Participate in 2026 Cycle</Link>
              </Button>
            </div>
            <div className="flex-1 w-full relative">
              <div className="aspect-[4/3] relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-muted">
                {artImage && (
                  <Image
                    src={artImage.imageUrl}
                    alt={artImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={artImage.imageHint}
                  />
                )}
              </div>
              <div className="absolute -bottom-6 -right-6 bg-secondary p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-secondary-foreground font-black text-4xl">25K+</p>
                <p className="text-secondary-foreground/80 text-xs font-bold uppercase tracking-wider">2026 Submissions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Citation Generator Tool */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
               <h2 className="font-headline text-4xl font-bold text-primary mb-4">2026 Citation Previewer</h2>
               <p className="text-muted-foreground">Preview how your 2026 merit citation will look on our AI-powered certificates.</p>
            </div>

            <Card className="border-none shadow-2xl overflow-hidden rounded-[2rem]">
              <CardHeader className="bg-primary text-white p-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Sparkles className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-headline">2026 AI Merit Generator</CardTitle>
                    <CardDescription className="text-white/60">Generate a personalized citation for your 2026 portfolio.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <form onSubmit={handleGenerateCitation} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="sname">Student Name</Label>
                      <Input 
                        id="sname" 
                        placeholder="e.g. Rahul Sharma" 
                        value={formData.studentName}
                        onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="achievement">Achievement Level</Label>
                      <Input 
                        id="achievement" 
                        placeholder="e.g. First Place 2026"
                        value={formData.achievement}
                        onChange={(e) => setFormData({...formData, achievement: e.target.value})}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-secondary text-secondary-foreground font-bold h-12"
                      disabled={loading}
                    >
                      {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Crafting 2026 Citation...</> : "Generate 2026 Citation"}
                    </Button>
                  </form>

                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/5 rounded-2xl border-2 border-dashed border-primary/10 flex items-center justify-center p-8 text-center">
                      {citation ? (
                        <div className="animate-in fade-in zoom-in duration-500">
                          <Quote className="h-8 w-8 text-secondary/30 mx-auto mb-4" />
                          <p className="font-headline text-xl text-primary font-medium italic leading-relaxed">
                            "{citation}"
                          </p>
                        </div>
                      ) : (
                        <div className="text-muted-foreground space-y-4">
                           <Trophy className="h-12 w-12 mx-auto opacity-20" />
                           <p className="text-sm">Your 2026 citation will appear here.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
