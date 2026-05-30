"use client"

import * as React from "react"
import { generateOlympiadFeedback, type OlympiadFeedbackOutput } from "@/ai/flows/generate-olympiad-feedback"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Loader2, BrainCircuit, Sparkles, Award, Lightbulb } from "lucide-react"

export function FeedbackTool() {
  const [studentName, setStudentName] = React.useState("")
  const [score, setScore] = React.useState("85")
  const [loading, setLoading] = React.useState(false)
  const [feedback, setFeedback] = React.useState<OlympiadFeedbackOutput | null>(null)

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!studentName) return
    
    setLoading(true)
    try {
      const result = await generateOlympiadFeedback({
        studentName,
        olympiadName: "Mathematics Olympiad",
        examDate: new Date().toISOString().split('T')[0],
        score: parseInt(score),
        maxScore: 100,
        percentageScore: parseInt(score),
        correctAnswers: Math.floor(parseInt(score) / 4),
        incorrectAnswers: 5,
        unattemptedQuestions: 5,
        topicPerformance: [
          { topic: "Algebra", score: 20, maxScore: 25 },
          { topic: "Geometry", score: 15, maxScore: 25 },
          { topic: "Arithmetic", score: 25, maxScore: 25 },
          { topic: "Trigonometry", score: 25, maxScore: 25 },
        ],
        difficultyPerformance: {
          easy: { correct: 10, total: 10 },
          medium: { correct: 15, total: 20 },
          hard: { correct: 5, total: 10 }
        }
      })
      setFeedback(result)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <Card className="border-2 border-secondary/20 shadow-xl overflow-hidden">
        <CardHeader className="bg-primary text-white py-8">
          <div className="flex items-center gap-3 mb-2">
            <BrainCircuit className="h-8 w-8 text-secondary" />
            <CardTitle className="text-2xl font-headline">Ajinkya Performance DNA</CardTitle>
          </div>
          <CardDescription className="text-white/70">
            Get personalized academic reasoning and manual study tips benchmarked by the Ajinkya Standard.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div className="space-y-2">
              <Label htmlFor="name">Student Name</Label>
              <Input 
                id="name" 
                placeholder="Enter full name" 
                value={studentName} 
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="score">Total Score (0-100)</Label>
              <Input 
                id="score" 
                type="number" 
                value={score} 
                onChange={(e) => setScore(e.target.value)}
                min="0"
                max="100"
              />
            </div>
            <Button 
              type="submit" 
              className="bg-primary text-white h-11" 
              disabled={loading}
            >
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : "Generate Expert DNA"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {feedback && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="border-none shadow-md bg-white">
            <CardHeader className="border-b bg-muted/30">
              <CardTitle className="text-lg flex items-center gap-2 text-primary font-bold">
                <Sparkles className="h-5 w-5 text-secondary" /> Expert Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">{feedback.overallSummary}</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-white">
            <CardHeader className="border-b bg-muted/30">
              <CardTitle className="text-lg flex items-center gap-2 text-primary font-bold">
                <Award className="h-5 w-5 text-secondary" /> Manual Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-2">
                {feedback.strengths.map((s, i) => (
                  <li key={i} className="text-sm flex items-start gap-2 text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-1.5 shrink-0" /> {s}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="md:col-span-2 border-none shadow-md bg-primary text-white">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-lg flex items-center gap-2 font-bold">
                <Lightbulb className="h-5 w-5 text-secondary" /> Ajinkya Strategic Roadmap
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-sm leading-relaxed italic text-white/90 mb-6">{feedback.personalizedStudyTips}</p>
              <div className="p-4 bg-white/10 rounded-lg border border-white/10">
                <p className="text-sm font-medium text-secondary italic">Scholastic Message: {feedback.encouragementMessage}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}