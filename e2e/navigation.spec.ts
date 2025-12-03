import { test, expect } from "@playwright/test"

test.describe("Navigation", () => {
  // Use desktop viewport for navigation tests since nav is hidden on mobile
  test.use({ viewport: { width: 1280, height: 720 } })

  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("should display header with logo and navigation", async ({ page }) => {
    // Check logo is visible
    await expect(page.locator("header").getByText("VP Logistics")).toBeVisible()

    // Check navigation links (desktop only - hidden md:flex)
    await expect(page.locator('nav a[href="#services"]')).toBeVisible()
    await expect(page.locator('nav a[href="#process"]')).toBeVisible()
    await expect(page.locator('nav a[href="#about"]')).toBeVisible()
    await expect(page.locator('nav a[href="#contact"]')).toBeVisible()
  })

  test("should scroll to Services section when clicking Services link", async ({ page }) => {
    await page.locator('nav a[href="#services"]').click()

    // Wait for scroll animation
    await page.waitForTimeout(500)

    // Check that services section is in view
    const servicesSection = page.locator("#services")
    await expect(servicesSection).toBeInViewport()
  })

  test("should scroll to Process section when clicking Process link", async ({ page }) => {
    await page.locator('nav a[href="#process"]').click()

    // Wait for scroll animation
    await page.waitForTimeout(500)

    // Check that process section is in view
    const processSection = page.locator("#process")
    await expect(processSection).toBeInViewport()
  })

  test("should have About link in navigation", async ({ page }) => {
    // About link should exist in the navigation
    await expect(page.locator('nav a[href="#about"]')).toBeVisible()
  })

  test("should scroll to Contact section when clicking Contact link", async ({ page }) => {
    await page.locator('nav a[href="#contact"]').click()

    // Wait for scroll animation
    await page.waitForTimeout(500)

    // Check that contact section is in view
    const contactSection = page.locator("#contact")
    await expect(contactSection).toBeInViewport()
  })

  test("should have sticky header", async ({ page }) => {
    const header = page.locator("header")

    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 500))
    await page.waitForTimeout(300)

    // Header should still be visible
    await expect(header).toBeVisible()
    await expect(header).toBeInViewport()
  })

  test("should display hero section content", async ({ page }) => {
    // Check for the actual hero heading text
    await expect(page.getByRole("heading", { name: /Reliable Logistics/i })).toBeVisible()
    await expect(page.getByRole("button", { name: "Get Started" })).toBeVisible()
    await expect(page.getByRole("button", { name: "Learn More" })).toBeVisible()
  })

  test("should display services section", async ({ page }) => {
    // Scroll to services
    await page.locator("#services").scrollIntoViewIfNeeded()
    await page.waitForTimeout(300)

    // Check for section heading
    await expect(page.getByRole("heading", { name: /Comprehensive Logistics Services/i })).toBeVisible()
  })

  test("should display footer", async ({ page }) => {
    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(300)

    const footer = page.locator("footer")
    await expect(footer).toBeVisible()
  })
})
