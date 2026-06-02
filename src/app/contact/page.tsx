
"use client"

import * as React from "react"
import { Mail, Phone, MapPin, Send, Clock, Facebook, Twitter, Instagram, Linkedin, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from '@/firebase/error-emitter'
import { FirestorePermissionError } from '@/firebase/errors'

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
    if (!db) return
    
    setLoading(true)
    const messagesRef = collection(db, "contact_messages")
    const data = {
      ...formData,
      timestamp: serverTimestamp()
    }

    addDoc(messagesRef, data)
      .then(() => {
        toast({
          title: "Message Sent!",
          description: "Your inquiry has been logged in the National Merit Ledger. We will reply within 24 hours.",
        })
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: messagesRef.path,
          operation: 'create',
          requestResourceData: data,
        })
        errorEmitter.emit('permission-error', permissionError)
      })
      .finally(() => setLoading(false))
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 6399000437", "+91 9720057787"],
      color: "text-blue-600"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["rforjagriti@gmail.com"],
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
            Direct communication to the National Office at Bareilly. Every inquiry is manually vetted.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              {contactInfo.map((item, i) => (
                <Card key={i} className="border-none shadow-sm overflow-hidden group">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="p-3 bg-muted rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-2">{item.title}</h4>
                      {item.details.map((detail, idx) => (
                        <p key={idx} className="text-sm text-muted-foreground">{detail}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="lg:col-span-2">
              <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
                <div className="bg-primary p-10 text-white">
                  <h2 className="font-headline text-3xl font-bold">Send us a Message</h2>
                </div>
                <CardContent className="p-10 bg-white">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input 
                          placeholder="John Doe" 
                          required 
                          className="bg-muted/30 border-none"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Email Address</Label>
                        <Input 
                          type="email" 
                          placeholder="john@example.com" 
                          required 
                          className="bg-muted/30 border-none"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Your Message</Label>
                      <Textarea 
                        placeholder="How can we help you?" 
                        className="min-h-[150px] bg-muted/30 border-none resize-none"
                        required 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-primary text-white h-14 rounded-full font-bold text-lg"
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <>Send Message <Send className="ml-2 h-5 w-5" /></>}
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
