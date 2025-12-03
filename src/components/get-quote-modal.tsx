"use client"

import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Package, Truck, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface GetQuoteModalProps {
  isOpen: boolean
  onClose: () => void
}

interface QuoteFormData {
  name: string
  email: string
  phone: string
  company: string
  serviceType: string
  pickupLocation: string
  deliveryLocation: string
  packageDetails: string
  estimatedVolume: string
}

export function GetQuoteModal({ isOpen, onClose }: GetQuoteModalProps) {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceType: "",
    pickupLocation: "",
    deliveryLocation: "",
    packageDetails: "",
    estimatedVolume: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          serviceType: "",
          pickupLocation: "",
          deliveryLocation: "",
          packageDetails: "",
          estimatedVolume: "",
        })
        setTimeout(() => {
          onClose()
          setSubmitStatus("idle")
        }, 2000)
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      console.error("Quote form submission error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: keyof QuoteFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [field]: e.target.value })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop - darker navy tint with more blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/40 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="pointer-events-auto w-full max-w-4xl max-h-[90vh] overflow-auto"
            >
              <Card className="relative shadow-2xl border-0">
                <button
                  onClick={onClose}
                  className="absolute right-6 top-6 w-10 h-10 rounded-full bg-muted flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <X className="h-5 w-5" />
                  <span className="sr-only">Close</span>
                </button>

                <CardHeader className="pt-10 pb-4">
                  <CardTitle className="text-2xl">Get a Custom Quote</CardTitle>
                  <CardDescription className="text-base mt-2">
                    Fill out the form below and we&apos;ll get back to you within 24 hours with a customized quote for your
                    logistics needs.
                  </CardDescription>
                </CardHeader>

                <CardContent className="pb-10">
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Contact Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Package className="h-4 w-4 text-primary" />
                        </div>
                        Contact Information
                      </h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          placeholder="Full Name *"
                          required
                          value={formData.name}
                          onChange={handleChange("name")}
                        />
                        <Input
                          type="email"
                          placeholder="Email Address *"
                          required
                          value={formData.email}
                          onChange={handleChange("email")}
                        />
                        <Input
                          type="tel"
                          placeholder="Phone Number *"
                          required
                          value={formData.phone}
                          onChange={handleChange("phone")}
                        />
                        <Input
                          placeholder="Company Name *"
                          required
                          value={formData.company}
                          onChange={handleChange("company")}
                        />
                      </div>
                    </div>

                    {/* Service Details */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Truck className="h-4 w-4 text-primary" />
                        </div>
                        Service Details
                      </h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <select
                            className="flex h-12 w-full rounded-lg border border-border/60 bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-0 focus-visible:border-primary/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
                            required
                            value={formData.serviceType}
                            onChange={handleChange("serviceType")}
                          >
                            <option value="">Select Service Type *</option>
                            <option value="last-mile">Last-Mile Delivery</option>
                            <option value="driver-dispatch">Driver Dispatch Services</option>
                            <option value="route-optimization">Route Optimization</option>
                            <option value="full-logistics">Full Logistics Management</option>
                          </select>
                        </div>
                        <Input
                          placeholder="Estimated Volume (packages/day) *"
                          required
                          value={formData.estimatedVolume}
                          onChange={handleChange("estimatedVolume")}
                        />
                      </div>
                    </div>

                    {/* Location Details */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <MapPin className="h-4 w-4 text-primary" />
                        </div>
                        Location Details
                      </h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          placeholder="Pickup Location/Area *"
                          required
                          value={formData.pickupLocation}
                          onChange={handleChange("pickupLocation")}
                        />
                        <Input
                          placeholder="Delivery Location/Area *"
                          required
                          value={formData.deliveryLocation}
                          onChange={handleChange("deliveryLocation")}
                        />
                      </div>
                    </div>

                    {/* Additional Details */}
                    <div className="space-y-4">
                      <Textarea
                        placeholder="Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
                        required
                        value={formData.packageDetails}
                        onChange={handleChange("packageDetails")}
                      />
                    </div>

                    {/* Status Messages */}
                    {submitStatus === "success" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-primary bg-primary/5 p-4 rounded-lg border border-primary/10"
                      >
                        Quote request submitted successfully! We&apos;ll contact you within 24 hours.
                      </motion.div>
                    )}
                    {submitStatus === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-destructive bg-destructive/5 p-4 rounded-lg border border-destructive/10"
                      >
                        Something went wrong. Please try again or contact us directly.
                      </motion.div>
                    )}

                    {/* Submit Button */}
                    <div className="flex gap-4 pt-4">
                      <Button type="button" variant="outline" onClick={onClose} size="lg" className="flex-1">
                        Cancel
                      </Button>
                      <Button type="submit" size="lg" className="flex-1" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Request Quote"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

