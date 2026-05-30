
import { FeedbackTool } from "@/components/results/FeedbackTool"
import { Award, Search } from "lucide-react"

export default function ResultsPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Header */}
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <Award className="h-16 w-16 text-secondary mx-auto mb-6" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">Results & Analytics</h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            View national rankings, download merit certificates, and get AI-powered insights into your academic performance.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 -mt-10">
        <FeedbackTool />
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-border p-12 text-center">
           <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
           <h3 className="font-headline text-2xl font-bold mb-2">Manual Result Lookup</h3>
           <p className="text-muted-foreground mb-8">Have your registration number ready? Check your detailed marksheet below.</p>
           <div className="max-w-md mx-auto flex gap-2">
              <input 
                type="text" 
                placeholder="Enter Roll Number / Registration ID" 
                className="flex-1 bg-muted/50 border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="bg-primary text-white font-bold px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">Search</button>
           </div>
        </div>
      </section>
    </div>
  )
}
