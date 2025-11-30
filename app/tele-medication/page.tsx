"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Heart,
  ArrowLeft,
  Video,
  Star,
  Clock,
  MapPin,
  Stethoscope,
  Building2,
  Menu,
  X,
  Circle,
  CheckCircle2,
  Thermometer,
  Loader2,
  Phone,
  Mail,
  FileText,
  IndianRupee,
  XCircle,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/contexts/LanguageContext"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"

interface Doctor {
  id: number
  name: string
  specialization: string
  experience: string
  rating: number
  patients: number
  image: string
  isOnline: boolean
  hospital: string
  location: string
  phone: string
  email: string
  fees: number // in rupees
  type: "government" | "private"
}

const governmentDoctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Vanya Sharma",
    specialization: "Psychiatrist",
    experience: "12 years",
    rating: 4.8,
    patients: 3200,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
    isOnline: true,
    hospital: "AIIMS Mental Health Center",
    location: "New Delhi",
    phone: "+91-11-2658-8500",
    email: "priya.sharma@aiims.edu",
    fees: 0,
    type: "government",
  },
  {
    id: 2,
    name: "Dr. Rajesh Kumar",
    specialization: "Clinical Psychologist",
    experience: "15 years",
    rating: 4.7,
    patients: 2800,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
    isOnline: true,
    hospital: "NIMHANS",
    location: "Bangalore",
    phone: "+91-80-2699-5200",
    email: "rajesh.kumar@nimhans.ac.in",
    fees: 0,
    type: "government",
  },
  {
    id: 3,
    name: "Dr. Ananya Gupta",
    specialization: "Child Psychologist",
    experience: "10 years",
    rating: 4.9,
    patients: 2100,
    image: "https://images.unsplash.com/photo-1594824882620-6a3e73c1b39f?w=200&h=200&fit=crop&crop=face",
    isOnline: false,
    hospital: "PGIMER",
    location: "Chandigarh",
    phone: "+91-172-275-6565",
    email: "anjali.mehta@pgimer.edu.in",
    fees: 0,
    type: "government",
  },
  {
    id: 4,
    name: "Dr. Vikram Singh",
    specialization: "Psychotherapist",
    experience: "18 years",
    rating: 4.6,
    patients: 4500,
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop&crop=face",
    isOnline: true,
    hospital: "Safdarjung Hospital",
    location: "New Delhi",
    phone: "+91-11-2616-5000",
    email: "vikram.singh@safdarjung.gov.in",
    fees: 0,
    type: "government",
  },
  {
    id: 5,
    name: "Dr. Meera Patel",
    specialization: "Addiction Counselor",
    experience: "14 years",
    rating: 4.8,
    patients: 1900,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=200&h=200&fit=crop&crop=face",
    isOnline: false,
    hospital: "KEM Hospital",
    location: "Mumbai",
    phone: "+91-22-2410-7500",
    email: "meera.patel@kem.edu",
    fees: 0,
    type: "government",
  },
]

