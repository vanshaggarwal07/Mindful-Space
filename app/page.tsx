"use client"

import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import { TollFreeModal } from "@/components/TollFreeModal"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/contexts/LanguageContext"
import coverphoto from '@/coverphoto.jpg'
import { ArrowRight, Brain, CheckCircle, Heart, Menu, Phone, Smile, Users, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Home() {
  const [isTollFreeModalOpen, setIsTollFreeModalOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      <Header onTollFreeClick={() => setIsTollFreeModalOpen(true)} />
      <main>
        <HeroSection onTollFreeClick={() => setIsTollFreeModalOpen(true)} />
        <IVRSection onTollFreeClick={() => setIsTollFreeModalOpen(true)} />
        <FeaturesSection />
        <AboutSection />
        <TestimonialsSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
      <TollFreeModal isOpen={isTollFreeModalOpen} onClose={() => setIsTollFreeModalOpen(false)} />
    </div>
  )
}

function Header({ onTollFreeClick }: { onTollFreeClick: () => void }) {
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
          
          <Link href="/games" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.games")}
          </Link>
          <Link href="/wellness-score" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.wellness")}
          </Link>
          <Link href="/tele-medication" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.telemed")}
          </Link>
          <Link href="/edutech" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.edutech")}
          </Link>
          <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.contact")}
          </Link>
        </nav>

        <div className="hidden md:flex gap-4 items-center">
          <LanguageSwitcher />
          <Button 
            onClick={onTollFreeClick}
            variant="ghost" 
            size="sm"
            className="gap-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-950/20"
          >
            <Phone className="h-4 w-4" />
            {t("IVR") || "Call Support"}
          </Button>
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
            <Link
              href="/"
              className="text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.home")}
            </Link>
            <Link
              href="/games"
              className="text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.games")}
            </Link>
            <Link
              href="/wellness-score"
              className="text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.wellness")}
            </Link>
            <Link
              href="/tele-medication"
              className="text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.telemed")}
            </Link>
            <Link
              href="/edutech"
              className="text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.edutech")}
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.contact")}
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

