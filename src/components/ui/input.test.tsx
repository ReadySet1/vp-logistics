import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@/__tests__/utils/test-utils"
import { Input } from "./input"
import { createRef } from "react"

describe("Input", () => {
  describe("rendering", () => {
    it("should render an input element", () => {
      render(<Input />)
      expect(screen.getByRole("textbox")).toBeInTheDocument()
    })

    it("should render with placeholder", () => {
      render(<Input placeholder="Enter text..." />)
      expect(screen.getByPlaceholderText("Enter text...")).toBeInTheDocument()
    })
  })

  describe("types", () => {
    it("should render with type text by default", () => {
      render(<Input />)
      const input = screen.getByRole("textbox")
      // When type is not set, the input behaves as type="text" but may not have the attribute
      // The getByRole("textbox") already confirms it's a text input
      expect(input.getAttribute("type") ?? "text").toBe("text")
    })

    it("should render with type email", () => {
      render(<Input type="email" />)
      const input = screen.getByRole("textbox")
      expect(input).toHaveAttribute("type", "email")
    })

    it("should render with type tel", () => {
      render(<Input type="tel" />)
      const input = screen.getByRole("textbox")
      expect(input).toHaveAttribute("type", "tel")
    })

    it("should render with type password", () => {
      render(<Input type="password" />)
      // Password inputs don't have textbox role
      const input = document.querySelector('input[type="password"]')
      expect(input).toBeInTheDocument()
    })
  })

  describe("props", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLInputElement>()
      render(<Input ref={ref} />)
      expect(ref.current).toBeInstanceOf(HTMLInputElement)
    })

    it("should apply custom className", () => {
      render(<Input className="custom-class" />)
      const input = screen.getByRole("textbox")
      expect(input).toHaveClass("custom-class")
    })

    it("should be disabled when disabled prop is true", () => {
      render(<Input disabled />)
      const input = screen.getByRole("textbox")
      expect(input).toBeDisabled()
    })

    it("should be required when required prop is true", () => {
      render(<Input required />)
      const input = screen.getByRole("textbox")
      expect(input).toBeRequired()
    })

    it("should have correct value", () => {
      render(<Input value="test value" onChange={() => {}} />)
      const input = screen.getByRole("textbox")
      expect(input).toHaveValue("test value")
    })
  })

  describe("events", () => {
    it("should handle onChange events", async () => {
      const handleChange = vi.fn()
      const { user } = render(<Input onChange={handleChange} />)

      const input = screen.getByRole("textbox")
      await user.type(input, "hello")

      expect(handleChange).toHaveBeenCalled()
    })

    it("should handle onFocus events", async () => {
      const handleFocus = vi.fn()
      const { user } = render(<Input onFocus={handleFocus} />)

      const input = screen.getByRole("textbox")
      await user.click(input)

      expect(handleFocus).toHaveBeenCalledTimes(1)
    })

    it("should handle onBlur events", async () => {
      const handleBlur = vi.fn()
      const { user } = render(<Input onBlur={handleBlur} />)

      const input = screen.getByRole("textbox")
      await user.click(input)
      await user.tab()

      expect(handleBlur).toHaveBeenCalledTimes(1)
    })
  })

  describe("styling", () => {
    it("should have base styling classes", () => {
      render(<Input />)
      const input = screen.getByRole("textbox")
      expect(input).toHaveClass("flex")
      expect(input).toHaveClass("h-12")
      expect(input).toHaveClass("w-full")
      expect(input).toHaveClass("rounded-lg")
    })
  })
})
