"use client"

import * as React from "react"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  CreditCard, 
  Smartphone, 
  Building2, 
  ShieldCheck, 
  Lock, 
  Loader2, 
  CheckCircle2,
  QrCode,
  Zap,
  ArrowRight
} from "lucide-react"
import { cn } from "@/lib/utils"

interface PaymentGatewayProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: (transactionId: string) => void
  amount: number
  tier: string
}

export function PaymentGateway({ isOpen, onClose, onSuccess, amount, tier }: PaymentGatewayProps) {
  const [method, setMethod] = React.useState<"upi" | "card" | "netbanking">("upi")
  const [processing, setLoading] = React.useState(false)
  const [status, setStatus] = React.useState<"idle" | "success">("idle")

  const handleSimulatePayment = () => {
    setLoading(true)
    // Simulating national security handshake
    setTimeout(() => {
      setLoading(false)
      setStatus("success")
      setTimeout(() => {
        onSuccess(`AJNKY-2026-${Math.random().toString(36).substr(2, 9).toUpperCase()}`)
      }, 1500)
    }, 2500)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl rounded-[3rem] bg-[#F7F8FA]">
        <div className="bg-primary p-8 text-white relative">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Lock className="h-24 w-24" />
          </div>
          <DialogHeader className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="h-6 w-6 text-secondary" />
              <Badge className="bg-secondary text-primary font-black uppercase tracking-widest text-[9px]">National Payment Secure</Badge>
            </div>
            <DialogTitle className="text-3xl font-headline font-bold">Secure <span className="text-secondary italic">Checkout.</span></DialogTitle>
            <DialogDescription className="text-white/60 font-light">
              Establishing a secure link to the Ajinkya Merit Ledger for {tier}.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-8 space-y-8">
          {status === "idle" ? (
            <>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-border flex justify-between items-center">
                 <div>
                    <p className="text-[10px] font-black uppercase text-primary/40 tracking-widest">Enrolling for</p>
                    <h4 className="font-bold text-primary">{tier} Cycle 2026</h4>
                 </div>
                 <div className="text-right">
                    <p className="text-3xl font-black text-primary">₹{amount}</p>
                    <p className="text-[8px] font-bold text-secondary uppercase">All Inclusive</p>
                 </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "upi", icon: Smartphone, label: "UPI" },
                  { id: "card", icon: CreditCard, label: "Card" },
                  { id: "netbanking", icon: Building2, label: "Net" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setMethod(item.id as any)}
                    className={cn(
                      "flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all",
                      method === item.id 
                        ? "bg-primary text-white border-primary shadow-xl scale-105" 
                        : "bg-white border-transparent text-primary/40 hover:border-primary/10"
                    )}
                  >
                    <item.icon className="h-6 w-6" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                 {method === "upi" && (
                   <div className="bg-white p-8 rounded-3xl border border-dashed border-primary/20 flex flex-col items-center text-center space-y-4 animate-in fade-in zoom-in-95">
                      <QrCode className="h-32 w-32 text-primary opacity-20" />
                      <p className="text-[10px] font-medium text-muted-foreground italic">Scan QR or enter UPI ID to authenticate.</p>
                      <input 
                        type="text" 
                        placeholder="scholar@upi" 
                        className="w-full h-12 bg-muted/50 border-none rounded-xl px-4 text-center font-bold text-primary focus:ring-2 focus:ring-secondary outline-none"
                      />
                   </div>
                 )}

                 {method === "card" && (
                   <div className="space-y-3 animate-in fade-in zoom-in-95">
                      <input placeholder="Card Number" className="w-full h-12 bg-white border border-border rounded-xl px-4 font-bold" />
                      <div className="grid grid-cols-2 gap-3">
                         <input placeholder="MM/YY" className="h-12 bg-white border border-border rounded-xl px-4 font-bold" />
                         <input placeholder="CVV" className="h-12 bg-white border border-border rounded-xl px-4 font-bold" />
                      </div>
                   </div>
                 )}

                 {method === "netbanking" && (
                    <div className="p-6 bg-white border rounded-2xl text-center animate-in fade-in zoom-in-95">
                       <p className="text-xs font-bold text-primary">Redirecting to National Banking Portal...</p>
                    </div>
                 )}
              </div>

              <Button 
                onClick={handleSimulatePayment}
                disabled={processing}
                className="w-full h-16 bg-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all"
              >
                {processing ? <><Loader2 className="mr-2 h-6 w-6 animate-spin" /> Authenticating...</> : <>Pay ₹{amount} Securely <ArrowRight className="ml-2 h-5 w-5 text-secondary" /></>}
              </Button>
            </>
          ) : (
            <div className="py-12 flex flex-col items-center text-center space-y-6 animate-in fade-in zoom-in duration-500">
               <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-2xl animate-bounce">
                  <CheckCircle2 className="h-12 w-12" />
               </div>
               <div className="space-y-2">
                  <h3 className="text-2xl font-headline font-bold text-primary">Payment Authenticated</h3>
                  <p className="text-sm text-muted-foreground">Transaction successful. Establishing link to National Ledger...</p>
               </div>
               <div className="flex items-center gap-2 text-[9px] font-black uppercase text-emerald-600">
                  <Zap className="h-4 w-4 fill-emerald-600" /> AES-256 Verified Status
               </div>
            </div>
          )}

          <div className="flex items-center justify-center gap-6 pt-4 text-[8px] font-black text-primary/20 uppercase tracking-[0.2em]">
             <div className="flex items-center gap-1"><Lock className="h-3 w-3" /> PCI DSS</div>
             <div className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> 256-BIT SSL</div>
             <div className="flex items-center gap-1"><Building2 className="h-3 w-3" /> RBI REGULATED</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
