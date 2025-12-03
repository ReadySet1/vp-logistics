import { describe, it, expect, vi, beforeEach } from "vitest"
import { POST } from "./route"
import { NextRequest } from "next/server"

// Mock Resend
vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: vi.fn().mockResolvedValue({ id: "test-id" }),
    },
  })),
}))

function createMockRequest(body: object): NextRequest {
  return new NextRequest("http://localhost:3000/api/quote", {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
    },
  })
}

const validQuoteData = {
  name: "John Doe",
  email: "john@example.com",
  phone: "555-123-4567",
  company: "Test Corp",
  serviceType: "last-mile",
  pickupLocation: "123 Main St, City, State 12345",
  deliveryLocation: "456 Oak Ave, Town, State 67890",
  packageDetails: "50 boxes, average weight 10 lbs each",
  estimatedVolume: "500 packages per week",
}

describe("POST /api/quote", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("validation - required fields", () => {
    const requiredFields = [
      "name",
      "email",
      "phone",
      "company",
      "serviceType",
      "pickupLocation",
      "deliveryLocation",
      "packageDetails",
      "estimatedVolume",
    ] as const

    requiredFields.forEach((field) => {
      it(`should return 400 when ${field} is missing`, async () => {
        const data = { ...validQuoteData }
        delete (data as Record<string, unknown>)[field]
        const request = createMockRequest(data)

        const response = await POST(request)
        const json = await response.json()

        expect(response.status).toBe(400)
        expect(json.error).toBe("All fields are required")
      })

      it(`should return 400 when ${field} is empty string`, async () => {
        const request = createMockRequest({
          ...validQuoteData,
          [field]: "",
        })

        const response = await POST(request)
        const json = await response.json()

        expect(response.status).toBe(400)
        expect(json.error).toBe("All fields are required")
      })
    })
  })

  describe("validation - email format", () => {
    it("should return 400 for email without @", async () => {
      const request = createMockRequest({
        ...validQuoteData,
        email: "invalid-email",
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("Invalid email format")
    })

    it("should return 400 for email without domain", async () => {
      const request = createMockRequest({
        ...validQuoteData,
        email: "test@",
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("Invalid email format")
    })

    it("should return 400 for email with spaces", async () => {
      const request = createMockRequest({
        ...validQuoteData,
        email: "test @example.com",
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("Invalid email format")
    })
  })

  describe("successful submission", () => {
    it("should return 200 with success message for valid data", async () => {
      const request = createMockRequest(validQuoteData)

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(200)
      expect(json.success).toBe(true)
      expect(json.message).toBe(
        "Thank you for your quote request. We'll get back to you within 24 hours."
      )
    })

    it("should accept all service types", async () => {
      const serviceTypes = ["last-mile", "driver-dispatch", "route-optimization", "full-logistics"]

      for (const serviceType of serviceTypes) {
        const request = createMockRequest({ ...validQuoteData, serviceType })
        const response = await POST(request)
        expect(response.status).toBe(200)
      }
    })
  })

  describe("error handling", () => {
    it("should return 500 for malformed JSON", async () => {
      const request = new NextRequest("http://localhost:3000/api/quote", {
        method: "POST",
        body: "not valid json",
        headers: {
          "Content-Type": "application/json",
        },
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(500)
      expect(json.error).toBe("Internal server error")
    })
  })
})
