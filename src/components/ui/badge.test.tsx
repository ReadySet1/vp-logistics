import { describe, it, expect } from "vitest"
import { render, screen } from "@/__tests__/utils/test-utils"
import { Badge } from "./badge"

describe("Badge", () => {
  describe("rendering", () => {
    it("should render with children", () => {
      render(<Badge>New</Badge>)
      expect(screen.getByText("New")).toBeInTheDocument()
    })
  })

  describe("variants", () => {
    it("should render with default variant", () => {
      render(<Badge>Default</Badge>)
      const badge = screen.getByText("Default")
      expect(badge).toHaveClass("bg-primary")
      expect(badge).toHaveClass("text-primary-foreground")
    })

    it("should render with secondary variant", () => {
      render(<Badge variant="secondary">Secondary</Badge>)
      const badge = screen.getByText("Secondary")
      expect(badge).toHaveClass("bg-secondary")
      expect(badge).toHaveClass("text-secondary-foreground")
    })

    it("should render with destructive variant", () => {
      render(<Badge variant="destructive">Destructive</Badge>)
      const badge = screen.getByText("Destructive")
      expect(badge).toHaveClass("bg-destructive")
      expect(badge).toHaveClass("text-destructive-foreground")
    })

    it("should render with outline variant", () => {
      render(<Badge variant="outline">Outline</Badge>)
      const badge = screen.getByText("Outline")
      expect(badge).toHaveClass("text-foreground")
    })

    it("should render with subtle variant", () => {
      render(<Badge variant="subtle">Subtle</Badge>)
      const badge = screen.getByText("Subtle")
      expect(badge).toHaveClass("bg-primary/5")
      expect(badge).toHaveClass("text-primary")
    })

    it("should render with accent variant", () => {
      render(<Badge variant="accent">Accent</Badge>)
      const badge = screen.getByText("Accent")
      expect(badge).toHaveClass("bg-accent")
      expect(badge).toHaveClass("text-accent-foreground")
    })
  })

  describe("props", () => {
    it("should apply custom className", () => {
      render(<Badge className="custom-class">Custom</Badge>)
      const badge = screen.getByText("Custom")
      expect(badge).toHaveClass("custom-class")
    })

    it("should merge custom className with variant classes", () => {
      render(
        <Badge variant="secondary" className="custom-class">
          Merged
        </Badge>
      )
      const badge = screen.getByText("Merged")
      expect(badge).toHaveClass("custom-class")
      expect(badge).toHaveClass("bg-secondary")
    })
  })

  describe("styling", () => {
    it("should have base styling classes", () => {
      render(<Badge>Base</Badge>)
      const badge = screen.getByText("Base")
      expect(badge).toHaveClass("inline-flex")
      expect(badge).toHaveClass("items-center")
      expect(badge).toHaveClass("rounded-full")
      expect(badge).toHaveClass("border")
      expect(badge).toHaveClass("px-3")
      expect(badge).toHaveClass("py-1")
      expect(badge).toHaveClass("text-xs")
      expect(badge).toHaveClass("font-medium")
    })
  })
})
