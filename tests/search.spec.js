const { test, expect } = require('@playwright/test') // Import Playwright test functions

// Test case: search with a valid ZIP code
test('Search with a valid ZIP code', async ({ page }) => {
  await page.goto('https://www.redfin.com') // Go to Redfin
  await page.fill('#search-box-input', '97330') // Enter valid ZIP
  await page.keyboard.press('Enter') // Trigger search

  // Verify that the results header contains the searched ZIP
  await expect(page.locator('[data-rf-test-id="homes-description"]')).toContainText('97330', { timeout: 10000 })

  // Note: For simplicity, this test checks the results header for "97330".
  // In a full suite, we might also validate individual property cards.
})

// Test case: search with an invalid ZIP code
test('Search with an invalid ZIP code', async ({ page }) => {
  await page.goto('https://www.redfin.com') // Go to Redfin
  await page.fill('#search-box-input', '00000') // Enter invalid ZIP
  await page.keyboard.press('Enter') // Trigger search

  // Verify error message is visible (regex makes it resilient to copy changes)
  await expect(page.locator('text=/error occurred/i')).toBeVisible({ timeout: 10000 })

  // Note: If Redfin exposes a data-rf-test-id for this error message,
  // that would be the most stable locator to use.
})

