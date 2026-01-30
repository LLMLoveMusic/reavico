import { test, expect } from '@playwright/test'

test.describe('Reavico DAW Controller', () => {
  test('should load the application', async ({ page }) => {
    await page.goto('/')
    
    // Check if the title is present
    await expect(page.locator('h1')).toContainText('Reavico')
    
    // Check if the description is present
    await expect(page.locator('text=Avant-garde DAW Controller')).toBeVisible()
  })

  test('should display transport controls', async ({ page }) => {
    await page.goto('/')
    
    // Check if Transport card is visible
    await expect(page.locator('text=Transport')).toBeVisible()
    
    // Check if play button exists
    await expect(page.getByTitle('Play')).toBeVisible()
    
    // Check if tempo control exists
    await expect(page.locator('text=Tempo (BPM)')).toBeVisible()
  })

  test('should display channel strips', async ({ page }) => {
    await page.goto('/')
    
    // Check if Mixer section is visible
    await expect(page.locator('h2:has-text("Mixer")')).toBeVisible()
    
    // Check if channel strips are present
    await expect(page.locator('text=Drums')).toBeVisible()
    await expect(page.locator('text=Bass')).toBeVisible()
    await expect(page.locator('text=Guitar')).toBeVisible()
    await expect(page.locator('text=Vocals')).toBeVisible()
  })

  test('should be able to click play button', async ({ page }) => {
    await page.goto('/')
    
    const playButton = page.getByTitle('Play')
    await playButton.click()
    
    // After clicking, it should show Pause
    await expect(page.getByTitle('Pause')).toBeVisible()
  })

  test('should be able to toggle mute on a channel', async ({ page }) => {
    await page.goto('/')
    
    // Find first mute button
    const muteButton = page.getByRole('button', { name: 'Mute' }).first()
    await muteButton.click()
    
    // Check if it changed to Muted
    await expect(page.getByRole('button', { name: 'Muted' }).first()).toBeVisible()
  })
})
