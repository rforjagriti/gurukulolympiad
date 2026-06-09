"use client"

import * as React from "react"
import { BrainCircuit, Sparkles, Send, Loader2, BookOpen, Lightbulb, Zap, HelpCircle, Activity, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { dronaGuidance, type DronaGuidanceOutput } from "@/ai/flows/drona-iq-flow"

export default function DronaIQPage() {
  const [question, setQuestion] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<DronaGuidanceOutput | null>(null)

  async function handleAsk(e: React.FormEvent) {
    e.preventDefault()
    if (!question) return
    setLoading(true)
    try {
      const guidance = await dronaGuidance({
        question,
        subject: "Mathematics",
        grade: "8"
      })
      setResult(guidance)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Futuristic Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <BrainCircuit className="absolute -bottom-10 -right-10 h-96 w-96 rotate-12" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-6 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-[10px] font-black uppercase tracking-widest text-secondary">The Ajinkya Standard: AI Mentorship</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6 tracking-tighter">Drona <span className="text-secondary italic underline decoration-secondary/10">IQ.</span></h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
            "Don't seek the answer, seek the path." Our Socratic AI Mentor guide you toward conceptual mastery.
          </p>
        </div>
      </section>

      {/* Interface */}
      <div className="container mx-auto px-4 py-20 -mt-12 relative z-20">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-primary text-white p-12 relative">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Zap className="h-24 w-24 text-secondary" />
               </div>
               <CardTitle className="text-2xl flex items-center gap-3">
                 <HelpCircle className="h-6 w-6 text-secondary" /> Scholastic Inquiry Lab
               </CardTitle>
               <CardDescription className="text-white/50">Enter a complex problem or a concept you want to master.</CardDescription>
            </CardHeader>
            <CardContent className="p-12">
               <form onSubmit={handleAsk} className="flex flex-col md:flex-row gap-4">
                 <div className="relative flex-1">
                   <Input 
                     placeholder="e.g. How do I solve simultaneous equations using substitution?"
                     className="h-16 rounded-2xl bg-muted/30 border-none font-bold px-8 text-lg text-primary"
                     value={question}
                     onChange={(e) => setQuestion(e.target.value)}
                   />
                 </div>
                 <Button 
                   disabled={loading}
                   className="h-16 px-10 bg-primary text-white rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-all"
                 >
                   {loading ? <Loader2 className="animate-spin h-6 w-6" /> : <>Ignite Intelligence <Send className="ml-2 h-5 w-5 text-secondary" /></>}
                 </Button>
               </form>
               <div className="flex items-center gap-6 mt-8">
                  <div className="flex items-center gap-2 text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                     <Activity className="h-4 w-4" /> Neural Link: Online
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-black text-secondary uppercase tracking-widest">
                     <Target className="h-4 w-4" /> Socratic Engine: Active
                  </div>
               </div>
            </CardContent>
          </Card>

          {result && (
            <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Socratic Path */}
                <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden group">
                  <CardHeader className="bg-muted/30 p-8 border-b">
                    <CardTitle className="text-lg flex items-center gap-2 text-primary font-black uppercase tracking-tighter">
                      <Zap className="h-5 w-5 text-secondary" /> The Socratic Path
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-10 space-y-6">
                    <p className="text-sm leading-relaxed text-muted-foreground italic">"Answer these questions in your mind to find the solution..."</p>
                    <div className="p-6 bg-primary/5 rounded-2xl border-l-4 border-secondary font-headline text-lg text-primary leading-relaxed">
                      {result.socraticPath}
                    </div>
                  </CardContent>
                </Card>

                {/* Concept Explainer */}
                <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
                  <CardHeader className="bg-muted/30 p-8 border-b">
                    <CardTitle className="text-lg flex items-center gap-2 text-primary font-black uppercase tracking-tighter">
                      <BookOpen className="h-5 w-5 text-secondary" /> Concept Synthesis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-10">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {result.conceptExplainer}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Critical Thinking */}
              <Card className="border-none shadow-2xl rounded-[3rem] bg-primary text-white overflow-hidden p-12 relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                   <Target className="h-32 w-32" />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3">
                    <Lightbulb className="h-8 w-8 text-secondary" />
                    <h3 className="text-2xl font-headline font-bold">Drona's Final Challenge</h3>
                  </div>
                  <p className="text-xl font-light italic leading-relaxed text-white/80">
                    "{result.criticalThinkingPrompt}"
                  </p>
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full font-bold h-12 px-8">
                    Submit Challenge Response
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
