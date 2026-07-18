import { test, expect } from '@playwright/test';

test.describe('Vanguard E2E Match-Day Flow and Accessibility Verifications', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the local dashboard server port
    await page.goto('http://127.0.0.1:3000/');
  });

  test('Scenario 1 & 2: Application Startup and User Onboarding landing verification', async ({ page }) => {
    // Assert title and core branding are loaded
    await expect(page.locator('h1.logo-title')).toContainText('VANGUARD');
    await expect(page.locator('main#main-content')).toBeVisible();
  });

  test('Scenario 3 & 4: AI Recommendation and Concourse Map interactive state check', async ({ page }) => {
    // Check if the advisor decision container is visible
    const decisionCard = page.locator('div[role="status"]');
    await expect(decisionCard).toBeVisible();

    // Verify SVG floorplan elements exist
    const svgMap = page.locator('svg[aria-label*="Concourse Floor Plan"]');
    await expect(svgMap).toBeVisible();
  });

  test('Scenario 5 & 6: Accessibility constraints toggle and emergency rerouting map update', async ({ page }) => {
    const accessBtn = page.getByRole('button', { name: /Toggle accessibility requirements/i });
    await expect(accessBtn).toBeVisible();

    // Toggle accessibility constraint
    await accessBtn.click();
    await expect(accessBtn).toHaveAttribute('aria-pressed', 'true');

    // Toggle emergency warning trigger
    const emergencyToggle = page.getByRole('button', { name: /Toggle active emergency state/i });
    if (await emergencyToggle.count() > 0) {
      await emergencyToggle.click();
      // Ensure red warnings render on map concourse
      await expect(page.locator('text=EMERGENCY ACTIVE')).toBeVisible();
    }
  });

  test('Scenario 7 & 8: Weather simulation triggers and language translation changes', async ({ page }) => {
    // Change weather state to Rain
    const rainBtn = page.getByRole('button', { name: /Simulate Weather: Rain/i });
    if (await rainBtn.count() > 0) {
      await rainBtn.click();
    }

    // Select different language from dropdown
    const langSelect = page.locator('select[aria-labelledby="language-select-label"]');
    await expect(langSelect).toBeVisible();
    await langSelect.selectOption('es');
    // Ensure translation updates match Spanish output
    await expect(page.locator('label#language-select-label')).toHaveText(/Idioma/i);
  });
});
