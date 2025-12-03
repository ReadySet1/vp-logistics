import { describe, it, expect } from "vitest"
import { render, screen } from "@/__tests__/utils/test-utils"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./card"
import { createRef } from "react"

describe("Card", () => {
  describe("rendering", () => {
    it("should render Card with children", () => {
      render(<Card>Card Content</Card>)
      expect(screen.getByText("Card Content")).toBeInTheDocument()
    })

    it("should render full card composition", () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Title</CardTitle>
            <CardDescription>Description</CardDescription>
          </CardHeader>
          <CardContent>Content</CardContent>
          <CardFooter>Footer</CardFooter>
        </Card>
      )

      expect(screen.getByText("Title")).toBeInTheDocument()
      expect(screen.getByText("Description")).toBeInTheDocument()
      expect(screen.getByText("Content")).toBeInTheDocument()
      expect(screen.getByText("Footer")).toBeInTheDocument()
    })
  })

  describe("Card component", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLDivElement>()
      render(<Card ref={ref}>Card</Card>)
      expect(ref.current).toBeInstanceOf(HTMLDivElement)
    })

    it("should apply custom className", () => {
      render(<Card className="custom-class">Card</Card>)
      const card = screen.getByText("Card")
      expect(card).toHaveClass("custom-class")
    })

    it("should have base styling classes", () => {
      render(<Card>Card</Card>)
      const card = screen.getByText("Card")
      expect(card).toHaveClass("rounded-xl")
      expect(card).toHaveClass("border")
      expect(card).toHaveClass("shadow-sm")
    })
  })

  describe("CardHeader component", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLDivElement>()
      render(<CardHeader ref={ref}>Header</CardHeader>)
      expect(ref.current).toBeInstanceOf(HTMLDivElement)
    })

    it("should apply custom className", () => {
      render(<CardHeader className="custom-class">Header</CardHeader>)
      const header = screen.getByText("Header")
      expect(header).toHaveClass("custom-class")
    })

    it("should have base styling classes", () => {
      render(<CardHeader>Header</CardHeader>)
      const header = screen.getByText("Header")
      expect(header).toHaveClass("flex")
      expect(header).toHaveClass("flex-col")
      expect(header).toHaveClass("p-7")
    })
  })

  describe("CardTitle component", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLParagraphElement>()
      render(<CardTitle ref={ref}>Title</CardTitle>)
      expect(ref.current).toBeInstanceOf(HTMLHeadingElement)
    })

    it("should apply custom className", () => {
      render(<CardTitle className="custom-class">Title</CardTitle>)
      const title = screen.getByText("Title")
      expect(title).toHaveClass("custom-class")
    })

    it("should render as h3 element", () => {
      render(<CardTitle>Title</CardTitle>)
      const title = screen.getByRole("heading", { level: 3 })
      expect(title).toHaveTextContent("Title")
    })

    it("should have base styling classes", () => {
      render(<CardTitle>Title</CardTitle>)
      const title = screen.getByText("Title")
      expect(title).toHaveClass("text-2xl")
      expect(title).toHaveClass("font-semibold")
    })
  })

  describe("CardDescription component", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLParagraphElement>()
      render(<CardDescription ref={ref}>Description</CardDescription>)
      expect(ref.current).toBeInstanceOf(HTMLParagraphElement)
    })

    it("should apply custom className", () => {
      render(<CardDescription className="custom-class">Description</CardDescription>)
      const desc = screen.getByText("Description")
      expect(desc).toHaveClass("custom-class")
    })

    it("should have base styling classes", () => {
      render(<CardDescription>Description</CardDescription>)
      const desc = screen.getByText("Description")
      expect(desc).toHaveClass("text-sm")
      expect(desc).toHaveClass("text-muted-foreground")
    })
  })

  describe("CardContent component", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLDivElement>()
      render(<CardContent ref={ref}>Content</CardContent>)
      expect(ref.current).toBeInstanceOf(HTMLDivElement)
    })

    it("should apply custom className", () => {
      render(<CardContent className="custom-class">Content</CardContent>)
      const content = screen.getByText("Content")
      expect(content).toHaveClass("custom-class")
    })

    it("should have base styling classes", () => {
      render(<CardContent>Content</CardContent>)
      const content = screen.getByText("Content")
      expect(content).toHaveClass("p-7")
      expect(content).toHaveClass("pt-0")
    })
  })

  describe("CardFooter component", () => {
    it("should forward ref correctly", () => {
      const ref = createRef<HTMLDivElement>()
      render(<CardFooter ref={ref}>Footer</CardFooter>)
      expect(ref.current).toBeInstanceOf(HTMLDivElement)
    })

    it("should apply custom className", () => {
      render(<CardFooter className="custom-class">Footer</CardFooter>)
      const footer = screen.getByText("Footer")
      expect(footer).toHaveClass("custom-class")
    })

    it("should have base styling classes", () => {
      render(<CardFooter>Footer</CardFooter>)
      const footer = screen.getByText("Footer")
      expect(footer).toHaveClass("flex")
      expect(footer).toHaveClass("items-center")
      expect(footer).toHaveClass("p-6")
    })
  })
})
