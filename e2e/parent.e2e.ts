import { test, expect, signIn, goTo, heading, control } from './fixtures'

test.beforeEach(async ({ page }) => {
  await signIn(page, 'jordan')
})

test('family overview switches between children', async ({ page }) => {
  await expect(heading(page, 'A calm view of Maya’s week.')).toBeVisible()
  await page.locator('main').getByRole('button', { name: 'Leo', exact: true }).click()
  await expect(heading(page, 'A calm view of Leo’s week.')).toBeVisible()
  await page.locator('main').getByRole('button', { name: 'Maya', exact: true }).click()
  await expect(heading(page, 'A calm view of Maya’s week.')).toBeVisible()
})

test('children page shows a snapshot and its tabs', async ({ page }) => {
  await goTo(page, '/children')
  await expect(heading(page, 'Maya Chen')).toBeVisible()
  await expect(heading(page, 'Academic snapshot')).toBeVisible()
  await control(page, /^Workload/).click()
  await control(page, 'Progress').click()
  await page.getByRole('button', { name: /Leo Chen\s*Grade 3/ }).click()
  await expect(heading(page, 'Leo Chen')).toBeVisible()
})

test('reports switch period and download as a file', async ({ page }) => {
  await goTo(page, '/reports')
  await expect(heading(page, 'Progress Reports')).toBeVisible()
  await control(page, 'Monthly').click()
  await control(page, 'Weekly').click()

  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download report' }).click()
  const download = await downloadPromise
  const path = await download.path()
  const { readFile } = await import('node:fs/promises')
  const text = await readFile(path, 'utf8')
  expect(text).toContain('StudyPilot AI — Weekly Progress Report')
  expect(text).toContain('Maya Chen')
})

test('settings include parent controls', async ({ page }) => {
  await goTo(page, '/settings')
  await page.locator('main').getByRole('button', { name: 'Parent controls', exact: true }).click()
  await expect(heading(page, 'Settings')).toBeVisible()
})
