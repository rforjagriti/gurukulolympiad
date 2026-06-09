
"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Palette, PenTool, BookOpen, Quote, Trophy, Sparkles, Loader2, ArrowRight, ShieldCheck, QrCode, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { generateCertificateCitation } from "@/ai/flows/generate-certificate-citation"
import { Badge } from "@/components/ui/badge"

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
      <section className="bg-[#1C5D80] py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Palette className="absolute -bottom-10 -right-10 h-96 w-96 rotate-12" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-[10px] font-black uppercase tracking-widest">Nurturing Creativity 2026</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6 tracking-tighter">Unleash Your <span className="text-secondary italic">Imagination.</span></h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed font-light">
            Beyond academics, Gurukul Olympiad celebrates the artists, writers, and thinkers of the 2026-27 cycle.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {creativeCategories.map((cat, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-8 border border-border shadow-sm hover:shadow-xl transition-all group hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 ${cat.color} shadow-lg shadow-current/20`}>
                  <cat.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{cat.name}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-6">{cat.desc}</p>
                <Link href="/registration" className="text-primary font-bold text-xs inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Register for 2026 <ArrowRight className="h-4 w-4 text-secondary" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Citation Generator Tool - MODIFIED FOR SPECIMEN VIEW */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 space-y-4">
               <Badge className="bg-primary/5 text-primary border-primary/10">Interactive 2026 Specimen</Badge>
               <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary">2026 Citation <span className="text-secondary italic">Previewer.</span></h2>
               <p className="text-muted-foreground max-w-xl mx-auto">Generate a personalized merit citation and see how it reflects on the official 2026 Ajinkya Standard certificate.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Form Card */}
              <Card className="lg:col-span-4 border-none shadow-2xl overflow-hidden rounded-[2.5rem] bg-[#F7F8FA]">
                <CardHeader className="bg-primary text-white p-8">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-6 w-6 text-secondary" />
                    <CardTitle className="text-xl font-headline">Merit Metadata</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <form onSubmit={handleGenerateCitation} className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-primary/40 tracking-widest ml-1">Student Full Name</Label>
                      <Input 
                        placeholder="e.g. Rahul Pratap Singh" 
                        value={formData.studentName}
                        onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                        className="h-12 rounded-xl border-none bg-white font-bold"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-primary/40 tracking-widest ml-1">Achievement Level</Label>
                      <Input 
                        placeholder="e.g. First Place 2026"
                        value={formData.achievement}
                        onChange={(e) => setFormData({...formData, achievement: e.target.value})}
                        className="h-12 rounded-xl border-none bg-white font-bold"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-primary text-white font-black h-14 rounded-2xl shadow-xl hover:-translate-y-1 transition-transform"
                      disabled={loading}
                    >
                      {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Crafting...</> : "Generate 2026 Preview"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Certificate SPECIMEN Preview */}
              <div className="lg:col-span-8 relative">
                 <div className="bg-[#FDFBF7] rounded-xl shadow-2xl border-[20px] border-primary/5 p-12 lg:p-20 relative overflow-hidden min-h-[500px] flex flex-col items-center justify-center text-center">
                    <div className="absolute inset-0 border-[3px] border-secondary/10 m-4 pointer-events-none" />
                    
                    {citation ? (
                      <div className="animate-in fade-in zoom-in duration-700 space-y-10">
                        <div className="space-y-4">
                           <Trophy className="h-16 w-16 text-secondary mx-auto" />
                           <div className="space-y-1">
                              <h4 className="font-headline text-3xl lg:text-4xl font-bold text-primary uppercase tracking-tighter">National Merit Certificate</h4>
                              <p className="text-[10px] font-black tracking-[0.4em] text-secondary uppercase">The Ajinkya Standard 2026-27</p>
                           </div>
                        </div>
                        
                        <div className="space-y-4">
                           <p className="text-sm font-medium text-muted-foreground italic">Presented to</p>
                           <h5 className="font-headline text-5xl lg:text-6xl font-bold text-primary tracking-tight">{formData.studentName || "Scholar Name"}</h5>
                        </div>

                        <div className="max-w-2xl mx-auto space-y-6">
                           <div className="h-px bg-primary/10 w-full" />
                           <p className="font-headline text-xl lg:text-2xl text-primary/80 font-medium italic leading-relaxed px-10">
                              "{citation}"
                           </p>
                           <div className="h-px bg-primary/10 w-full" />
                        </div>

                        <div className="grid grid-cols-3 w-full pt-10 items-end">
                           <div className="text-left">
                              <div className="w-24 h-px bg-primary/20 mb-2" />
                              <p className="text-[9px] font-black text-primary uppercase tracking-widest">National Advisor</p>
                           </div>
                           <div className="relative group">
                              <div className="w-20 h-20 rounded-full border-[6px] border-secondary/20 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity">
                                 <ShieldCheck className="h-10 w-10 text-secondary" />
                              </div>
                              <p className="text-[8px] font-black text-primary uppercase mt-2">Authenticity Seal</p>
                           </div>
                           <div className="text-right">
                              <QrCode className="h-12 w-12 text-primary opacity-10 ml-auto mb-2" />
                              <p className="text-[9px] font-black text-primary uppercase tracking-widest">Verify ID: 2026-PREVIEW</p>
                           </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-muted-foreground space-y-8 py-20 opacity-30">
                         <Star className="h-32 w-32 mx-auto animate-pulse" />
                         <p className="font-headline text-3xl italic">"The honor of 2026 awaits your details."</p>
                      </div>
                    )}

                    <div className="absolute top-0 right-0 p-8">
                       <Badge className="bg-secondary text-primary-foreground font-black">2026 SPECIMEN</Badge>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Artwork/Gallery */}
      <section className="py-24 bg-[#F7F8FA]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <h2 className="font-headline text-4xl lg:text-5xl font-bold text-primary tracking-tight">Visual Excellence <span className="text-secondary italic">2026.</span></h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Our 2026 Painting and Drawing Olympiads are designed to give students a national platform. Selected artworks are exhibited in our annual virtual gallery and winning students receive certificates signed by renowned artists.
              </p>
              <ul className="space-y-4">
                {['2026 National Level Jury', 'Themes Based on Global Impact', '2026 Art Scholarships'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary/80 font-bold text-sm">
                    <ShieldCheck className="h-5 w-5 text-secondary" /> {item}
                  </li>
                ))}
              </ul>
              <Button className="bg-primary text-white h-14 px-10 rounded-full font-black shadow-xl" asChild>
                <Link href="/registration">Participate in 2026 Cycle</Link>
              </Button>
            </div>
            <div className="flex-1 w-full relative">
              <div className="aspect-[4/3] relative rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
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
              <div className="absolute -bottom-6 -right-6 bg-secondary p-8 rounded-3xl shadow-2xl hidden md:block">
                <p className="text-primary-foreground font-black text-4xl">25K+</p>
                <p className="text-primary-foreground/60 text-[10px] font-black uppercase tracking-[0.2em]">2026 Submissions</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
