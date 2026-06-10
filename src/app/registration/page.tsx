"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { School, User, ClipboardList, ShieldCheck, Crown, Star, CheckCircle2, Loader2, Database, Activity, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { trackEvent } from '@/lib/analytics'
import { PaymentGateway } from "@/components/registration/PaymentGateway"

export default function RegistrationPage() {
  const db = useFirestore()
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)
  const [formData, setFormData] = React.useState({
    fullName: "",
    grade: "",
    schoolName: "",
    meritId: "",
    domains: [] as string[]
  })

  // Payment State
  const [paymentOpen, setPaymentOpen] = React.useState(false)
  const [selectedTier, setSelectedTier] = React.useState<{ name: string, price: number } | null>(null)

  const toggleDomain = (domain: string) => {
    setFormData(prev => ({
      ...prev,
      domains: prev.domains.includes(domain) 
        ? prev.domains.filter(d => d !== domain)
        : [...prev.domains, domain]
    }))
  }

  const handleInitiatePayment = (tierName: string, price: number) => {
    if (!formData.fullName || !formData.grade || !formData.schoolName) {
      toast({ 
        title: "Validation Error", 
        description: "Please complete all profile fields before proceeding to payment.", 
        variant: "destructive" 
      })
      return
    }
    setSelectedTier({ name: tierName, price })
    setPaymentOpen(true)
  }

  const handlePaymentSuccess = async (transactionId: string) => {
    setPaymentOpen(false)
    if (!db || !selectedTier) return

    setLoading(true)
    const registrationRef = collection(db, "registrations")
    const data = {
      studentName: formData.fullName,
      grade: formData.grade,
      schoolName: formData.schoolName,
      meritId: formData.meritId,
      domains: formData.domains,
      tier: selectedTier.name,
      amount: selectedTier.price,
      cycle: "2026-27",
      status: "confirmed",
      paymentStatus: "paid",
      transactionId,
      timestamp: serverTimestamp(),
      platform: "Ajinkya_Standard_V2026",
      notification_target: "info@olympiadexam.com"
    }

    addDoc(registrationRef, data)
      .then(() => {
        trackEvent('registration_success_2026', { tier: selectedTier.name, amount: selectedTier.price })
        toast({
          title: "2026 Application Authenticated",
          description: `Enrollment Successful! Transaction ID: ${transactionId}. Your data is now in the National Merit Ledger.`,
        })
        setFormData({ fullName: "", grade: "", schoolName: "", meritId: "", domains: [] })
      })
      .catch((err) => {
        console.error("Firestore Error:", err);
        toast({
          title: "Ledger Submission Failed",
          description: "Payment was successful but Ledger sync failed. Please contact info@olympiadexam.com with your Transaction ID.",
          variant: "destructive"
        })
      })
      .finally(() => {
        setLoading(false)
        setSelectedTier(null)
      })
  }

  return (
    <div className="bg-[#F7F8FA] min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-secondary text-secondary-foreground font-black px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">National Enrollment Cycle 2026-27</Badge>
          <h1 className="font-headline text-5xl font-bold text-primary tracking-tight">Access the <span className="text-secondary italic">2026 Elite Standard.</span></h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Join the 2026-27 national registry of academic honor. Every entry is manually vetted by our Expert Jury at info@olympiadexam.com.</p>
          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-2 text-[9px] font-black uppercase text-emerald-600 tracking-tighter">
              <Database className="h-3 w-3" /> National Ledger: {db ? 'Connected' : 'Offline'}
            </div>
            <div className="flex items-center gap-2 text-[9px] font-black uppercase text-secondary tracking-tighter">
              <Activity className="h-3 w-3 animate-pulse" /> Ajinkya Pulse 2026: Active
            </div>
          </div>
        </div>

        <Tabs defaultValue="student" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-12 h-16 p-1 bg-white shadow-sm border rounded-2xl">
            <TabsTrigger value="student" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2 font-bold uppercase tracking-widest text-[10px]">
              <User className="h-4 w-4" /> 2026 Student Enrollment
            </TabsTrigger>
            <TabsTrigger value="school" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2 font-bold uppercase tracking-widest text-[10px]">
              <School className="h-4 w-4" /> 2026 Institutional Partnership
            </TabsTrigger>
          </TabsList>

          <TabsContent value="student">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <Card className="lg:col-span-7 border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
                <CardHeader className="bg-primary text-white p-10">
                  <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                    <ClipboardList className="h-6 w-6 text-secondary" /> National Application 2026
                  </CardTitle>
                  <CardDescription className="text-white/60">Secure your entry into the 2026-27 Ajinkya Merit Ledger. Data routed via info@olympiadexam.com.</CardDescription>
                </CardHeader>
                <CardContent className="p-10 bg-white">
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">Full Name</Label>
                        <Input 
                          placeholder="e.g. Rahul Singh" 
                          className="h-12 rounded-xl bg-muted/30 border-none font-bold" 
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">Class / Grade</Label>
                        <Select onValueChange={(v) => setFormData({...formData, grade: v})} value={formData.grade}>
                          <SelectTrigger className="h-12 rounded-xl bg-muted/30 border-none font-bold">
                            <SelectValue placeholder="Select Grade" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({length: 12}, (_, i) => (
                              <SelectItem key={i+1} value={(i+1).toString()}>Grade {i+1}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">School Name</Label>
                        <Input 
                          placeholder="Enter official school name" 
                          className="h-12 rounded-xl bg-muted/30 border-none font-bold" 
                          value={formData.schoolName}
                          onChange={(e) => setFormData({...formData, schoolName: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">National Merit ID (Optional)</Label>
                        <Input 
                          placeholder="If previously registered in 2025" 
                          className="h-12 rounded-xl bg-muted/30 border-none font-bold" 
                          value={formData.meritId}
                          onChange={(e) => setFormData({...formData, meritId: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="pt-6 border-t space-y-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary">Academic Domains 2026:</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {['Math', 'Science', 'English', 'Reasoning', 'Creative Arts'].map((item) => (
                          <div 
                            key={item} 
                            onClick={() => toggleDomain(item)}
                            className={`flex items-center gap-3 border p-4 rounded-2xl transition-all cursor-pointer group ${formData.domains.includes(item) ? 'bg-primary/5 border-primary shadow-inner' : 'hover:bg-muted'}`}
                          >
                            <div className={`h-4 w-4 rounded-full border ${formData.domains.includes(item) ? 'bg-primary border-primary shadow-lg shadow-primary/20' : 'border-primary group-hover:bg-primary/10'}`} />
                            <span className="text-xs font-bold text-primary">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>

              <div className="lg:col-span-5 space-y-6">
                <Card className="border-4 border-secondary shadow-2xl rounded-[2.5rem] bg-white overflow-hidden p-8 relative">
                  <div className="absolute top-0 right-0 p-4">
                    <Crown className="h-12 w-12 text-secondary/20" />
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground font-black mb-4">RECOMMENDED 2026</Badge>
                  <h3 className="text-3xl font-headline font-bold text-primary mb-2">Elite Scholar Tier 2026</h3>
                  <div className="text-4xl font-black text-primary mb-6">₹1,499 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                  <ul className="space-y-4 mb-8">
                    {["Ajinkya Merit DNA Report 2026", "Blockchain 2026 Certificate", "Physical Medal Shipment", "Expert Mentorship Access"].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs font-bold text-primary/80">
                        <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" /> {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    disabled={loading}
                    onClick={() => handleInitiatePayment("Elite", 1499)}
                    className="w-full h-16 bg-secondary text-secondary-foreground font-black rounded-2xl shadow-xl hover:scale-[1.02] transition-all"
                  >
                    {loading ? <Loader2 className="animate-spin h-6 w-6" /> : "Authenticate 2026 Elite Status"}
                  </Button>
                </Card>

                <Card className="border-none shadow-xl rounded-[2.5rem] bg-white p-8">
                  <h3 className="text-xl font-headline font-bold text-primary mb-2">Aspirant Tier 2026</h3>
                  <div className="text-2xl font-black text-primary mb-4">₹299 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                  <Button 
                    variant="outline" 
                    disabled={loading}
                    onClick={() => handleInitiatePayment("Aspirant", 299)}
                    className="w-full h-12 rounded-2xl font-bold border-primary/10 hover:bg-muted"
                  >
                    {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Choose 2026 Standard Enrollment"}
                  </Button>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="school">
             <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
              <CardHeader className="bg-primary text-white p-12 text-center">
                <div className="w-20 h-20 bg-secondary rounded-[2rem] flex items-center justify-center text-secondary-foreground mx-auto mb-6 shadow-2xl">
                  <School className="h-10 w-10" />
                </div>
                <CardTitle className="text-4xl font-headline font-bold mb-4">Institutional Merit Shield 2026</CardTitle>
                <CardDescription className="text-white/60 max-w-2xl mx-auto text-base">
                  Benchmark your institution against the 2026 national elite. Partner with the Ajinkya Standard to unlock institutional honor.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-12 bg-white">
                <div className="text-center p-12 border-2 border-dashed rounded-[3rem] space-y-6">
                   <p className="text-primary/70 text-lg font-medium italic">"2026 Institutional Partnership applications are manually vetted via info@olympiadexam.com."</p>
                   <div className="flex flex-col sm:flex-row justify-center gap-4">
                     <Button className="bg-primary text-white px-10 h-14 rounded-2xl font-black shadow-xl" asChild>
                       <a href="mailto:info@olympiadexam.com?subject=Institutional Partnership 2026 Request">Request Partnership Kit</a>
                     </Button>
                     <Button variant="outline" className="border-primary/20 text-primary h-14 px-10 rounded-2xl font-bold" asChild>
                       <a href="tel:+916399000437">Consult 2026 National Office</a>
                     </Button>
                   </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <PaymentGateway 
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        onSuccess={handlePaymentSuccess}
        amount={selectedTier?.price || 0}
        tier={selectedTier?.name || ""}
      />
    </div>
  )
}
