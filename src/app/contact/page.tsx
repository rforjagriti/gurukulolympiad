
"use client"

import * as React from "react"
import { Mail, Phone, MapPin, Send, Clock, Facebook, Twitter, Instagram, Linkedin, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export default function ContactPage() {
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. We will get back to you within 24 hours.",
      })
      const target = e.target as HTMLFormElement
      target.reset()
    }, 1500)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 11 2345 6789", "+91 98765 43210"],
      color: "text-blue-600"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@gurukulolympiad.edu.in", "support@gurukul.edu"],
      color: "text-red-500"
    },
    {
      icon: MapPin,
      title: "Office",
      details: ["123 Knowledge Park, Education Hub", "New Delhi, 110001, India"],
      color: "text-green-600"
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sunday: Closed"],
      color: "text-orange-500"
    }
  ]

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <Mail className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-headline text-5xl font-bold mb-6">Get In <span className="text-secondary italic">Touch</span></h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Have questions about registrations, results, or partnership? Our team is here to assist you every step of the way.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Details Grid */}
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

              <Card className="border-none shadow-sm bg-secondary text-secondary-foreground">
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold mb-4">Follow Our Journey</h4>
                  <p className="text-sm opacity-80 mb-6">Stay updated with the latest exam announcements and merit lists.</p>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/40 transition-colors">
                      <Facebook className="h-5 w-5" />
                    </div>
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/40 transition-colors">
                      <Twitter className="h-5 w-5" />
                    </div>
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/40 transition-colors">
                      <Instagram className="h-5 w-5" />
                    </div>
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/40 transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
                <div className="bg-primary p-10 text-white">
                  <h2 className="font-headline text-3xl font-bold">Send us a Message</h2>
                  <p className="text-white/60 text-sm mt-2">Fill out the form below and we'll reply as soon as possible.</p>
                </div>
                <CardContent className="p-10 bg-white">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="John Doe" required className="bg-muted/30 border-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="john@example.com" required className="bg-muted/30 border-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" placeholder="+91 00000 00000" className="bg-muted/30 border-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" placeholder="Registration Query" className="bg-muted/30 border-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Your Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="How can we help you?" 
                        className="min-h-[150px] bg-muted/30 border-none resize-none"
                        required 
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full md:w-auto bg-primary text-white h-14 px-12 rounded-full font-bold text-lg hover:shadow-lg transition-all"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> 
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <Send className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-20 container mx-auto px-4">
        <div className="h-[450px] w-full rounded-[3rem] bg-muted relative overflow-hidden shadow-inner border-8 border-white">
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground flex-col gap-4">
            <MapPin className="h-12 w-12 opacity-20" />
            <p className="font-medium">Interactive Map View</p>
            <p className="text-xs">123 Knowledge Park, New Delhi, India</p>
          </div>
          {/* In a real app, you'd embed a Google Map iframe or component here */}
          <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        </div>
      </section>
    </div>
  )
}
