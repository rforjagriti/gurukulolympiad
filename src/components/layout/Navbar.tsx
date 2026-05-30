
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Menu, X, Trophy, GraduationCap, Award, Search, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Olympiads", href: "/olympiads" },
  { name: "Syllabus", href: "/syllabus" },
  { name: "Creative", href: "/creative" },
  { name: "Awards", href: "/awards" },
  { name: "Results", href: "/results" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded-lg text-primary-foreground group-hover:scale-110 transition-transform">
                <Trophy className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-xl font-bold leading-none tracking-tight">GURUKUL</span>
                <span className="font-headline text-sm font-semibold text-secondary leading-none uppercase tracking-widest">Olympiad Hub</span>
              </div>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === link.href ? "text-primary font-bold border-b-2 border-primary pb-1" : "text-muted-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/registration">Register</Link>
            </Button>
            <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground" asChild>
              <Link href="/results">Check Result</Link>
            </Button>
          </div>

          <button
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-background border-b px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "block text-base font-medium p-2 rounded-md hover:bg-muted",
                pathname === link.href ? "text-primary bg-muted" : "text-muted-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <Button variant="outline" size="lg" className="w-full" asChild>
              <Link href="/registration" onClick={() => setIsOpen(false)}>Register</Link>
            </Button>
            <Button size="lg" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
              <Link href="/results" onClick={() => setIsOpen(false)}>Check Result</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
