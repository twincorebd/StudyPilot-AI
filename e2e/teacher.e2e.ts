import { test, expect, signIn, signOut, goTo, heading, control } from './fixtures'

test.beforeEach(async ({ page }) => {
  await signIn(page, 'daniel')
})

test('dashboard shows teaching focus and class mastery', async ({ page }) => {
  for (const title of ['Teaching focus', 'Active assignments', 'Class mastery overview']) {
    await expect(heading(page, title)).toBeVisible()
  }
})

test('classroom tabs switch between overview, roster and weak topics', async ({ page }) => {
  await goTo(page, '/classroom')
  await expect(heading(page, /8B Science/)).toBeVisible()
  await control(page, /^Roster/).click()
  await expect(page.locator('main').getByText('Maya Chen').first()).toBeVisible()
  await control(page, /^Weak topics/).click()
  await control(page, 'Overview').click()
  await control(page, '3A Discovery').click()
  await expect(heading(page, /3A Discovery/)).toBeVisible()
})

test('publishes an announcement', async ({ page }) => {
  const title = `E2E revision clinic ${Date.now()}`
  await goTo(page, '/announcements')
  const publish = page.getByRole('button', { name: 'Publish announcement' })
  await expect(publish).toBeDisabled()
  await page.getByPlaceholder('e.g. Revision clinic on Thursday').fill(title)
  await page.getByPlaceholder('What, when, why and how students can prepare.').fill('Bring your notes. Room 12 after lunch.')
  await publish.click()
  await expect(page.locator('main').getByText(title).first()).toBeVisible()
})

test('an assignment published to 8B Science lands in Maya’s work', async ({ page }) => {
  const title = `E2E cells retrieval ${Date.now()}`
  await goTo(page, '/assignments')
  await page.getByRole('button', { name: 'New assignment' }).click()
  const dialog = page.getByRole('dialog', { name: 'Create assignment' })
  const classSelect = dialog.locator('select').first()
  const classId = await classSelect.locator('option', { hasText: '8B Science' }).getAttribute('value')
  await classSelect.selectOption(classId!)
  await dialog.getByPlaceholder(/e\.g\. Cells & systems retrieval/).fill(title)
  await dialog.getByRole('button', { name: 'Publish' }).click()
  await expect(dialog).toBeHidden()
  await expect(page.locator('main').getByText(title).first()).toBeVisible()

  // Cross-role: the student sees the teacher's task.
  await signOut(page)
  await signIn(page, 'maya')
  await goTo(page, '/work')
  await page.getByLabel('Search tasks').fill(title)
  await expect(page.getByRole('button', { name: `Complete ${title}` })).toBeVisible()
})

test('analytics generates a teaching brief', async ({ page }) => {
  await goTo(page, '/analytics')
  await expect(heading(page, 'Collective topic mastery')).toBeVisible()
  await page.getByRole('button', { name: 'Generate brief' }).click()
  await expect(heading(page, 'Teaching brief studio')).toBeVisible()
})
