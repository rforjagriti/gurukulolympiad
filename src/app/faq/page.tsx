
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HelpCircle, MessageCircle, FileQuestion, BookOpen, Award, ShieldCheck } from "lucide-react"
import { JsonLd } from "@/components/SEO/JsonLd";

const faqData = [
  {
    category: "General Information",
    icon: FileQuestion,
    items: [
      {
        q: "What is Gurukul Olympiad?",
        a: "Gurukul Olympiad is a national-level excellence platform established in 2023. We conduct academic and creative competitions for students from classes 1 to 12 to identify and nurture young talent across India."
      },
      {
        q: "Who can participate in the Olympiads?",
        a: "Any student currently enrolled in classes 1 to 12 in any recognized school (CBSE, ICSE, State Board, or International) is eligible to participate."
      }
    ]
  },
  {
    category: "Registration & Fees",
    icon: ShieldCheck,
    items: [
      {
        q: "How can I register for an Olympiad?",
        a: "Students can register individually through our 'Student Registration' portal or through their respective schools. Schools can also register as a partner institute to host exams for their students."
      },
      {
        q: "What is the registration fee?",
        a: "The standard registration fee for most academic Olympiads is ₹299 for the Aspirant Cycle. Creative competitions may have different fee structures. Please check the registration portal for the latest details."
      }
    ]
  },
  {
    category: "Exam Pattern & Syllabus",
    icon: BookOpen,
    items: [
      {
        q: "What is the format of the examination?",
        a: "All academic Olympiads consist of Multiple Choice Questions (MCQs). The number of questions varies by grade (usually 35-50 questions) to be solved within 60 minutes. There is no negative marking for most levels."
      },
      {
        q: "What is the syllabus for the exams?",
        a: "The syllabus is primarily based on the curriculum prescribed by CBSE, ICSE, and various State Boards for the respective classes. Detailed syllabus PDFs are available on the 'Syllabus' page."
      }
    ]
  },
  {
    category: "Results & Awards",
    icon: Award,
    items: [
      {
        q: "When and where are the results announced?",
        a: "Results are typically announced 4-6 weeks after the examination date. You can check your result by entering your Roll Number on our 'Results' page."
      },
      {
        q: "What kind of awards can students win?",
        a: "Top performers receive Gold, Silver, and Bronze medals along with Merit Certificates. Every participant receives a Participation Certificate. We also offer scholarships worth up to ₹25 Lakhs for national toppers."
      },
      {
        q: "How does the Ajinkya Performance DNA work?",
        a: "Our Ajinkya Standard engine analyzes your exam data (score, topic-wise performance, and difficulty handling) to generate a personalized psychometric report and highlight your unique scholastic strengths."
      }
    ]
  }
]

export default function FAQPage() {
  const schemaFaqs = faqData.flatMap(section => 
    section.items.map(item => ({
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        "text": item.a
      }
    }))
  );

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <JsonLd type="FAQPage" data={{ mainEntity: schemaFaqs }} />
      
      {/* Hero Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <HelpCircle className="h-96 w-96" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-headline text-5xl font-bold mb-6">Frequently Asked <span className="text-secondary italic">Questions</span></h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about Gurukul Olympiad's programs, registrations, and recognition systems.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-12">
            {faqData.map((section, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] p-8 shadow-sm border border-border overflow-hidden">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-primary/5 rounded-2xl text-primary">
                    <section.icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary font-headline">{section.category}</h2>
                </div>
                
                <Accordion type="single" collapsible className="w-full">
                  {section.items.map((item, itemIdx) => (
                    <AccordionItem key={itemIdx} value={`item-${idx}-${itemIdx}`} className="border-b last:border-0">
                      <AccordionTrigger className="text-left text-primary font-bold hover:no-underline py-5 text-lg">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>

          {/* Contact Support CTA */}
          <div className="mt-16 bg-secondary p-12 rounded-[3rem] text-secondary-foreground flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2">
              <h3 className="text-3xl font-bold font-headline">Still have questions?</h3>
              <p className="opacity-80">Our dedicated support team is here to help you navigate your journey.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-3 bg-white/20 px-6 py-4 rounded-2xl backdrop-blur-sm border border-white/30">
                <MessageCircle className="h-6 w-6" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Live Chat</p>
                  <p className="font-bold text-lg">Chat with Support</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/20 px-6 py-4 rounded-2xl backdrop-blur-sm border border-white/30">
                <ShieldCheck className="h-6 w-6" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Official Email</p>
                  <p className="font-bold text-lg">rforjagriti@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
