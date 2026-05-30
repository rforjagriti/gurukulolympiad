
"use client"

import * as React from "react"
import { School, UserCheck, Award, Medal, CheckCircle2 } from "lucide-react"

const stats = [
  { label: "Participating Schools", value: "500+", icon: School },
  { label: "Student Registrations", value: "50,000+", icon: UserCheck },
  { label: "Certificates Awarded", value: "45,000+", icon: Award },
  { label: "Medals Distributed", value: "2,500+", icon: Medal },
  { label: "Competitions Conducted", value: "120+", icon: CheckCircle2 },
]

export function ImpactCounters() {
  return (
    <section className="py-20 bg-primary text-primary-foreground overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10 text-center mb-12">
        <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Our National Impact</h2>
        <div className="w-24 h-1 bg-secondary mx-auto mb-6" />
        <p className="text-primary-foreground/70 max-w-2xl mx-auto">
          Providing a platform for young minds to showcase their excellence across India.
        </p>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-secondary transition-colors duration-300">
              <stat.icon className="h-10 w-10 text-secondary mb-4" />
              <div className="font-headline text-4xl font-bold mb-2 tabular-nums">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-primary-foreground/60 text-center font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
