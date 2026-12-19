import { test, expect, signIn, heading } from './fixtures'

// Runs only in the "mobile-chromium" project (Pixel 7 viewport, touch).

test('sign-in works on a phone', async ({ page }) => {
  await signIn(page, 'maya')
  await expect(heading(page, /Maya/)).toBeVisible()
})

test('bottom dock and navigation drawer reach pages', async ({ page }) => {
  await signIn(page, 'maya')
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()

  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.getByRole('link', { name: 'Settings' }).last().click()
  await expect(heading(page, 'Settings')).toBeVisible()

  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link').first().click()
  await expect(page).toHaveURL(/#\/$/)
})

test('signs out from the drawer', async ({ page }) => {
  await signIn(page, 'maya')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.getByRole('button', { name: 'Sign out', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
})