const privateDoctors: Doctor[] = [
  {
    id: 6,
    name: "Dr. Sanjay Malhotra",
    specialization: "Psychiatrist",
    experience: "20 years",
    rating: 4.9,
    patients: 5200,
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=200&h=200&fit=crop&crop=face",
    isOnline: true,
    hospital: "Apollo Mental Health Clinic",
    location: "Gurgaon",
    phone: "+91-124-717-2222",
    email: "sanjay.malhotra@apollo.com",
    fees: 20,
    type: "private",
  },
  {
    id: 7,
    name: "Dr. Tamanna Sharma",
    specialization: "Marriage & Family Therapist",
    experience: "16 years",
    rating: 4.8,
    patients: 3800,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
    isOnline: true,
    hospital: "Fortis Healthcare",
    location: "Bangalore",
    phone: "+91-80-6621-4444",
    email: "kavita.reddy@fortishealthcare.com",
    fees: 25,
    type: "private",
  },
  {
    id: 8,
    name: "Dr. Rohit Agarwal",
    specialization: "Cognitive Behavioral Therapist",
    experience: "12 years",
    rating: 4.7,
    patients: 2900,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face",
    isOnline: false,
    hospital: "Max Super Specialty Hospital",
    location: "Delhi",
    phone: "+91-11-4055-4055",
    email: "rohit.agarwal@maxhealthcare.com",
    fees: 15,
    type: "private",
  },
  {
    id: 9,
    name: "Dr. Neha Verma",
    specialization: "Anxiety & Depression Specialist",
    experience: "11 years",
    rating: 4.9,
    patients: 3400,
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=200&h=200&fit=crop&crop=face",
    isOnline: true,
    hospital: "Manipal Hospitals",
    location: "Bangalore",
    phone: "+91-80-2502-4444",
    email: "neha.verma@manipalhospitals.com",
    fees: 30,
    type: "private",
  },
  {
    id: 10,
    name: "Dr. Amit Khanna",
    specialization: "Trauma & PTSD Specialist",
    experience: "17 years",
    rating: 4.8,
    patients: 4100,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face",
    isOnline: false,
    hospital: "Medanta - The Medicity",
    location: "Gurgaon",
    phone: "+91-124-414-1414",
    email: "amit.khanna@medanta.org",
    fees: 18,
    type: "private",
  },
  {
    id: 11,
    name: "Dr. Shruti Nair",
    specialization: "ADHD & Learning Disabilities",
    experience: "13 years",
    rating: 4.7,
    patients: 2200,
    image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=200&h=200&fit=crop&crop=face",
    isOnline: true,
    hospital: "Aster CMI Hospital",
    location: "Bangalore",
    phone: "+91-80-4699-9999",
    email: "shruti.nair@aster.com",
    fees: 12,
    type: "private",
  },
]

export default function TeleMedicationPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <DoctorsSection />
      </main>
      <Footer />
    </div>
  )
}

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t, language } = useLanguage()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" lang={language}>
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Heart className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">MindfulSpace</span>
        </Link>

        <nav className="hidden md:flex gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.home")}
          </Link>
          <Link href="/games" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.games")}
          </Link>
          <Link href="/wellness-score" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.wellness")}
          </Link>
          <Link href="/tele-medication" className="text-sm font-medium text-primary transition-colors">
            {t("nav.telemed")}
          </Link>
          <Link href="/edutech" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.edutech")}
          </Link>
        </nav>

        <div className="hidden md:flex gap-4 items-center">
          <LanguageSwitcher />
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
            <Button variant="outline" size="sm">
              {t("nav.login")}
            </Button>
          </Link>
          <Link href="/signup" className="text-sm font-medium hover:text-primary transition-colors">
            <Button size="sm">{t("nav.signup")}</Button>
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="container md:hidden py-4 pb-6 border-t">
          <nav className="flex flex-col gap-4">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              {t("nav.home")}
            </Link>
            <Link href="/games" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              {t("nav.games")}
            </Link>
            <Link href="/wellness-score" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              {t("nav.wellness")}
            </Link>
            <Link href="/tele-medication" className="text-sm font-medium text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              {t("nav.telemed")}
            </Link>
            <Link href="/edutech" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              {t("nav.edutech")}
            </Link>
          </nav>
          <div className="flex flex-col gap-4 mt-6">
            <LanguageSwitcher />
            <Button variant="outline" size="sm" className="w-full">
              {t("nav.login")}
            </Button>
            <Button size="sm" className="w-full">
              {t("nav.signup")}
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

function HeroSection() {
  const { t, language } = useLanguage()
  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-primary/10 to-background" lang={language}>
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Video className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("telemed.title")}</h1>
          <p className="text-xl text-muted-foreground mb-8">
            {t("telemed.description")}
          </p>
          <Button size="lg" variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("telemed.backHome")}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function DoctorsSection() {
  return (
    <section id="doctors" className="py-12 md:py-16 bg-muted/30">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <GovernmentDoctorsPanel />
          <PrivateDoctorsPanel />
        </div>
      </div>
    </section>
  )
}

