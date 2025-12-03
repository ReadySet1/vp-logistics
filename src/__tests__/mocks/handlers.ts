import { http, HttpResponse } from "msw"

interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  company: string
  message: string
}

interface QuoteRequestData {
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

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const handlers = [
  // Contact API mock
  http.post("/api/contact", async ({ request }) => {
    const body = (await request.json()) as ContactFormData

    // Validate required fields
    if (!body.firstName || !body.lastName || !body.email || !body.company || !body.message) {
      return HttpResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Validate email format
    if (!emailRegex.test(body.email)) {
      return HttpResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    return HttpResponse.json({
      success: true,
      message: "Thank you for your message. We'll get back to you within 24 hours.",
    })
  }),

  // Quote API mock
  http.post("/api/quote", async ({ request }) => {
    const body = (await request.json()) as QuoteRequestData

    // Validate required fields
    if (
      !body.name ||
      !body.email ||
      !body.phone ||
      !body.company ||
      !body.serviceType ||
      !body.pickupLocation ||
      !body.deliveryLocation ||
      !body.packageDetails ||
      !body.estimatedVolume
    ) {
      return HttpResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Validate email format
    if (!emailRegex.test(body.email)) {
      return HttpResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    return HttpResponse.json({
      success: true,
      message: "Thank you for your quote request. We'll get back to you within 24 hours.",
    })
  }),
]
