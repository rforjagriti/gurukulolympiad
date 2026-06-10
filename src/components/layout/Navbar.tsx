
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Menu, X, Trophy, User, LogOut, Layout, Users2, ShieldCheck, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUser, useAuth } from "@/firebase"
import { signOut } from "firebase/auth"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Drona IQ", href: "/drona-iq" },
  { name: "Dashboard", href: "/dashboard", elite: true },
  { name: "Community", href: "/community" },
  { name: "Schools", href: "/school-portal" },
  { name: "Parents", href: "/parent-portal" },
  { name: "Olympiads", href: "/olympiads" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()
  const { user, loading } = useUser()
  const auth = useAuth()

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth)
      window.location.href = "/"
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm no-print">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded-lg text-primary-foreground group-hover:scale-110 transition-transform">
                <Trophy className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-xl font-bold leading-none tracking-tight text-primary">GURUKUL</span>
                <span className="font-headline text-sm font-semibold text-secondary leading-none uppercase tracking-widest">Olympiad Hub</span>
              </div>
            </Link>
          </div>

          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:text-primary whitespace-nowrap flex items-center gap-1",
                  pathname === link.href ? "text-primary border-b-2 border-primary pb-1" : "text-muted-foreground",
                  link.elite && "text-secondary hover:text-secondary/80"
                )}
              >
                {link.elite && <Flame className="h-3 w-3 fill-secondary" />} {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            {!loading && (
              <>
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                        <Avatar className="h-10 w-10 border-2 border-secondary/20 shadow-lg">
                          <AvatarImage src={user.photoURL || ""} alt={user.displayName || ""} />
                          <AvatarFallback className="bg-primary text-white font-bold">
                            {user.displayName?.charAt(0) || "S"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 bg-secondary text-primary-foreground h-4 w-4 rounded-full flex items-center justify-center text-[8px] font-black ring-2 ring-background">4</div>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64 rounded-[1.5rem] p-2" align="end" forceMount>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1 p-2 bg-primary/5 rounded-xl">
                          <p className="text-sm font-bold leading-none text-primary">{user.displayName}</p>
                          <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard" className="cursor-pointer font-bold text-xs uppercase tracking-widest p-3">
                          <Layout className="mr-2 h-4 w-4 text-primary" /> Scholar Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/results" className="cursor-pointer font-bold text-xs uppercase tracking-widest p-3">
                          <Trophy className="mr-2 h-4 w-4 text-secondary" /> My Merit DNA
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="cursor-pointer font-bold text-xs uppercase tracking-widest text-red-600 p-3">
                        <LogOut className="mr-2 h-4 w-4" /> Logout Securely
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button variant="outline" size="sm" asChild className="rounded-full px-6 font-bold border-primary/20 hover:bg-primary/5">
                    <Link href="/login">Scholar Login</Link>
                  </Button>
                )}
              </>
            )}
            <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-6 font-black shadow-lg shadow-secondary/20" asChild>
              <Link href="/registration">Enroll 2026</Link>
            </Button>
          </div>

          <button
            className="xl:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden bg-background border-b px-4 py-8 space-y-4 max-h-[90vh] overflow-y-auto animate-in slide-in-from-top-10 duration-500">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "block text-sm font-bold uppercase tracking-widest p-4 rounded-2xl hover:bg-muted flex items-center gap-3",
                pathname === link.href ? "text-primary bg-primary/5" : "text-muted-foreground",
                link.elite && "text-secondary"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.elite ? <Flame className="h-5 w-5 fill-secondary" /> : <ShieldCheck className="h-5 w-5" />}
              {link.name}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t">
            {user ? (
              <Button variant="outline" size="lg" className="w-full rounded-2xl text-red-600 font-bold" onClick={handleLogout}>
                Logout
              </Button>
            ) : (
              <Button variant="outline" size="lg" className="w-full rounded-2xl font-bold" asChild>
                <Link href="/login" onClick={() => setIsOpen(false)}>Login</Link>
              </Button>
            )}
            <Button size="lg" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-2xl font-black" asChild>
              <Link href="/registration" onClick={() => setIsOpen(false)}>Enroll Now</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
