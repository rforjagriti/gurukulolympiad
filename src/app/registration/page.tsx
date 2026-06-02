"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { School, User, ClipboardList, ShieldCheck, Crown, Star, CheckCircle2, Loader2, Database } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { errorEmitter } from '@/firebase/error-emitter'
import { FirestorePermissionError } from '@/firebase/errors'
import { trackEvent } from '@/lib/analytics'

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

  const toggleDomain = (domain: string) => {
    setFormData(prev => ({
      ...prev,
      domains: prev.domains.includes(domain) 
        ? prev.domains.filter(d => d !== domain)
        : [...prev.domains, domain]
    }))
  }

  const handleSubmit = async (e: React.FormEvent, tier: string) => {
    e.preventDefault()
    if (!db) {
      toast({ title: "System Offline", description: "Ajinkya Standard is initializing. Please wait.", variant: "destructive" })
      return
    }
    if (!formData.fullName || !formData.grade) {
      toast({ title: "Incomplete Form", description: "Please fill all required fields for the National Ledger.", variant: "destructive" })
      return
    }

    setLoading(true)
    const registrationRef = collection(db, "registrations")
    const data = {
      ...formData,
      tier,
      status: "pending",
      timestamp: serverTimestamp(),
      platform: "Ajinkya_V1"
    }

    addDoc(registrationRef, data)
      .then(() => {
        trackEvent('registration_success', { tier })
        toast({
          title: "Entry Authenticated",
          description: `Your application for the ${tier} cycle has been recorded in the National Ledger.`,
        })
        setFormData({ fullName: "", grade: "", schoolName: "", meritId: "", domains: [] })
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: registrationRef.path,
          operation: 'create',
          requestResourceData: data,
        })
        errorEmitter.emit('permission-error', permissionError)
      })
      .finally(() => setLoading(false))
  }

  return (
    <div className="bg-[#F7F8FA] min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-secondary text-secondary-foreground font-black px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">National Enrollment Cycle 2025-26</Badge>
          <h1 className="font-headline text-5xl font-bold text-primary tracking-tight">Access the <span className="text-secondary italic">Elite Standard.</span></h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Join the national registry of academic honor. Every entry is manually vetted by our Expert Jury.</p>
          <div className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-emerald-600 tracking-tighter pt-2">
            <Database className="h-3 w-3" /> National Merit Ledger: Connected & Live
          </div>
        </div>

        <Tabs defaultValue="student" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-12 h-16 p-1 bg-white shadow-sm border rounded-2xl">
            <TabsTrigger value="student" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2 font-bold uppercase tracking-widest text-[10px]">
              <User className="h-4 w-4" /> Student Enrollment
            </TabsTrigger>
            <TabsTrigger value="school" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2 font-bold uppercase tracking-widest text-[10px]">
              <School className="h-4 w-4" /> Institutional Partnership
            </TabsTrigger>
          </TabsList>

          <TabsContent value="student">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <Card className="lg:col-span-7 border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
                <CardHeader className="bg-primary text-white p-10">
                  <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                    <ClipboardList className="h-6 w-6 text-secondary" /> National Application
                  </CardTitle>
                  <CardDescription className="text-white/60">Secure your entry into the Ajinkya Merit Ledger.</CardDescription>
                </CardHeader>
                <CardContent className="p-10 bg-white">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">Full Name</Label>
                        <Input 
                          placeholder="e.g. Rahul Singh" 
                          className="h-12 rounded-xl bg-muted/30 border-none" 
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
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
                          className="h-12 rounded-xl bg-muted/30 border-none" 
                          value={formData.schoolName}
                          onChange={(e) => setFormData({...formData, schoolName: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">National Merit ID (Optional)</Label>
                        <Input 
                          placeholder="If previously registered" 
                          className="h-12 rounded-xl bg-muted/30 border-none" 
                          value={formData.meritId}
                          onChange={(e) => setFormData({...formData, meritId: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="pt-6 border-t space-y-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary">Academic Domains:</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {['Math', 'Science', 'English', 'Reasoning', 'Creative Arts'].map((item) => (
                          <div 
                            key={item} 
                            onClick={() => toggleDomain(item)}
                            className={`flex items-center gap-3 border p-4 rounded-2xl transition-all cursor-pointer group ${formData.domains.includes(item) ? 'bg-primary/5 border-primary shadow-inner' : 'hover:bg-muted'}`}
                          >
                            <div className={`h-4 w-4 rounded-full border ${formData.domains.includes(item) ? 'bg-primary border-primary' : 'border-primary group-hover:bg-primary/20'}`} />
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
                  <Badge className="bg-secondary text-secondary-foreground font-black mb-4">RECOMMENDED</Badge>
                  <h3 className="text-3xl font-headline font-bold text-primary mb-2">Elite Scholar Tier</h3>
                  <div className="text-4xl font-black text-primary mb-6">₹1,499 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                  <ul className="space-y-4 mb-8">
                    {["Ajinkya Merit DNA Report", "Blockchain Certificate", "Physical Medal Shipment", "Expert Mentorship Access"].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs font-bold text-primary/80">
                        <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" /> {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    disabled={loading}
                    onClick={(e) => handleSubmit(e, "Elite")}
                    className="w-full h-14 bg-secondary text-secondary-foreground font-black rounded-2xl shadow-lg hover:scale-105 transition-all"
                  >
                    {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Choose Elite Standard"}
                  </Button>
                </Card>

                <Card className="border-none shadow-xl rounded-[2.5rem] bg-white p-8">
                  <h3 className="text-xl font-headline font-bold text-primary mb-2">Aspirant Tier</h3>
                  <div className="text-2xl font-black text-primary mb-4">₹299 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                  <Button 
                    variant="outline" 
                    disabled={loading}
                    onClick={(e) => handleSubmit(e, "Aspirant")}
                    className="w-full h-12 rounded-2xl font-bold border-primary/10 hover:bg-muted"
                  >
                    {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Choose Standard"}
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
                <CardTitle className="text-4xl font-headline font-bold mb-4">Institutional Merit Shield</CardTitle>
                <CardDescription className="text-white/60 max-w-2xl mx-auto">
                  Transform your institution into a National Academic Powerhouse.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-12 bg-white">
                <div className="text-center p-8 border border-dashed rounded-3xl">
                   <p className="text-muted-foreground mb-4 font-medium italic">"National Partnership requests are handled manually by the Expert Jury."</p>
                   <Button className="bg-primary text-white px-10 h-12 rounded-full font-bold">Request Partner Kit via Official Email</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
