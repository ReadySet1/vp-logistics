import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@/__tests__/utils/test-utils"
import { Button } from "./button"
import { createRef } from "react"

describe("Button", () => {
  describe("rendering", () => {
    it("should render with children", () => {
      render(<Button>Click me</Button>)
      expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument()
    })

    it("should render as a button element by default", () => {
      render(<Button>Test</Button>)
      expect(screen.getByRole("button")).toBeInTheDocument()
    })
  })

  describe("variants", () => {
    it("should render with default variant", () => {
      render(<Button>Default</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("bg-primary")
    })

    it("should render with destructive variant", () => {
      render(<Button variant="destructive">Destructive</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("bg-destructive")
    })

    it("should render with outline variant", () => {
      render(<Button variant="outline">Outline</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("border")
      expect(button).toHaveClass("bg-transparent")
    })

    it("should render with secondary variant", () => {
      render(<Button variant="secondary">Secondary</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("bg-muted")
    })

    it("should render with ghost variant", () => {
      render(<Button variant="ghost">Ghost</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("hover:bg-muted")
    })

    it("should render with link variant", () => {
      render(<Button variant="link">Link</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("underline-offset-4")
    })

    it("should render with subtle variant", () => {
      render(<Button variant="subtle">Subtle</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("bg-primary/10")
    })

    it("should render with accent variant", () => {
      render(<Button variant="accent">Accent</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("bg-accent")
    })
  })

  describe("sizes", () => {
    it("should render with default size", () => {
      render(<Button>Default Size</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("h-11")
    })

    it("should render with sm size", () => {
      render(<Button size="sm">Small</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("h-9")
    })

    it("should render with lg size", () => {
      render(<Button size="lg">Large</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("h-12")
    })

    it("should render with xl size", () => {
      render(<Button size="xl">Extra Large</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("h-14")
    })

    it("should render with icon size", () => {
      render(<Button size="icon">Icon</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("h-11")
      expect(button).toHaveClass("w-11")
    })
  })

  describe("asChild", () => {
    it("should render as child element when asChild is true", () => {
      render(
        <Button asChild>
          <a href="/test">Link Button</a>
        </Button>
      )
      const link = screen.getByRole("link", { name: "Link Button" })
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute("href", "/test")
    })
  })

  describe("props", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLButtonElement>()
      render(<Button ref={ref}>Ref Button</Button>)
      expect(ref.current).toBeInstanceOf(HTMLButtonElement)
    })

    it("should apply custom className", () => {
      render(<Button className="custom-class">Custom</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveClass("custom-class")
    })

    it("should be disabled when disabled prop is true", () => {
      render(<Button disabled>Disabled</Button>)
      const button = screen.getByRole("button")
      expect(button).toBeDisabled()
    })

    it("should handle onClick events", async () => {
      const handleClick = vi.fn()
      const { user } = render(<Button onClick={handleClick}>Click</Button>)

      await user.click(screen.getByRole("button"))
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it("should not trigger onClick when disabled", async () => {
      const handleClick = vi.fn()
      const { user } = render(
        <Button disabled onClick={handleClick}>
          Disabled
        </Button>
      )

      await user.click(screen.getByRole("button"))
      expect(handleClick).not.toHaveBeenCalled()
    })

    it("should support type attribute", () => {
      render(<Button type="submit">Submit</Button>)
      const button = screen.getByRole("button")
      expect(button).toHaveAttribute("type", "submit")
    })
  })
})