function GovernmentDoctorsPanel() {
  const { t, language } = useLanguage()
  const onlineCount = governmentDoctors.filter((d) => d.isOnline).length
  return (
    <div className="space-y-6" lang={language}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{t("telemed.govtDoctors")}</h2>
            <p className="text-muted-foreground">{t("telemed.govtDesc")}</p>
          </div>
        </div>
        <Badge variant="secondary" className="text-sm">
          {onlineCount} {t("telemed.online")}
        </Badge>
      </div>

      <div className="space-y-4">
        {governmentDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  )
}

function PrivateDoctorsPanel() {
  const { t, language } = useLanguage()
  const onlineCount = privateDoctors.filter((d) => d.isOnline).length
  return (
    <div className="space-y-6" lang={language}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Stethoscope className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{t("telemed.privateDoctors")}</h2>
            <p className="text-muted-foreground">{t("telemed.privateDesc")}</p>
          </div>
        </div>
        <Badge variant="secondary" className="text-sm">
          {onlineCount} {t("telemed.online")}
        </Badge>
      </div>

      <div className="space-y-4">
        {privateDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  )
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  const [isCallDialogOpen, setIsCallDialogOpen] = useState(false)
  const [callStep, setCallStep] = useState<"payment" | "temperature" | "connecting" | "call" | "prescription">("payment")
  const [bodyTemperature, setBodyTemperature] = useState("")
  const [paymentCompleted, setPaymentCompleted] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [showPrescription, setShowPrescription] = useState(false)
  const { toast } = useToast()
  const { t, language } = useLanguage()

  // Simulate call timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    if (callStep === "call") {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1)
      }, 1000)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [callStep])

  const handleVideoCall = () => {
    if (!doctor.isOnline) {
      toast({
        title: t("telemed.doctorOfflineTitle"),
        description: t("telemed.doctorOfflineDesc"),
        variant: "destructive",
      })
      return
    }

    setIsCallDialogOpen(true)
    if (doctor.type === "government") {
      setCallStep("temperature")
    } else {
      setCallStep("payment")
    }
  }

  const handlePayment = () => {
    setPaymentCompleted(true)
    toast({
      title: t("telemed.paymentSuccess"),
      description: t("telemed.paymentSuccessDesc").replace("{amount}", doctor.fees.toString()),
    })
    setTimeout(() => {
      setCallStep("temperature")
    }, 1000)
  }

  const handleTemperatureSubmit = () => {
    if (!bodyTemperature || parseFloat(bodyTemperature) < 90 || parseFloat(bodyTemperature) > 110) {
      toast({
        title: t("telemed.invalidTemp"),
        description: t("telemed.invalidTempDesc"),
        variant: "destructive",
      })
      return
    }

    setCallStep("connecting")
    setTimeout(() => {
      setCallStep("call")
    }, 3000)
  }

  const handleEndCall = () => {
    setCallStep("prescription")
    setShowPrescription(true)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const prescription = {
    doctorName: doctor.name,
    specialization: doctor.specialization,
    date: new Date().toLocaleDateString(),
    diagnosis: "Mental health consultation completed",
    medications: [
      { name: "Escitalopram 10mg", dosage: "Once daily, after breakfast", duration: "30 days" },
      { name: "Mindfulness exercises", dosage: "15 minutes, twice daily", duration: "Ongoing" },
    ],
    instructions: [
      "Take medications as prescribed",
      "Follow up in 2 weeks",
      "Continue with therapy sessions",
      "Maintain a healthy lifestyle",
    ],
  }

  return (
    <>
      <Card className={`overflow-hidden transition-all duration-300 hover:shadow-lg ${!doctor.isOnline ? "opacity-60" : ""}`} lang={language}>
        <CardHeader>
          <div className="flex gap-4">
            <div className="relative h-20 w-20 rounded-full overflow-hidden flex-shrink-0">
              <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
              <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-background ${doctor.isOnline ? "bg-green-500" : "bg-gray-400"}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-lg mb-1 flex items-center gap-2">
                    {doctor.name}
                    {doctor.isOnline ? (
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        <Circle className="h-2 w-2 fill-green-500 text-green-500 mr-1" />
                        {t("telemed.online")}
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs bg-gray-50 text-gray-700 border-gray-200">
                        <Circle className="h-2 w-2 fill-gray-400 text-gray-400 mr-1" />
                        {t("telemed.offline")}
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 mb-2">
                    <Stethoscope className="h-3 w-3" />
                    {doctor.specialization}
                  </CardDescription>
                </div>
                {doctor.type === "government" && (
                  <Badge variant="outline" className="text-xs">
                    {t("telemed.free")}
                  </Badge>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <div className="flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{doctor.rating}</span>
                  <span className="text-muted-foreground">({doctor.patients})</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {doctor.experience}
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <span className="truncate">{doctor.hospital}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="truncate">{doctor.location}</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t">
            <div>
              <p className="text-sm font-medium">{doctor.isOnline ? t("telemed.availableNow") : t("telemed.currentlyOffline")}</p>
              <p className="text-xs text-muted-foreground">{doctor.isOnline ? t("telemed.readyForCall") : t("telemed.checkBackLater")}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-primary">
                {doctor.type === "government" ? t("telemed.free") : `₹${doctor.fees}`}
              </p>
              <p className="text-xs text-muted-foreground">{t("telemed.perSession")}</p>
            </div>
          </div>
        </CardContent>
        <div className="px-6 pb-4 flex gap-2">
          <Button
            className="flex-1"
            disabled={!doctor.isOnline}
            onClick={handleVideoCall}
            variant={doctor.isOnline ? "default" : "secondary"}
          >
            <Video className="mr-2 h-4 w-4" />
            {doctor.isOnline ? t("telemed.startVideoCall") : t("telemed.doctorOffline")}
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href={`tel:${doctor.phone}`}>
              <Phone className="h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href={`mailto:${doctor.email}`}>
              <Mail className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </Card>

      {/* Video Call Dialog */}
      <Dialog open={isCallDialogOpen} onOpenChange={setIsCallDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          {callStep === "payment" && (
            <>
              <DialogHeader>
                <DialogTitle>{t("telemed.makePayment")}</DialogTitle>
                <DialogDescription>{t("telemed.paymentDesc")}</DialogDescription>
              </DialogHeader>
              <div className="py-6 space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{t("telemed.consultationFee")}</p>
                    <p className="text-sm text-muted-foreground">Dr. {doctor.name}</p>
                  </div>
                  <p className="text-2xl font-bold text-primary">₹{doctor.fees}</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label>{t("telemed.paymentMethod")}</Label>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <Card className="p-4 cursor-pointer hover:border-primary transition-colors border-2">
                        <div className="font-medium">UPI</div>
                        <p className="text-xs text-muted-foreground">{t("telemed.payViaUPI")}</p>
                      </Card>
                      <Card className="p-4 cursor-pointer hover:border-primary transition-colors border-2">
                        <div className="font-medium">Card</div>
                        <p className="text-xs text-muted-foreground">{t("telemed.debitCredit")}</p>
                      </Card>
                    </div>
                  </div>
                  <Button onClick={handlePayment} className="w-full" size="lg">
                    <IndianRupee className="mr-2 h-4 w-4" />
                    {t("telemed.pay")} ₹{doctor.fees}
                  </Button>
                </div>
              </div>
            </>
          )}

          {callStep === "temperature" && (
            <>
              <DialogHeader>
                <DialogTitle>{t("telemed.enterTemperature")}</DialogTitle>
                <DialogDescription>{t("telemed.temperatureDesc")}</DialogDescription>
              </DialogHeader>
              <div className="py-6 space-y-4">
                <div className="flex justify-center">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <Thermometer className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="temperature">{t("telemed.bodyTemp")}</Label>
                  <Input
                    id="temperature"
                    type="number"
                    placeholder="e.g., 98.6"
                    value={bodyTemperature}
                    onChange={(e) => setBodyTemperature(e.target.value)}
                    min="90"
                    max="110"
                    step="0.1"
                  />
                  <p className="text-xs text-muted-foreground">{t("telemed.normalRange")}</p>
                </div>
                <Button onClick={handleTemperatureSubmit} className="w-full" size="lg">
                  {t("telemed.continueToCall")}
                </Button>
              </div>
            </>
          )}

          {callStep === "connecting" && (
            <>
              <DialogHeader>
                <DialogTitle>{t("telemed.connecting")}</DialogTitle>
                <DialogDescription>{t("telemed.forwardingDetails")} {doctor.name}</DialogDescription>
              </DialogHeader>
              <div className="py-12 space-y-6 text-center">
                <Loader2 className="h-16 w-16 text-primary animate-spin mx-auto" />
                <div className="space-y-2">
                  <p className="font-medium">{t("telemed.connectingDesc")}</p>
                  <p className="text-sm text-muted-foreground">{t("telemed.connectingDesc")}</p>
                </div>
                <Progress value={66} className="w-full" />
              </div>
            </>
          )}

          {callStep === "call" && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between">
                  <span>{t("telemed.videoCall")} {doctor.name}</span>
                  <span className="text-sm font-normal text-muted-foreground">{formatTime(callDuration)}</span>
                </DialogTitle>
              </DialogHeader>
              <div className="py-6 space-y-4">
                <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="relative h-32 w-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white/20">
                        <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
                      </div>
                      <p className="text-xl font-medium">{doctor.name}</p>
                      <p className="text-sm text-white/80">{doctor.specialization}</p>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 justify-center">
                    <Button variant="secondary" size="icon" className="rounded-full">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="secondary" size="icon" className="rounded-full">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button onClick={handleEndCall} variant="destructive" size="icon" className="rounded-full">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  {t("telemed.bodyTemp")}: {bodyTemperature}°F
                </div>
              </div>
            </>
          )}

          {callStep === "prescription" && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {t("telemed.prescription")}
                </DialogTitle>
                <DialogDescription>{t("telemed.prescriptionDesc")} {doctor.name}</DialogDescription>
              </DialogHeader>
              <div className="py-6 space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{doctor.name}</CardTitle>
                        <CardDescription>{doctor.specialization}</CardDescription>
                      </div>
                      <Badge variant="outline">{prescription.date}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">{t("telemed.diagnosis")}</h4>
                      <p className="text-sm text-muted-foreground">{prescription.diagnosis}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">{t("telemed.medications")}</h4>
                      <div className="space-y-2">
                        {prescription.medications.map((med, idx) => (
                          <div key={idx} className="text-sm border-l-2 border-primary pl-3">
                            <p className="font-medium">{med.name}</p>
                            <p className="text-muted-foreground">{med.dosage}</p>
                            <p className="text-xs text-muted-foreground">{t("telemed.duration")}: {med.duration}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">{t("telemed.instructions")}</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        {prescription.instructions.map((instruction, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{instruction}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => window.print()}>
                    {t("telemed.printPrescription")}
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => {
                      setIsCallDialogOpen(false)
                      setCallStep(doctor.type === "government" ? "temperature" : "payment")
                      setBodyTemperature("")
                      setPaymentCompleted(false)
                      setCallDuration(0)
                      setShowPrescription(false)
                    }}
                  >
                    {t("telemed.done")}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

function Footer() {
  return (
    <footer className="bg-muted py-8 border-t">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">MindfulSpace</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} MindfulSpace. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/games" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Games
            </Link>
            <Link href="/wellness-score" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Wellness Score
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
