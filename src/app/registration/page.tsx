
"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { School, User, ClipboardList, ShieldCheck, Crown, Star, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function RegistrationPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-secondary text-secondary-foreground font-black px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">National Enrollment Cycle 2025-26</Badge>
          <h1 className="font-headline text-5xl font-bold text-primary tracking-tight">Access the <span className="text-secondary italic">Elite Standard.</span></h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Join the national registry of academic honor. Select your participation tier below.</p>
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
              {/* Registration Form */}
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
                        <Input placeholder="e.g. Rahul Singh" className="h-12 rounded-xl bg-muted/30 border-none" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">Class / Grade</Label>
                        <Select>
                          <SelectTrigger className="h-12 rounded-xl bg-muted/30 border-none">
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
                        <Input placeholder="Enter official school name" className="h-12 rounded-xl bg-muted/30 border-none" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">National Merit ID (Optional)</Label>
                        <Input placeholder="If previously registered" className="h-12 rounded-xl bg-muted/30 border-none" />
                      </div>
                    </div>
                    <div className="pt-6 border-t space-y-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary">Academic Domains:</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {['Math', 'Science', 'English', 'Reasoning', 'Creative Arts'].map((item) => (
                          <div key={item} className="flex items-center gap-3 border p-4 rounded-2xl hover:bg-muted transition-all cursor-pointer group">
                            <div className="h-4 w-4 rounded-full border border-primary group-hover:bg-primary transition-colors" />
                            <span className="text-xs font-bold text-primary">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full bg-primary text-white h-14 rounded-2xl font-black text-lg shadow-xl hover:-translate-y-1 transition-all">Submit Preliminary Application</Button>
                  </form>
                </CardContent>
              </Card>

              {/* Tier Selection - REVENUE PILLAR */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="border-4 border-secondary shadow-2xl rounded-[2.5rem] bg-white overflow-hidden p-8 relative">
                  <div className="absolute top-0 right-0 p-4">
                    <Crown className="h-12 w-12 text-secondary/20" />
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground font-black mb-4">RECOMENDED</Badge>
                  <h3 className="text-3xl font-headline font-bold text-primary mb-2">Elite Scholar Tier</h3>
                  <div className="text-4xl font-black text-primary mb-6">₹1,499 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                  <ul className="space-y-4 mb-8">
                    {[
                      "Ajinkya Merit DNA Report (Psychometric)",
                      "Blockchain-Verified Certificate",
                      "National Merit Medal (Physical Shipment)",
                      "Professor-Scholar Mentorship Access",
                      "Priority Scholarship Screening"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs font-bold text-primary/80">
                        <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" /> {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full h-14 bg-secondary text-secondary-foreground font-black rounded-2xl shadow-lg">Choose Elite Standard</Button>
                </Card>

                <Card className="border-none shadow-xl rounded-[2.5rem] bg-white p-8">
                  <h3 className="text-xl font-headline font-bold text-primary mb-2">Aspirant Tier</h3>
                  <div className="text-2xl font-black text-primary mb-4">₹299 <span className="text-xs text-muted-foreground font-normal">/ Cycle</span></div>
                  <ul className="space-y-2 mb-6">
                    {[
                      "Standard Merit Dashboard",
                      "Digital Participation Certificate",
                      "National Performance Rank"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="h-3 w-3 text-primary/20" /> {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full h-12 rounded-2xl font-bold border-primary/10">Choose Standard</Button>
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
                  Transform your institution into a National Academic Powerhouse. Partner schools gain access to global benchmarking and institutional awards.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-12 bg-white">
                <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">Official School Name</Label>
                      <Input placeholder="e.g. St. Xavier's Academy" className="h-12 rounded-xl bg-muted/30 border-none" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">Coordinator / Principal Name</Label>
                      <Input placeholder="Point of contact" className="h-12 rounded-xl bg-muted/30 border-none" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-primary/50">Institutional Email</Label>
                      <Input type="email" placeholder="admin@school.edu" className="h-12 rounded-xl bg-muted/30 border-none" />
                    </div>
                  </div>
                  <div className="space-y-6 p-8 bg-primary/5 rounded-[2.5rem] border border-dashed border-primary/20">
                     <h4 className="font-bold text-primary flex items-center gap-2"><Star className="h-5 w-5 text-secondary fill-secondary" /> Partner Advantages</h4>
                     <ul className="space-y-3">
                        {["Institutional Brilliance Pulse Map", "Annual Merit Shield Trophy", "National Ranking Certification"].map((item, i) => (
                          <li key={i} className="text-xs font-bold text-primary/70 flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-secondary" /> {item}
                          </li>
                        ))}
                     </ul>
                     <Button className="w-full h-12 bg-primary text-white font-black rounded-xl shadow-lg">Request Partnership Kit</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-20 p-10 bg-white rounded-[3rem] border border-border flex flex-col md:flex-row items-center gap-10 shadow-sm">
           <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center text-primary shrink-0">
              <ShieldCheck className="h-10 w-10 text-secondary" />
           </div>
           <div>
              <p className="text-2xl font-headline font-bold text-primary mb-2">Authenticated National Gateway</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every registration is manually verified by the Ajinkya Expert Panel to ensure the highest standard of scholastic integrity. Your data is protected by AES-256 encryption on the National Ledger.
              </p>
           </div>
        </div>
      </div>
    </div>
  )
}
