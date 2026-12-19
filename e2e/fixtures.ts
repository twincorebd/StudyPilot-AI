import { test as base, expect, type Page } from '@playwright/test'

export const DEMO_PIN = '1234'
export type DemoUser = 'maya' | 'leo' | 'aisha' | 'daniel' | 'jordan'

/**
 * Shared fixture:
 * - fails a test if the page throws an uncaught error;
 * - auto-dismisses the friendly pop-quiz prompt, which can appear a few seconds
 *   after a student signs in and would otherwise cover what a test clicks.
 */
export const test = base.extend<{ pageErrors: string[] }>({
  pageErrors: [async ({ page }, use) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))
    await page.addLocatorHandler(popQuizDialog(page), async (dialog) => {
      await dialog.getByRole('button', { name: 'Skip for now' }).click()
    })
    await use(errors)
    expect(errors, 'uncaught errors in the page').toEqual([])
  }, { auto: true }],
})

export { expect }

/** The pop-quiz prompt. Tests that open it on purpose call page.removeLocatorHandler(popQuizDialog(page)) first. */
export function popQuizDialog(page: Page) {
  return page.getByRole('dialog').filter({ has: page.getByRole('button', { name: 'Skip for now' }) })
}

/** Sign in on the login screen with a demo account. */
export async function signIn(page: Page, username: DemoUser | string, pin = DEMO_PIN) {
  await page.goto('/')
  await page.locator('#login-username').fill(username)
  await page.locator('#login-pin').fill(pin)
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Account and sign out' })).toBeVisible()
}

/** Navigate inside the HashRouter app and wait for the route's main content. */
export async function goTo(page: Page, path: string) {
  await page.goto(`/#${path}`)
  await expect(page.locator('main [aria-busy="true"]')).toHaveCount(0)
}

export function heading(page: Page, name: string | RegExp) {
  return page.locator('main').getByRole('heading', { name }).first()
}

/** A segmented control option: the app renders some as role="tab", others as plain buttons. */
export function control(page: Page, name: string | RegExp) {
  const exact = typeof name === 'string'
  return page.locator('main').getByRole('tab', { name, exact }).or(page.locator('main').getByRole('button', { name, exact })).first()
}

/** The desktop sidebar (an <aside aria-label="Primary navigation">). */
export function sidebar(page: Page) {
  return page.getByRole('complementary', { name: 'Primary navigation' })
}

/**
 * Stand-in for the optional email server (`npm run server`), so the sign-up flow,
 * which requires a verified email, can run without SMTP. Any 6-digit code verifies.
 */
export async function stubEmailServer(page: Page) {
  await page.route('**/api/auth/email/health', (route) =>
    route.fulfill({ json: { configured: true, provider: 'smtp', from: 'StudyPilot <no-reply@example.test>', inboxUrl: null } }))
  await page.route('**/api/auth/email/request', (route) => route.fulfill({ json: { ok: true, expiresIn: 600 } }))
  await page.route('**/api/auth/email/verify', (route) => route.fulfill({ json: { ok: true } }))
}

export async function signOut(page: Page) {
  await page.getByRole('button', { name: 'Account and sign out' }).click()
  await page.getByRole('button', { name: 'Sign out', exact: true }).first().click()
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
}
