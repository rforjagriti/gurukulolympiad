
import Link from "next/link"
import { Trophy, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 no-print">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Trophy className="h-8 w-8 text-secondary" />
              <div className="flex flex-col">
                <span className="font-headline text-2xl font-bold leading-none">GURUKUL</span>
                <span className="font-headline text-sm font-semibold text-secondary uppercase tracking-[0.2em]">Olympiad Hub</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Established in 2023, Gurukul Olympiad is dedicated to fostering excellence through competitive learning and academic recognition.
            </p>
            <div className="flex gap-4">
              <Facebook className="h-5 w-5 hover:text-secondary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 hover:text-secondary cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 hover:text-secondary cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 hover:text-secondary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline text-lg font-bold mb-6 text-secondary">Framework</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link href="/olympiads" className="hover:text-secondary transition-colors">Academic Olympiads</Link></li>
              <li><Link href="/syllabus" className="hover:text-secondary transition-colors">Curriculum Framework</Link></li>
              <li><Link href="/resources" className="hover:text-secondary transition-colors">Resource Hub</Link></li>
              <li><Link href="/creative" className="hover:text-secondary transition-colors">Creative Competitions</Link></li>
              <li><Link href="/awards" className="hover:text-secondary transition-colors">Awards & Recognition</Link></li>
              <li><Link href="/results" className="hover:text-secondary transition-colors">Results & Merit</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-headline text-lg font-bold mb-6 text-secondary">Contact Us</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span>125, Vikas Nagar, near Swastik hospital, Bareilly, UP, 243001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span>+91 6399000437 / +91 9720057787</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span>rforjagriti@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-headline text-lg font-bold mb-6 text-secondary">Stay Updated</h4>
            <p className="text-sm text-primary-foreground/70 mb-4">
              Get the latest updates on exam dates and results.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary w-full"
              />
              <button className="bg-secondary text-secondary-foreground font-bold px-4 py-2 rounded-md hover:bg-secondary/90 transition-colors">Join</button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Gurukul Olympiad Hub. Serving students and schools since 2023.</p>
          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest font-black text-white/20">
             <Heart className="h-3 w-3 text-secondary fill-secondary" /> Built with Rahul & Aurora Foundation
          </div>
          <p className="mt-2 flex justify-center gap-6">
            <Link href="/privacy" className="hover:text-secondary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-secondary">Terms & Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
