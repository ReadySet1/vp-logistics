import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@/__tests__/utils/test-utils"
import { Textarea } from "./textarea"
import { createRef } from "react"

describe("Textarea", () => {
  describe("rendering", () => {
    it("should render a textarea element", () => {
      render(<Textarea />)
      expect(screen.getByRole("textbox")).toBeInTheDocument()
    })

    it("should render with placeholder", () => {
      render(<Textarea placeholder="Enter message..." />)
      expect(screen.getByPlaceholderText("Enter message...")).toBeInTheDocument()
    })
  })

  describe("props", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLTextAreaElement>()
      render(<Textarea ref={ref} />)
      expect(ref.current).toBeInstanceOf(HTMLTextAreaElement)
    })

    it("should apply custom className", () => {
      render(<Textarea className="custom-class" />)
      const textarea = screen.getByRole("textbox")
      expect(textarea).toHaveClass("custom-class")
    })

    it("should be disabled when disabled prop is true", () => {
      render(<Textarea disabled />)
      const textarea = screen.getByRole("textbox")
      expect(textarea).toBeDisabled()
    })

    it("should be required when required prop is true", () => {
      render(<Textarea required />)
      const textarea = screen.getByRole("textbox")
      expect(textarea).toBeRequired()
    })

    it("should have correct value", () => {
      render(<Textarea value="test value" onChange={() => {}} />)
      const textarea = screen.getByRole("textbox")
      expect(textarea).toHaveValue("test value")
    })

    it("should support rows attribute", () => {
      render(<Textarea rows={5} />)
      const textarea = screen.getByRole("textbox")
      expect(textarea).toHaveAttribute("rows", "5")
    })
  })

  describe("events", () => {
    it("should handle onChange events", async () => {
      const handleChange = vi.fn()
      const { user } = render(<Textarea onChange={handleChange} />)

      const textarea = screen.getByRole("textbox")
      await user.type(textarea, "hello")

      expect(handleChange).toHaveBeenCalled()
    })

    it("should handle onFocus events", async () => {
      const handleFocus = vi.fn()
      const { user } = render(<Textarea onFocus={handleFocus} />)

      const textarea = screen.getByRole("textbox")
      await user.click(textarea)

      expect(handleFocus).toHaveBeenCalledTimes(1)
    })

    it("should handle onBlur events", async () => {
      const handleBlur = vi.fn()
      const { user } = render(<Textarea onBlur={handleBlur} />)

      const textarea = screen.getByRole("textbox")
      await user.click(textarea)
      await user.tab()

      expect(handleBlur).toHaveBeenCalledTimes(1)
    })
  })

  describe("styling", () => {
    it("should have base styling classes", () => {
      render(<Textarea />)
      const textarea = screen.getByRole("textbox")
      expect(textarea).toHaveClass("flex")
      expect(textarea).toHaveClass("w-full")
      expect(textarea).toHaveClass("rounded-lg")
      expect(textarea).toHaveClass("resize-none")
    })

    it("should have min-height class", () => {
      render(<Textarea />)
      const textarea = screen.getByRole("textbox")
      expect(textarea).toHaveClass("min-h-[140px]")
    })
  })
})
