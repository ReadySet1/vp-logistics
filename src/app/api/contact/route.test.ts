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
  return new NextRequest("http://localhost:3000/api/contact", {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
    },
  })
}

const validContactData = {
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  company: "Test Corp",
  message: "Hello, I need help with logistics.",
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("validation - required fields", () => {
    it("should return 400 when firstName is missing", async () => {
      const { firstName, ...data } = validContactData
      const request = createMockRequest(data)

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("All fields are required")
    })

    it("should return 400 when lastName is missing", async () => {
      const { lastName, ...data } = validContactData
      const request = createMockRequest(data)

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("All fields are required")
    })

    it("should return 400 when email is missing", async () => {
      const { email, ...data } = validContactData
      const request = createMockRequest(data)

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("All fields are required")
    })

    it("should return 400 when company is missing", async () => {
      const { company, ...data } = validContactData
      const request = createMockRequest(data)

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("All fields are required")
    })

    it("should return 400 when message is missing", async () => {
      const { message, ...data } = validContactData
      const request = createMockRequest(data)

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("All fields are required")
    })

    it("should return 400 when all fields are empty strings", async () => {
      const request = createMockRequest({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        message: "",
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("All fields are required")
    })
  })

  describe("validation - email format", () => {
    it("should return 400 for email without @", async () => {
      const request = createMockRequest({
        ...validContactData,
        email: "invalid-email",
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("Invalid email format")
    })

    it("should return 400 for email without domain", async () => {
      const request = createMockRequest({
        ...validContactData,
        email: "test@",
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("Invalid email format")
    })

    it("should return 400 for email with spaces", async () => {
      const request = createMockRequest({
        ...validContactData,
        email: "test @example.com",
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("Invalid email format")
    })

    it("should return 400 for email without TLD", async () => {
      const request = createMockRequest({
        ...validContactData,
        email: "test@example",
      })

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(400)
      expect(json.error).toBe("Invalid email format")
    })
  })

  describe("successful submission", () => {
    it("should return 200 with success message for valid data", async () => {
      const request = createMockRequest(validContactData)

      const response = await POST(request)
      const json = await response.json()

      expect(response.status).toBe(200)
      expect(json.success).toBe(true)
      expect(json.message).toBe("Thank you for your message. We'll get back to you within 24 hours.")
    })

    it("should accept valid email formats", async () => {
      const validEmails = [
        "test@example.com",
        "user.name@domain.org",
        "user+tag@example.co.uk",
        "firstname.lastname@company.com",
      ]

      for (const email of validEmails) {
        const request = createMockRequest({ ...validContactData, email })
        const response = await POST(request)
        expect(response.status).toBe(200)
      }
    })
  })

  describe("error handling", () => {
    it("should return 500 for malformed JSON", async () => {
      const request = new NextRequest("http://localhost:3000/api/contact", {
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
