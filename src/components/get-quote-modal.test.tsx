import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, waitFor } from "@/__tests__/utils/test-utils"
import { GetQuoteModal } from "./get-quote-modal"

// Mock framer-motion to avoid animation issues in tests
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <div {...props}>{children}</div>
    ),
  },
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}))

describe("GetQuoteModal", () => {
  const mockOnClose = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    global.fetch = vi.fn()
  })

  describe("rendering", () => {
    it("should not render when isOpen is false", () => {
      render(<GetQuoteModal isOpen={false} onClose={mockOnClose} />)
      expect(screen.queryByText("Get a Custom Quote")).not.toBeInTheDocument()
    })

    it("should render when isOpen is true", () => {
      render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      expect(screen.getByText("Get a Custom Quote")).toBeInTheDocument()
    })

    it("should render form description", () => {
      render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      expect(
        screen.getByText(/Fill out the form below and we'll get back to you within 24 hours/)
      ).toBeInTheDocument()
    })

    it("should render all form sections", () => {
      render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      expect(screen.getByText("Contact Information")).toBeInTheDocument()
      expect(screen.getByText("Service Details")).toBeInTheDocument()
      expect(screen.getByText("Location Details")).toBeInTheDocument()
    })

    it("should render all form fields", () => {
      render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      expect(screen.getByPlaceholderText("Full Name *")).toBeInTheDocument()
      expect(screen.getByPlaceholderText("Email Address *")).toBeInTheDocument()
      expect(screen.getByPlaceholderText("Phone Number *")).toBeInTheDocument()
      expect(screen.getByPlaceholderText("Company Name *")).toBeInTheDocument()
      expect(screen.getByPlaceholderText("Estimated Volume (packages/day) *")).toBeInTheDocument()
      expect(screen.getByPlaceholderText("Pickup Location/Area *")).toBeInTheDocument()
      expect(screen.getByPlaceholderText("Delivery Location/Area *")).toBeInTheDocument()
      expect(
        screen.getByPlaceholderText(
          "Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
        )
      ).toBeInTheDocument()
    })

    it("should render service type select with options", () => {
      render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      const select = screen.getByRole("combobox")
      expect(select).toBeInTheDocument()
      expect(screen.getByText("Select Service Type *")).toBeInTheDocument()
      expect(screen.getByText("Last-Mile Delivery")).toBeInTheDocument()
      expect(screen.getByText("Driver Dispatch Services")).toBeInTheDocument()
      expect(screen.getByText("Route Optimization")).toBeInTheDocument()
      expect(screen.getByText("Full Logistics Management")).toBeInTheDocument()
    })

    it("should render submit and cancel buttons", () => {
      render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      expect(screen.getByRole("button", { name: "Request Quote" })).toBeInTheDocument()
      expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument()
    })
  })

  describe("modal behavior", () => {
    it("should call onClose when close button is clicked", async () => {
      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      const closeButton = screen.getByRole("button", { name: "Close" })
      await user.click(closeButton)
      expect(mockOnClose).toHaveBeenCalledTimes(1)
    })

    it("should call onClose when Cancel button is clicked", async () => {
      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      const cancelButton = screen.getByRole("button", { name: "Cancel" })
      await user.click(cancelButton)
      expect(mockOnClose).toHaveBeenCalledTimes(1)
    })

    it("should call onClose when backdrop is clicked", async () => {
      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      // The backdrop has onClick={onClose}
      const backdrop = document.querySelector(".backdrop-blur-md")
      if (backdrop) {
        await user.click(backdrop)
        expect(mockOnClose).toHaveBeenCalledTimes(1)
      }
    })
  })

  describe("form state management", () => {
    it("should update form data when input changes", async () => {
      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)

      const nameInput = screen.getByPlaceholderText("Full Name *")
      await user.type(nameInput, "John Doe")
      expect(nameInput).toHaveValue("John Doe")
    })

    it("should update email field", async () => {
      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)

      const emailInput = screen.getByPlaceholderText("Email Address *")
      await user.type(emailInput, "john@example.com")
      expect(emailInput).toHaveValue("john@example.com")
    })

    it("should update service type select", async () => {
      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)

      const select = screen.getByRole("combobox")
      await user.selectOptions(select, "last-mile")
      expect(select).toHaveValue("last-mile")
    })

    it("should update textarea", async () => {
      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)

      const textarea = screen.getByPlaceholderText(
        "Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
      )
      await user.type(textarea, "50 boxes, fragile items")
      expect(textarea).toHaveValue("50 boxes, fragile items")
    })
  })

  describe("form submission", () => {
    it("should show loading state during submission", async () => {
      vi.mocked(global.fetch).mockImplementation(
        () => new Promise((resolve) => setTimeout(() => resolve(new Response()), 100))
      )

      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)

      // Fill required fields
      await user.type(screen.getByPlaceholderText("Full Name *"), "John Doe")
      await user.type(screen.getByPlaceholderText("Email Address *"), "john@example.com")
      await user.type(screen.getByPlaceholderText("Phone Number *"), "555-123-4567")
      await user.type(screen.getByPlaceholderText("Company Name *"), "Test Corp")
      await user.selectOptions(screen.getByRole("combobox"), "last-mile")
      await user.type(screen.getByPlaceholderText("Estimated Volume (packages/day) *"), "100")
      await user.type(screen.getByPlaceholderText("Pickup Location/Area *"), "Los Angeles")
      await user.type(screen.getByPlaceholderText("Delivery Location/Area *"), "San Francisco")
      await user.type(
        screen.getByPlaceholderText(
          "Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
        ),
        "Small packages"
      )

      // Submit form
      const submitButton = screen.getByRole("button", { name: "Request Quote" })
      await user.click(submitButton)

      // Check loading state
      expect(screen.getByRole("button", { name: "Submitting..." })).toBeInTheDocument()
      expect(screen.getByRole("button", { name: "Submitting..." })).toBeDisabled()
    })

    it("should show success message on successful submission", async () => {
      vi.mocked(global.fetch).mockResolvedValue(
        new Response(JSON.stringify({ success: true }), { status: 200 })
      )

      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)

      // Fill required fields
      await user.type(screen.getByPlaceholderText("Full Name *"), "John Doe")
      await user.type(screen.getByPlaceholderText("Email Address *"), "john@example.com")
      await user.type(screen.getByPlaceholderText("Phone Number *"), "555-123-4567")
      await user.type(screen.getByPlaceholderText("Company Name *"), "Test Corp")
      await user.selectOptions(screen.getByRole("combobox"), "last-mile")
      await user.type(screen.getByPlaceholderText("Estimated Volume (packages/day) *"), "100")
      await user.type(screen.getByPlaceholderText("Pickup Location/Area *"), "Los Angeles")
      await user.type(screen.getByPlaceholderText("Delivery Location/Area *"), "San Francisco")
      await user.type(
        screen.getByPlaceholderText(
          "Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
        ),
        "Small packages"
      )

      // Submit form
      await user.click(screen.getByRole("button", { name: "Request Quote" }))

      // Check success message
      await waitFor(() => {
        expect(
          screen.getByText(/Quote request submitted successfully/)
        ).toBeInTheDocument()
      })
    })

    it("should show error message on failed submission", async () => {
      vi.mocked(global.fetch).mockResolvedValue(
        new Response(JSON.stringify({ error: "Failed" }), { status: 400 })
      )

      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)

      // Fill required fields
      await user.type(screen.getByPlaceholderText("Full Name *"), "John Doe")
      await user.type(screen.getByPlaceholderText("Email Address *"), "john@example.com")
      await user.type(screen.getByPlaceholderText("Phone Number *"), "555-123-4567")
      await user.type(screen.getByPlaceholderText("Company Name *"), "Test Corp")
      await user.selectOptions(screen.getByRole("combobox"), "last-mile")
      await user.type(screen.getByPlaceholderText("Estimated Volume (packages/day) *"), "100")
      await user.type(screen.getByPlaceholderText("Pickup Location/Area *"), "Los Angeles")
      await user.type(screen.getByPlaceholderText("Delivery Location/Area *"), "San Francisco")
      await user.type(
        screen.getByPlaceholderText(
          "Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
        ),
        "Small packages"
      )

      // Submit form
      await user.click(screen.getByRole("button", { name: "Request Quote" }))

      // Check error message
      await waitFor(() => {
        expect(
          screen.getByText(/Something went wrong. Please try again/)
        ).toBeInTheDocument()
      })
    })

    it("should clear form after successful submission", async () => {
      vi.mocked(global.fetch).mockResolvedValue(
        new Response(JSON.stringify({ success: true }), { status: 200 })
      )

      const { user } = render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)

      // Fill required fields
      await user.type(screen.getByPlaceholderText("Full Name *"), "John Doe")
      await user.type(screen.getByPlaceholderText("Email Address *"), "john@example.com")
      await user.type(screen.getByPlaceholderText("Phone Number *"), "555-123-4567")
      await user.type(screen.getByPlaceholderText("Company Name *"), "Test Corp")
      await user.selectOptions(screen.getByRole("combobox"), "last-mile")
      await user.type(screen.getByPlaceholderText("Estimated Volume (packages/day) *"), "100")
      await user.type(screen.getByPlaceholderText("Pickup Location/Area *"), "Los Angeles")
      await user.type(screen.getByPlaceholderText("Delivery Location/Area *"), "San Francisco")
      await user.type(
        screen.getByPlaceholderText(
          "Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
        ),
        "Small packages"
      )

      // Submit form
      await user.click(screen.getByRole("button", { name: "Request Quote" }))

      // Wait for form to be cleared
      await waitFor(() => {
        expect(screen.getByPlaceholderText("Full Name *")).toHaveValue("")
        expect(screen.getByPlaceholderText("Email Address *")).toHaveValue("")
      })
    })
  })

  describe("accessibility", () => {
    it("should have accessible close button with sr-only text", () => {
      render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      const closeButton = screen.getByRole("button", { name: "Close" })
      expect(closeButton).toBeInTheDocument()
    })

    it("should have required attributes on required fields", () => {
      render(<GetQuoteModal isOpen={true} onClose={mockOnClose} />)
      const nameInput = screen.getByPlaceholderText("Full Name *")
      expect(nameInput).toBeRequired()
    })
  })
})
