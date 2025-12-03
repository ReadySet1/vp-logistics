import { test, expect } from "@playwright/test"

// Mobile tests
test.describe("Responsive Design - Mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } }) // iPhone 12 size

  test("should display mobile-optimized layout", async ({ page }) => {
    await page.goto("/")

    // Logo should be visible in header
    await expect(page.locator("header").getByText("VP Logistics")).toBeVisible()

    // Hero heading should be visible
    await expect(page.getByRole("heading", { name: /Reliable Logistics/i })).toBeVisible()
  })

  test("should have responsive hero buttons", async ({ page }) => {
    await page.goto("/")

    const getStartedButton = page.getByRole("button", { name: "Get Started" })
    await expect(getStartedButton).toBeVisible()

    // Button should be clickable on mobile
    await getStartedButton.click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()
  })

  test("should have responsive contact form", async ({ page }) => {
    await page.goto("/")

    // Scroll to contact section
    await page.locator("#contact").scrollIntoViewIfNeeded()

    // Form fields should be visible and usable
    await expect(page.getByPlaceholder("First Name")).toBeVisible()
    await expect(page.getByPlaceholder("Last Name")).toBeVisible()
  })

  test("should display services section on mobile", async ({ page }) => {
    await page.goto("/")

    // Scroll to services section
    await page.locator("#services").scrollIntoViewIfNeeded()
    await page.waitForTimeout(300)

    // Services heading should be visible
    await expect(page.getByRole("heading", { name: /Comprehensive Logistics Services/i })).toBeVisible()
  })
})

// Tablet tests
test.describe("Responsive Design - Tablet", () => {
  test.use({ viewport: { width: 768, height: 1024 } })

  test("should display tablet layout", async ({ page }) => {
    await page.goto("/")

    // Logo should be visible
    await expect(page.locator("header").getByText("VP Logistics")).toBeVisible()

    // Hero heading should be visible
    await expect(page.getByRole("heading", { name: /Reliable Logistics/i })).toBeVisible()
  })

  test("should have proper spacing on tablet", async ({ page }) => {
    await page.goto("/")

    // Content should be properly contained
    const hero = page.locator("section").first()
    await expect(hero).toBeVisible()
  })
})

// Desktop tests
test.describe("Responsive Design - Desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test("should display full desktop navigation", async ({ page }) => {
    await page.goto("/")

    // All nav links should be visible using specific selectors
    await expect(page.locator('nav a[href="#services"]')).toBeVisible()
    await expect(page.locator('nav a[href="#process"]')).toBeVisible()
    await expect(page.locator('nav a[href="#about"]')).toBeVisible()
    await expect(page.locator('nav a[href="#contact"]')).toBeVisible()
  })

  test("should display services section on desktop", async ({ page }) => {
    await page.goto("/")

    // Scroll to services section
    await page.locator("#services").scrollIntoViewIfNeeded()
    await page.waitForTimeout(300)

    // Services heading should be visible
    await expect(page.getByRole("heading", { name: /Comprehensive Logistics Services/i })).toBeVisible()
  })

  test("should have full-width hero on desktop", async ({ page }) => {
    await page.goto("/")

    const hero = page.locator("section").first()
    const heroBox = await hero.boundingBox()

    // Hero should span significant width
    expect(heroBox?.width).toBeGreaterThan(1000)
  })
})

// Cross-device quote modal tests
test.describe("Cross-device quote modal - Mobile", () => {
  test.use({ viewport: { width: 375, height: 667 } })

  test("should open and close modal on mobile", async ({ page }) => {
    await page.goto("/")

    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()

    // Close modal
    await page.getByRole("button", { name: "Close" }).click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).not.toBeVisible()
  })
})

test.describe("Cross-device quote modal - Tablet", () => {
  test.use({ viewport: { width: 768, height: 1024 } })

  test("should open and close modal on tablet", async ({ page }) => {
    await page.goto("/")

    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()

    // Close modal
    await page.getByRole("button", { name: "Close" }).click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).not.toBeVisible()
  })
})

test.describe("Cross-device quote modal - Desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test("should open and close modal on desktop", async ({ page }) => {
    await page.goto("/")

    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()

    // Close modal
    await page.getByRole("button", { name: "Close" }).click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).not.toBeVisible()
  })
})
