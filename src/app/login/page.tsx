
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/firebase"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, ShieldCheck, Lock, Chrome, Loader2, AlertCircle, Globe } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function LoginPage() {
  const auth = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)
  const [errorInfo, setErrorInfo] = React.useState<string | null>(null)
  const [currentDomain, setCurrentDomain] = React.useState("")

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentDomain(window.location.hostname)
    }
  }, [])

  const handleGoogleLogin = async () => {
    if (!auth) return
    setLoading(true)
    setErrorInfo(null)
    const provider = new GoogleAuthProvider()
    try {
      await signInWithPopup(auth, provider)
      toast({
        title: "National Identity Verified",
        description: "Welcome to the Ajinkya Standard. Your scholar session is now active.",
      })
      router.push("/results")
    } catch (error: any) {
      console.error("Auth Error:", error)
      
      if (error.code === 'auth/unauthorized-domain') {
        const domain = typeof window !== 'undefined' ? window.location.hostname : 'this domain'
        setErrorInfo(`Unauthorized Domain: Please add '${domain}' to your Firebase Console under Authentication > Settings > Authorized domains.`)
        toast({
          title: "Domain Security Block",
          description: "This domain is not authorized in Firebase Console.",
          variant: "destructive",
        })
      } else {
        toast({
          title: "Authentication Failed",
          description: error.message || "Secure handshake interrupted. Please check your network.",
          variant: "destructive",
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[85vh] bg-[#F7F8FA] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Brand Authority */}
        <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
          <Badge className="bg-secondary text-primary font-black uppercase tracking-widest px-4 py-1">2026 Identity Portal</Badge>
          <h1 className="font-headline text-5xl font-bold text-primary tracking-tighter leading-tight">
            Authenticate Your <br />
            <span className="text-secondary italic">Scholastic Legacy.</span>
          </h1>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            Access the National Merit Ledger and unlock your child's 2026 DNA profile. We use high-fidelity encryption to protect your academic standing.
          </p>
          
          {errorInfo && (
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-900 rounded-2xl shadow-lg">
                <AlertCircle className="h-5 w-5" />
                <div className="ml-2">
                  <AlertTitle className="font-black uppercase tracking-widest text-[10px]">Security Action Required</AlertTitle>
                  <AlertDescription className="text-xs mt-2 font-medium">
                    {errorInfo}
                    <div className="mt-4 p-3 bg-white/50 rounded-xl border border-red-100 flex items-center justify-between">
                      <code className="text-red-600 font-black">{currentDomain}</code>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-[10px] uppercase font-bold"
                        onClick={() => {
                          navigator.clipboard.writeText(currentDomain)
                          toast({ title: "Domain Copied", description: "Paste this into Firebase Authorized Domains." })
                        }}
                      >
                        Copy Domain
                      </Button>
                    </div>
                  </AlertDescription>
                </div>
              </Alert>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-[9px] font-black uppercase text-primary/40 tracking-tighter">
               <Lock className="h-4 w-4 text-emerald-500" /> AES-256 SECURED
            </div>
            <div className="flex items-center gap-2 text-[9px] font-black uppercase text-primary/40 tracking-tighter">
               <ShieldCheck className="h-4 w-4 text-secondary" /> VETTED BY JURY
            </div>
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="lg:col-span-6">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-primary text-white p-10 text-center">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-xl">
                 <Trophy className="h-8 w-8 text-secondary" />
              </div>
              <CardTitle className="text-2xl font-headline">National Sign-In</CardTitle>
              <CardDescription className="text-white/50">Establish your secure link to the Ajinkya Standard.</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-6">
              <Button 
                onClick={handleGoogleLogin} 
                disabled={loading}
                className="w-full h-14 bg-white border-2 border-muted text-primary hover:bg-muted font-bold rounded-2xl flex items-center justify-center gap-3 transition-all"
              >
                {loading ? <Loader2 className="animate-spin h-5 w-5" /> : (
                  <>
                    <Chrome className="h-5 w-5 text-blue-600" /> Sign-In with National Google Account
                  </>
                )}
              </Button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-muted-foreground font-black tracking-widest opacity-20">Secure Channel</span>
                </div>
              </div>
              <p className="text-[10px] text-center text-muted-foreground italic leading-relaxed">
                "By signing in, you agree to the 2026 Ajinkya Standard terms. Data is synchronized with the National Merit Ledger."
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
