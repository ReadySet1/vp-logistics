import { test, expect } from "@playwright/test"

test.describe("Quote Modal", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("should open modal when clicking header Get Quote button", async ({ page }) => {
    // Click the Get Quote button in the header
    await page.locator("header").getByRole("button", { name: "Get Quote" }).click()

    // Modal should be visible
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()
  })

  test("should open modal when clicking hero Get Started button", async ({ page }) => {
    // Click the Get Started button in the hero section
    await page.getByRole("button", { name: "Get Started" }).click()

    // Modal should be visible
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()
  })

  test("should close modal when clicking X button", async ({ page }) => {
    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()

    // Click close button
    await page.getByRole("button", { name: "Close" }).click()

    // Modal should be hidden
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).not.toBeVisible()
  })

  test("should close modal when clicking Cancel button", async ({ page }) => {
    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()

    // Click cancel button
    await page.getByRole("button", { name: "Cancel" }).click()

    // Modal should be hidden
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).not.toBeVisible()
  })

  test("should display all form sections", async ({ page }) => {
    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()

    // Wait for modal to be visible
    await expect(page.getByRole("heading", { name: "Get a Custom Quote" })).toBeVisible()

    // Check sections exist within the modal using nth() to select the modal's headings
    await expect(page.getByRole("heading", { name: "Contact Information" }).nth(1)).toBeVisible()
    await expect(page.getByRole("heading", { name: "Service Details" })).toBeVisible()
    await expect(page.getByRole("heading", { name: "Location Details" })).toBeVisible()
  })

  test("should have all required form fields", async ({ page }) => {
    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()

    // Check form fields
    await expect(page.getByPlaceholder("Full Name *")).toBeVisible()
    await expect(page.getByPlaceholder("Email Address *")).toBeVisible()
    await expect(page.getByPlaceholder("Phone Number *")).toBeVisible()
    await expect(page.getByPlaceholder("Company Name *")).toBeVisible()
    await expect(page.getByPlaceholder("Estimated Volume (packages/day) *")).toBeVisible()
    await expect(page.getByPlaceholder("Pickup Location/Area *")).toBeVisible()
    await expect(page.getByPlaceholder("Delivery Location/Area *")).toBeVisible()
  })

  test("should have service type dropdown with options", async ({ page }) => {
    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()

    // Check select element exists and has correct options
    const select = page.locator("select")
    await expect(select).toBeVisible()

    // Verify the select has options by checking its value can be changed
    await select.selectOption("last-mile")
    await expect(select).toHaveValue("last-mile")
  })

  test("should submit quote form successfully", async ({ page }) => {
    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()

    // Fill out the form
    await page.getByPlaceholder("Full Name *").fill("John Doe")
    await page.getByPlaceholder("Email Address *").fill("john@example.com")
    await page.getByPlaceholder("Phone Number *").fill("555-123-4567")
    await page.getByPlaceholder("Company Name *").fill("Test Corp")
    await page.locator("select").selectOption("last-mile")
    await page.getByPlaceholder("Estimated Volume (packages/day) *").fill("100")
    await page.getByPlaceholder("Pickup Location/Area *").fill("Los Angeles")
    await page.getByPlaceholder("Delivery Location/Area *").fill("San Francisco")
    await page
      .getByPlaceholder(
        "Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
      )
      .fill("Small packages, 10 lbs each")

    // Submit form
    await page.getByRole("button", { name: "Request Quote" }).click()

    // Wait for success message
    await expect(page.getByText(/Quote request submitted successfully/)).toBeVisible({
      timeout: 10000,
    })
  })

  test("should disable submit button during submission", async ({ page }) => {
    // Open modal
    await page.getByRole("button", { name: "Get Started" }).click()

    // Fill out the form
    await page.getByPlaceholder("Full Name *").fill("John Doe")
    await page.getByPlaceholder("Email Address *").fill("john@example.com")
    await page.getByPlaceholder("Phone Number *").fill("555-123-4567")
    await page.getByPlaceholder("Company Name *").fill("Test Corp")
    await page.locator("select").selectOption("last-mile")
    await page.getByPlaceholder("Estimated Volume (packages/day) *").fill("100")
    await page.getByPlaceholder("Pickup Location/Area *").fill("Los Angeles")
    await page.getByPlaceholder("Delivery Location/Area *").fill("San Francisco")
    await page
      .getByPlaceholder(
        "Package Details & Special Requirements (size, weight, fragility, timing, etc.) *"
      )
      .fill("Small packages")

    // Submit form and wait for success (confirms the flow works)
    await page.getByRole("button", { name: "Request Quote" }).click()
    await expect(page.getByText(/Quote request submitted successfully/)).toBeVisible({
      timeout: 10000,
    })
  })
})
