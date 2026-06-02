
import { Gavel, Scale, AlertCircle } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-border">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-primary/5 rounded-2xl text-primary">
              <Gavel className="h-10 w-10" />
            </div>
            <h1 className="font-headline text-4xl font-bold text-primary">Terms of Service</h1>
          </div>

          <div className="prose prose-slate max-w-none space-y-8 text-muted-foreground leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <Scale className="h-5 w-5 text-secondary" /> Enrollment Agreement
              </h2>
              <p>
                Registration for the Gurukul Olympiad cycle is binding. The <strong>Ajinkya Standard</strong> ensures that once a Merit ID is issued, it becomes a permanent part of our national academic registry.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-secondary" /> Exam Integrity
              </h2>
              <p>
                Gurukul Olympiad maintains a zero-tolerance policy towards academic dishonesty. Any attempt to manipulate result data will lead to immediate disqualification and permanent removal from the National Merit Ledger.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <Gavel className="h-5 w-5 text-secondary" /> Refund Policy
              </h2>
              <p>
                Due to the manual vetting process by our National Expert Jury and the immediate allocation of scholarship funds, registration fees are non-refundable once the Aspirant or Elite cycle has commenced.
              </p>
            </section>

            <div className="pt-10 border-t">
              <p className="text-xs italic">
                Governed by the academic standards of Bareilly Educational Hub.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
