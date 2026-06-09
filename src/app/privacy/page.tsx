
import { ShieldCheck, Lock, Eye, FileText } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-border">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-primary/5 rounded-2xl text-primary">
              <ShieldCheck className="h-10 w-10" />
            </div>
            <h1 className="font-headline text-4xl font-bold text-primary">Privacy Policy 2026</h1>
          </div>

          <div className="prose prose-slate max-w-none space-y-8 text-muted-foreground leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <Eye className="h-5 w-5 text-secondary" /> Data Collection 2026
              </h2>
              <p>
                At Gurukul Olympiad, we adhere to the <strong>Ajinkya Standard of Security 2026</strong>. We collect essential information such as student names, grades, and school details solely for the purpose of national benchmarking and merit verification.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <Lock className="h-5 w-5 text-secondary" /> AES-256 Encryption
              </h2>
              <p>
                Every piece of data stored in our <strong>National Merit Ledger</strong> is protected by enterprise-grade AES-256 encryption. We do not share student data with third-party marketing agencies. Your child's intellectual DNA is safe with us in 2026.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <FileText className="h-5 w-5 text-secondary" /> Usage Rights
              </h2>
              <p>
                By registering for the 2026-27 cycle, parents consent to the use of student performance data for generating personalized psychometric reports. Results may be published on our national leaderboard to celebrate academic excellence.
              </p>
            </section>

            <div className="pt-10 border-t">
              <p className="text-xs italic">
                Last Updated: June 2026. Authorized by the Rahul & Aurora Foundation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