function HeroSection({ onTollFreeClick }: { onTollFreeClick: () => void }) {
  const { t, language } = useLanguage()
  return (
    <section className="relative py-20 md:py-28 overflow-hidden" lang={language}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-background z-0"></div>
      <div className="container relative z-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t("home.heroTitle")} <span className="text-primary">{t("home.heroTitleHighlight")}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-[600px]">
              {t("home.heroDescription")}
            </p>


            <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/signup" className="text-sm font-medium hover:text-primary transition-colors">
              <Button size="lg" className="px-8 group">
                {t("home.startJourney")}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
              <Button size="lg" variant="outline" className="group">
                <Link href="/games" className="flex items-center">
                  {t("home.tryGames")}
                  <ArrowRight className="ml-2 h-6 w-6  transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
             
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face"
                ].map((src, i) => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-background overflow-hidden">
                    <Image
                      src={src}
                      alt="User"
                      width={40}
                      height={40}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-medium">500+</span> {t("home.peopleJoined")}
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-secondary/30 blur-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-transform hover:scale-[1.02] duration-500">
            <Image
  src={coverphoto}
  alt="Mental wellness illustration"
  width={0}
  height={0}
  className="w-full h-auto"
  priority
/>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function IVRSection({ onTollFreeClick }: { onTollFreeClick: () => void }) {
  const { t, language } = useLanguage()

  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-red-50 to-red-50/50 dark:from-red-950/20 dark:to-red-950/10" lang={language}>
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          {/* IVR Box */}
          <div className="flex items-center gap-6">
            <div className="relative">
              {/* Red Box Background */}
              <div className="absolute -inset-2 bg-red-600 rounded-2xl blur-lg opacity-50"></div>
              <div className="relative bg-red-600 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                {/* Phone Icon with Animation */}
                <div className="flex flex-col items-center gap-3">
                  <div className="animate-pulse">
                    <Phone className="h-12 w-12 text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold text-2xl">123</p>
                    <p className="text-red-100 text-sm font-semibold">IVR</p>
                    <p className="text-red-100 text-xs mt-1">24/7 Support</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                {t("Toll Free AI-Assistant") || "Need Immediate Help?"}
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                {t("IVR") || "Call our 24/7 Interactive Voice Response system for instant support and guidance on mental wellness."}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={onTollFreeClick}
                  size="lg"
                  className="gap-2 bg-red-600 hover:bg-red-700"
                >
                  <Phone className="h-4 w-4" />
                  {t("Call Now") || "Call Now"}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 border-red-300 text-red-600 hover:bg-red-50 dark:border-red-700 dark:hover:bg-red-950/20"
                >
                  {t("home.learnMore") || "Learn More"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const { t, language } = useLanguage()
  const features = [
    {
      icon: <Brain className="h-10 w-10 text-primary" />,
      title: t("home.personalizedTitle"),
      description: t("home.personalizedDesc"),
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: t("home.expertsTitle"),
      description: t("home.expertsDesc"),
    },
    {
      icon: <Smile className="h-10 w-10 text-primary" />,
      title: t("home.gamesTitle"),
      description: t("home.gamesDesc"),
    },
    {
      icon: <Heart className="h-10 w-10 text-primary" />,
      title: t("home.trackingTitle"),
      description: t("home.trackingDesc"),
    },
  ]

  return (
    <section id="features" className="py-20 bg-muted/50" lang={language}>
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("home.featuresTitle")}</h2>
          <p className="text-xl text-muted-foreground">
            {t("home.featuresSubtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-none shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <div className="mb-4 transform transition-transform hover:scale-110 duration-300">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="group">
            <Link href="/games">
              {t("home.exploreGames")}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  const { t, language } = useLanguage()
  const benefits = [
    t("home.benefit1"),
    t("home.benefit2"),
    t("home.benefit3"),
    t("home.benefit4"),
  ]

  return (
    <section id="about" className="py-20" lang={language}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full z-0 animate-pulse"></div>
            <div
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full z-0 animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl transform transition-transform hover:scale-[1.02] duration-500">
              <Image
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop"
                alt="Our mission - people supporting mental wellness"
                width={600}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">{t("home.missionTitle")}</h2>
            <p className="text-lg text-muted-foreground">
              {t("home.missionDesc1")}
            </p>
            <p className="text-lg text-muted-foreground">
              {t("home.missionDesc2")}
            </p>

            <div className="space-y-3 pt-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-2 group">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 transition-transform group-hover:scale-110" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="group">
                {t("home.learnApproach")}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" asChild className="group">
                <Link href="/wellness-score">
                  {t("home.viewTracking")}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const { t, language } = useLanguage()
  const testimonials = [
    {
      quote:
        "The interactive games have been a game-changer for my anxiety. I can actually see my progress through the wellness score tracking, which keeps me motivated.",
      author: "Sarah J.",
      role: "Member for 8 months",
    },
    {
      quote:
        "I was skeptical at first, but the holistic approach to wellness helped me address issues I didn't even realize were affecting my mental health. The mindfulness games are my favorite.",
      author: "Michael T.",
      role: "Member for 1 year",
    },
    {
      quote:
        "Being able to track my wellness score over time has given me incredible insights into what triggers my stress. The games make mental health work feel less like a chore.",
      author: "Elena R.",
      role: "Member for 6 months",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-muted/50" lang={language}>
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("home.testimonialsTitle")}</h2>
          <p className="text-xl text-muted-foreground">
            {t("home.testimonialsSubtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-none shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary/20">
                    <Image
                      src={[
                        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=128&h=128&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128&h=128&fit=crop&crop=face"
                      ][index]}
                      alt={testimonial.author}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <CardTitle className="text-center">{testimonial.author}</CardTitle>
                <CardDescription className="text-center">{testimonial.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  const { t, language } = useLanguage()
  const services = [
    {
      title: t("home.individualTherapy"),
      description: t("home.individualDesc"),
      price: "$85",
      period: "per session",
      image: "/Individual.jpg",
    },
    {
      title: t("home.interactiveGames"),
      description: t("home.interactiveDesc"),
      price: "$45",
      period: "per month",
      image: "/InteractiveGames.avif",
    },
    {
      title: t("home.wellnessPrograms"),
      description: t("home.wellnessDesc"),
      price: "$299",
      period: "per program",
      image: "/WellnessPrograms.avif",
    },
  ]

  return (
    <section id="services" className="py-20" lang={language}>
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("home.servicesTitle")}</h2>
          <p className="text-xl text-muted-foreground">
            {t("home.servicesSubtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-none shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="h-40 bg-muted flex items-center justify-center overflow-hidden">
                <Image
                  src={service.image || "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=240&h=160&fit=crop"}
                  alt={service.title}
                  width={400}
                  height={160}
                  className="w-full h-full object-cover transition-transform hover:scale-110 duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>
                  <div className="flex items-baseline mt-4">
                    <span className="text-3xl font-bold text-primary">{service.price}</span>
                    <span className="ml-1 text-muted-foreground">{service.period}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{service.description}</p>
                <Button className="w-full group">
                  {t("home.learnMore")}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const { t, language } = useLanguage()
  return (
    <section id="contact" className="py-20 bg-muted/50" lang={language}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">{t("home.contactTitle")}</h2>
            <p className="text-lg text-muted-foreground">
              {t("home.contactDesc")}
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 group">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center transition-transform group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">{t("home.emailUs")}</p>
                  <p className="text-muted-foreground">hello@mindfulspace.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3 group">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center transition-transform group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">{t("home.callUs")}</p>
                  <p className="text-muted-foreground">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center gap-3 group">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center transition-transform group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">{t("home.visitUs")}</p>
                  <p className="text-muted-foreground">123 Wellness Street, Mindful City</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="border-none shadow-lg transform transition-all duration-300 hover:shadow-xl">
            <CardHeader>
              <CardTitle>{t("home.getInTouch")}</CardTitle>
              <CardDescription>{t("home.getInTouchDesc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="first-name" className="text-sm font-medium">
                      {t("home.firstName")}
                    </label>
                    <Input
                      id="first-name"
                      placeholder={t("home.enterFirstName")}
                      className="transition-all focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="last-name" className="text-sm font-medium">
                      {t("home.lastName")}
                    </label>
                    <Input
                      id="last-name"
                      placeholder={t("home.enterLastName")}
                      className="transition-all focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    {t("home.email")}
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t("home.enterEmail")}
                    className="transition-all focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    {t("home.phone")}
                  </label>
                  <Input
                    id="phone"
                    placeholder={t("home.enterPhone")}
                    className="transition-all focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    {t("home.message")}
                  </label>
                  <Textarea
                    id="message"
                    placeholder={t("home.howCanHelp")}
                    rows={4}
                    className="transition-all focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <Button type="submit" className="w-full group">
                  {t("home.sendMessage")}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-muted py-12 border-t">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">MindfulSpace</span>
            </div>
            <p className="text-muted-foreground">
              Empowering individuals on their journey to mental wellness through personalized care, interactive games,
              and progress tracking.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/games" className="text-muted-foreground hover:text-primary transition-colors">
                  Interactive Games
                </Link>
              </li>
              <li>
                <Link href="/wellness-score" className="text-muted-foreground hover:text-primary transition-colors">
                  Wellness Score
                </Link>
              </li>
              <li>
                <Link href="/edutech" className="text-muted-foreground hover:text-primary transition-colors">
                  EduTech
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Wellness Guide
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Mental Health Tips
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-4">Subscribe</h3>
            <p className="text-muted-foreground mb-4">Join our newsletter for mental wellness tips and updates.</p>
            <form className="space-y-2">
              <Input
                placeholder="Enter your email"
                type="email"
                className="transition-all focus:ring-2 focus:ring-primary/20"
              />
              <Button className="w-full group">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} MindfulSpace. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
