"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Clock, Shield, MapPin, Users, CheckCircle, Phone, Mail, ArrowRight, Package } from "lucide-react"
import { useState, type FormEvent } from "react"
import { Logo } from "@/components/logo"
import { GetQuoteModal } from "@/components/get-quote-modal"
import { LionWatermark } from "@/components/lion-watermark"
import { motion } from "framer-motion"

export default function VPLogisticsLanding() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          company: "",
          message: "",
        })
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container flex h-20 items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
              Services
            </a>
            <a href="#process" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
              Process
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
              About
            </a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
              Contact
            </a>
          </nav>
          <Button variant="accent" onClick={() => setIsQuoteModalOpen(true)}>
            Get Quote
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-28 lg:py-40 overflow-hidden">
        {/* Lion Watermark Background */}
        <LionWatermark variant="hero" />

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-transparent pointer-events-none" />

        <div className="container relative">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="subtle" className="mb-6">
                Professional Last-Mile Delivery Solutions
              </Badge>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
            >
              Reliable Logistics
              <span className="block mt-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                You Can Trust
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 text-lg sm:text-xl leading-8 text-muted-foreground max-w-2xl mx-auto"
            >
              Leading logistics partner specializing in efficient package delivery, driver management, and comprehensive
              supply chain solutions with advanced tracking and professional service.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-12 flex items-center justify-center gap-x-6"
            >
              <Button size="xl" variant="accent" onClick={() => setIsQuoteModalOpen(true)}>
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="ghost" size="lg" className="h-14 px-10 text-muted-foreground hover:text-primary">
                Learn More
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 lg:py-32">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Comprehensive Logistics Services</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              From driver dispatch to quality assurance, we handle every aspect of your delivery needs
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Driver Dispatch Services",
                description: "Comprehensive morning dispatch including route optimization and system finalization",
                features: ["Route optimization", "Address verification", "Dashboard management"],
                badge: "5:51 AM - 9:04 AM",
                delay: 0,
              },
              {
                icon: MapPin,
                title: "Package Delivery Management",
                description: "Real-time tracking and professional delivery with quality assurance protocols",
                features: ["Real-time tracking", "Quality assurance", "Damage prevention"],
                badge: "Continuous Monitoring",
                delay: 0.1,
              },
              {
                icon: Shield,
                title: "24/7 Problem Resolution",
                description: "Immediate response to driver inquiries and delivery issues with emergency protocols",
                features: ["Emergency protocols", "Technical support", "Real-time assistance"],
                badge: "9:00 AM - End of Day",
                delay: 0.2,
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: service.delay }}
              >
                <Card className="relative overflow-hidden h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-gradient-to-b from-card to-muted/30">
                  {/* Subtle top accent line with red */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-primary/60 to-primary/20" />

                  <CardHeader className="text-center pt-10 pb-4">
                    <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="mt-3 leading-relaxed">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pb-10">
                    <ul className="space-y-3 text-sm">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center justify-center gap-3">
                          <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Badge variant="outline" className="mt-6 text-xs font-normal">
                      {service.badge}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section id="process" className="py-24 lg:py-32 bg-gradient-to-b from-muted/40 to-background">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Quality Process</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              6-step quality assurance process ensuring accurate package tracking and delivery
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { step: 1, title: "Package Verification", desc: "Ensure all packages are scanned into the system" },
              { step: 2, title: "Financial Compliance", desc: "Proper scanning ensures payment and avoids penalties" },
              { step: 3, title: "Re-scan Safety Protocol", desc: "When in doubt, re-scan packages for safety" },
              {
                step: 4,
                title: "Scanning Troubleshooting",
                desc: "Adjust phone angle or lighting for better scanning",
              },
              { step: 5, title: "Label Replacement", desc: "Handle damaged or invalid labels through operations" },
              { step: 6, title: "Damage Control", desc: "Immediate handling of damaged or leaking packages" },
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: item.step * 0.05 }}
              >
                <Card className="text-center h-full border border-border/50 hover:border-primary/30 transition-colors duration-300">
                  <CardHeader className="pt-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: item.step * 0.05 + 0.2, type: "spring" }}
                      className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center font-bold text-xl mb-4 shadow-lg shadow-primary/20"
                    >
                      {item.step}
                    </motion.div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-10">
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing Banner */}
      <section className="py-24 lg:py-32">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-6xl"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/90">
              {/* Lion watermark in banner */}
              <LionWatermark variant="banner" />

              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />

              <div className="relative px-10 py-20 md:px-20 md:py-24">
                <div className="grid gap-12 md:grid-cols-2 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <Badge className="mb-6 bg-accent/90 text-white border-0">
                      Partner With Us
                    </Badge>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
                      Scale Your Business with Professional Logistics
                    </h2>
                    <p className="text-lg text-white/80 mb-10 leading-relaxed">
                      Join hundreds of businesses who trust VP Logistics for reliable, on-time delivery. Get started
                      today and experience the difference professional logistics makes.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button
                        size="xl"
                        className="bg-accent text-white hover:bg-accent/90 shadow-xl shadow-accent/30"
                        onClick={() => setIsQuoteModalOpen(true)}
                      >
                        Start Free Trial
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-white/30 text-white hover:bg-white/10 bg-transparent h-14 px-8"
                      >
                        Schedule Demo
                      </Button>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="relative"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      {[
                        { value: "99.8%", label: "On-Time Delivery", delay: 0.4 },
                        { value: "24/7", label: "Support Available", delay: 0.5 },
                        { value: "500+", label: "Happy Clients", delay: 0.6 },
                        { value: "5★", label: "Average Rating", delay: 0.7 },
                      ].map((stat, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: stat.delay }}
                        >
                          <Card className="bg-white/10 border-white/20 text-white backdrop-blur-sm hover:bg-white/15 transition-all duration-300">
                            <CardContent className="p-6 text-center">
                              <div className="text-3xl font-bold">{stat.value}</div>
                              <div className="text-sm text-white/70 mt-1">{stat.label}</div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 lg:py-32 bg-primary text-white relative overflow-hidden">
        {/* Large lion watermark */}
        <LionWatermark variant="contact" />

        <div className="container relative">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Ready to Get Started?</h2>
              <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
                Contact us today for professional logistics solutions tailored to your business needs
              </p>
            </div>

            <div className="grid gap-12 md:grid-cols-5">
              {/* Form - takes 3 columns */}
              <Card className="md:col-span-3 bg-white text-foreground border-0 shadow-2xl">
                <CardHeader className="pb-2">
                  <CardTitle className="text-2xl">Get in Touch</CardTitle>
                  <CardDescription>Send us a message and we&apos;ll respond within 24 hours</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <Input
                        placeholder="First Name"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      />
                      <Input
                        placeholder="Last Name"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      />
                    </div>
                    <Input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <Input
                      placeholder="Company Name"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                    <Textarea
                      placeholder="Tell us about your logistics needs..."
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                    {submitStatus === "success" && (
                      <div className="text-sm text-primary bg-primary/5 p-4 rounded-lg border border-primary/10">
                        Thank you! We&apos;ll get back to you within 24 hours.
                      </div>
                    )}
                    {submitStatus === "error" && (
                      <div className="text-sm text-destructive bg-destructive/5 p-4 rounded-lg border border-destructive/10">
                        Something went wrong. Please try again or contact us directly.
                      </div>
                    )}
                    <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact info - takes 2 columns */}
              <div className="md:col-span-2 space-y-10">
                <div>
                  <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">Business Hours</p>
                        <p className="text-white/70 text-sm">5:00 AM - 6:00 PM PST</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">Phone Support</p>
                        <p className="text-white/70 text-sm">Available during business hours</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">Email Support</p>
                        <p className="text-white/70 text-sm">24/7 response within 4 hours</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Service Areas</h3>
                  <p className="text-white/70 leading-relaxed">
                    We provide comprehensive logistics services across multiple regions with our professional driver
                    network and advanced tracking systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-16 lg:py-20">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4 space-y-6">
              <Logo />
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Professional last-mile delivery solutions with reliable, on-time service and advanced tracking.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-semibold mb-6 text-sm uppercase tracking-wider text-muted-foreground">Services</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Driver Dispatch</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Package Delivery</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Route Optimization</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Quality Assurance</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-semibold mb-6 text-sm uppercase tracking-wider text-muted-foreground">Company</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Our Process</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-semibold mb-6 text-sm uppercase tracking-wider text-muted-foreground">Support</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Driver Resources</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Technical Support</a></li>
                <li><a href="#" className="text-foreground hover:text-primary transition-colors">Emergency Contact</a></li>
              </ul>
            </div>
          </div>

          <Separator className="my-12 bg-border/50" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2024 VP Logistics. All rights reserved.</p>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Get Quote Modal */}
      <GetQuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </div>
  )
}
