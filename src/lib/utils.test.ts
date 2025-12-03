import { describe, it, expect } from "vitest"
import { cn } from "./utils"

describe("cn utility function", () => {
  describe("basic functionality", () => {
    it("should return empty string for no arguments", () => {
      expect(cn()).toBe("")
    })

    it("should return single class unchanged", () => {
      expect(cn("text-red-500")).toBe("text-red-500")
    })

    it("should merge multiple classes", () => {
      expect(cn("text-red-500", "bg-blue-500")).toBe("text-red-500 bg-blue-500")
    })

    it("should handle array of classes", () => {
      expect(cn(["text-red-500", "bg-blue-500"])).toBe("text-red-500 bg-blue-500")
    })
  })

  describe("conditional classes", () => {
    it("should handle boolean conditions", () => {
      expect(cn("base", true && "active")).toBe("base active")
      expect(cn("base", false && "active")).toBe("base")
    })

    it("should handle object syntax", () => {
      expect(cn({ "text-red-500": true, "bg-blue-500": false })).toBe("text-red-500")
    })

    it("should handle mixed syntax", () => {
      expect(cn("base", { active: true, disabled: false }, "extra")).toBe("base active extra")
    })
  })

  describe("tailwind merge behavior", () => {
    it("should merge conflicting text colors (last wins)", () => {
      expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500")
    })

    it("should merge conflicting background colors", () => {
      expect(cn("bg-red-500", "bg-blue-500")).toBe("bg-blue-500")
    })

    it("should merge conflicting padding", () => {
      expect(cn("p-2", "p-4")).toBe("p-4")
    })

    it("should merge conflicting margin", () => {
      expect(cn("m-2", "m-4")).toBe("m-4")
    })

    it("should keep non-conflicting classes", () => {
      expect(cn("text-red-500", "bg-blue-500", "p-4")).toBe("text-red-500 bg-blue-500 p-4")
    })

    it("should merge complex conflicting utilities", () => {
      expect(cn("px-2 py-1", "p-4")).toBe("p-4")
    })
  })

  describe("edge cases", () => {
    it("should handle undefined", () => {
      expect(cn("base", undefined, "extra")).toBe("base extra")
    })

    it("should handle null", () => {
      expect(cn("base", null, "extra")).toBe("base extra")
    })

    it("should handle empty strings", () => {
      expect(cn("base", "", "extra")).toBe("base extra")
    })

    it("should handle whitespace-only strings", () => {
      expect(cn("base", "  ", "extra")).toBe("base extra")
    })

    it("should handle numbers (falsy 0)", () => {
      expect(cn("base", 0 && "zero", "extra")).toBe("base extra")
    })
  })
})
