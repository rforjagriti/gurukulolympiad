"use client"

import * as React from "react"
import { Mail, Phone, MapPin, Send, Clock, Facebook, Twitter, Instagram, Linkedin, Loader2, Database, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { trackEvent } from '@/lib/analytics'

export default function ContactPage() {
  const db = useFirestore()
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!db) {
      toast({ 
        title: "National Ledger Offline", 
        description: "Checking secure link to Ajinkya Standard. Please verify Firestore is active in the console.", 
        variant: "destructive" 
      })
      return
    }
    
    setLoading(true)
    const messagesRef = collection(db, "contact_messages")
    const data = {
      ...formData,
      timestamp: serverTimestamp(),
      source: "Web_Portal_V1",
      official_forward: "info@olympiadexam.com"
    }

    addDoc(messagesRef, data)
      .then(() => {
        trackEvent('contact_form_submit', { subject: formData.subject })
        toast({
          title: "Inquiry Logged",
          description: "Your message has been authenticated and logged in the National Merit Ledger. A copy has been forwarded to info@olympiadexam.com.",
        })
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      })
      .catch((err) => {
        console.error("Submission Error:", err);
        toast({
          title: "Inquiry Error",
          description: "Security Handshake Failed. Ensure Firestore Rules allow public create for 'contact_messages' collection.",
          variant: "destructive"
        })
      })
      .finally(() => setLoading(false))
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 6399000437", "+91 9720577877"],
      color: "text-blue-600"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@olympiadexam.com"],
      color: "text-red-500"
    },
    {
      icon: MapPin,
      title: "National Office",
      details: ["125, Vikas Nagar, near Swastik hospital", "Bareilly, UP, 243001, India"],
      color: "text-green-600"
    }
  ]

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <Mail className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-headline text-5xl font-bold mb-6">Get In <span className="text-secondary italic">Touch</span></h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Direct communication to the National Office. Every inquiry is manually vetted and recorded in the Merit Ledger.
          </p>
          <div className="flex items-center justify-center gap-6 pt-8">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-400">
               <Database className="h-4 w-4" /> Ledger Status: {db ? 'Active' : 'Syncing'}
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-secondary">
               <Activity className="h-4 w-4 animate-pulse" /> Expert Sync: Online
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 -mt-12 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              {contactInfo.map((item, i) => (
                <Card key={i} className="border-none shadow-sm overflow-hidden group hover:shadow-xl transition-all">
                  <CardContent className="p-8 flex items-start gap-5">
                    <div className="p-4 bg-muted rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-2 text-lg">{item.title}</h4>
                      {item.details.map((detail, idx) => (
                        <p key={idx} className="text-sm text-muted-foreground font-medium">{detail}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="lg:col-span-2">
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
                <div className="bg-primary p-12 text-white">
                  <h2 className="font-headline text-3xl font-bold">Send us a Message</h2>
                  <p className="text-white/50 text-sm mt-2 font-light">Your request will be manually reviewed by our National Jury Panel.</p>
                </div>
                <CardContent className="p-12 bg-white">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/40 ml-1">Full Name</Label>
                        <Input 
                          placeholder="e.g. John Doe" 
                          required 
                          className="h-12 rounded-xl bg-muted/30 border-none font-bold"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/40 ml-1">Email Address</Label>
                        <Input 
                          type="email" 
                          placeholder="john@example.com" 
                          required 
                          className="h-12 rounded-xl bg-muted/30 border-none font-bold"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/40 ml-1">Phone Number</Label>
                        <Input 
                          placeholder="+91 XXXXX XXXXX" 
                          className="h-12 rounded-xl bg-muted/30 border-none font-bold"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-primary/40 ml-1">Subject</Label>
                        <Input 
                          placeholder="e.g. School Partnership" 
                          className="h-12 rounded-xl bg-muted/30 border-none font-bold"
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-primary/40 ml-1">Your Message</Label>
                      <Textarea 
                        placeholder="How can our National Expert Jury help you today?" 
                        className="min-h-[180px] bg-muted/30 border-none resize-none rounded-2xl p-6 font-medium"
                        required 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-primary text-white h-16 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:-translate-y-1 transition-transform"
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : <>Send Authenticated Message <Send className="ml-2 h-5 w-5 text-secondary" /></>}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
