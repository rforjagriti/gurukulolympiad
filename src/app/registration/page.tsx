
"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { School, User, ClipboardList, ShieldCheck } from "lucide-react"

export default function RegistrationPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold text-primary mb-4">Enrollment Portal</h1>
          <p className="text-muted-foreground">Secure your spot in the upcoming 2025-26 Olympiad cycle.</p>
        </div>

        <Tabs defaultValue="student" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 h-14 p-1 bg-muted rounded-xl">
            <TabsTrigger value="student" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2">
              <User className="h-4 w-4" /> Student Registration
            </TabsTrigger>
            <TabsTrigger value="school" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2">
              <School className="h-4 w-4" /> School Registration
            </TabsTrigger>
          </TabsList>

          <TabsContent value="student">
            <Card className="border-none shadow-lg">
              <CardHeader className="bg-primary/5 border-b">
                <CardTitle className="flex items-center gap-2 text-primary font-bold">
                  <ClipboardList className="h-5 w-5" /> Student Enrollment Form
                </CardTitle>
                <CardDescription>Enter details to register for your selected Olympiads.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label>Class / Grade</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Class" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({length: 12}, (_, i) => (
                          <SelectItem key={i+1} value={(i+1).toString()}>Grade {i+1}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>School Name</Label>
                    <Input placeholder="Enter your school name" />
                  </div>
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input placeholder="New Delhi" />
                  </div>
                  <div className="space-y-2">
                    <Label>Parent's Email</Label>
                    <Input type="email" placeholder="email@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input placeholder="+91 00000 00000" />
                  </div>
                  <div className="md:col-span-2 space-y-4 pt-4 border-t">
                    <p className="text-sm font-bold text-primary">Select Olympiads:</p>
                    <div className="grid grid-cols-2 gap-4">
                      {['Math', 'Science', 'English', 'Painting', 'Quiz'].map((item) => (
                        <div key={item} className="flex items-center gap-2 border p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                          <input type="checkbox" id={item} className="w-4 h-4" />
                          <label htmlFor={item} className="text-sm font-medium">{item} Olympiad</label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button className="md:col-span-2 w-full bg-primary h-12 font-bold text-lg mt-4">Complete Registration</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="school">
             <Card className="border-none shadow-lg">
              <CardHeader className="bg-primary/5 border-b">
                <CardTitle className="flex items-center gap-2 text-primary font-bold">
                  <ShieldCheck className="h-5 w-5" /> Institutional Partnership Form
                </CardTitle>
                <CardDescription>Register your school to host Gurukul Olympiad exams.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <Label>Official School Name</Label>
                    <Input placeholder="St. Mary's International School" />
                  </div>
                  <div className="space-y-2">
                    <Label>School Principal / Coordinator</Label>
                    <Input placeholder="Name of point of contact" />
                  </div>
                  <div className="space-y-2">
                    <Label>Official Email Address</Label>
                    <Input type="email" placeholder="admin@school.edu" />
                  </div>
                  <div className="space-y-2">
                    <Label>Total Students Expected</Label>
                    <Input type="number" placeholder="e.g. 500" />
                  </div>
                  <div className="space-y-2">
                    <Label>State / Region</Label>
                    <Input placeholder="e.g. Maharashtra" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label>Full School Address</Label>
                    <Input placeholder="Street, Landmark, City, Pincode" />
                  </div>
                  <Button className="md:col-span-2 w-full bg-secondary text-secondary-foreground h-12 font-bold text-lg mt-4">Submit School Proposal</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-12 p-6 bg-white rounded-2xl border border-border flex items-center gap-6 shadow-sm">
           <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center text-primary shrink-0">
              <ShieldCheck className="h-8 w-8" />
           </div>
           <div>
              <p className="font-bold text-primary">Secure Enrollment Guarantee</p>
              <p className="text-sm text-muted-foreground">Your data is protected with our encrypted Firestore layer. Serving trust since 2023.</p>
           </div>
        </div>
      </div>
    </div>
  )
}
