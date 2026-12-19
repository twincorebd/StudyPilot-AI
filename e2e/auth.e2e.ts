import { test, expect, signIn, signOut, heading, stubEmailServer } from './fixtures'

test.describe('Sign-in screen', () => {
  test('shows the form and every demo account', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/StudyPilot AI/)
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
    await expect(page.locator('#login-username')).toBeVisible()
    await expect(page.locator('#login-pin')).toHaveAttribute('type', 'password')
    for (const user of ['maya', 'leo', 'aisha', 'daniel', 'jordan']) {
      await expect(page.locator('main button').filter({ hasText: user }).first()).toBeVisible()
    }
  })

  test('tapping a demo account fills the username', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /daniel\s*Teacher/ }).click()
    await expect(page.locator('#login-username')).toHaveValue('daniel')
    await expect(page.locator('#login-pin')).toBeFocused()
  })

  test('asks for both fields when empty', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(page.getByText('Enter your username and PIN.')).toBeVisible()
  })

  test('rejects an unknown username', async ({ page }) => {
    await page.goto('/')
    await page.locator('#login-username').fill('nobody_here')
    await page.locator('#login-pin').fill('1234')
    await page.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(page.getByText('No account with that username on this device.')).toBeVisible()
  })

  test('rejects a wrong PIN, counts tries down and locks after five', async ({ page }) => {
    await page.goto('/')
    await page.locator('#login-username').fill('maya')
    for (let i = 4; i >= 1; i--) {
      await page.locator('#login-pin').fill('9999')
      await page.getByRole('button', { name: 'Sign in', exact: true }).click()
      await expect(page.getByText(`Wrong PIN. ${i} ${i === 1 ? 'try' : 'tries'} left.`)).toBeVisible()
      await expect(page.locator('#login-pin')).toHaveValue('')
    }
    await page.locator('#login-pin').fill('9999')
    await page.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(page.getByText(/Too many wrong PINs/)).toBeVisible()
    // Even the right PIN is refused while locked.
    await page.locator('#login-pin').fill('1234')
    await page.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(page.getByText(/Too many wrong PINs/)).toBeVisible()
  })
})

test.describe('Session', () => {
  test('signs in, survives a reload and signs out', async ({ page }) => {
    await signIn(page, 'maya')
    await expect(heading(page, /Maya/)).toBeVisible()
    await page.reload()
    await expect(heading(page, /Maya/)).toBeVisible()
    await signOut(page)
    await page.reload()
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
  })

  test('each role lands on its own home page', async ({ page }) => {
    const homes: [string, RegExp][] = [
      ['maya', /Good (morning|afternoon|evening), Maya/],
      ['leo', /Hi Leo/],
      ['aisha', /Aisha/],
      ['daniel', /Rivera/],
      ['jordan', /Maya’s week/],
    ]
    for (const [user, title] of homes) {
      await signIn(page, user)
      await expect(heading(page, title)).toBeVisible()
      await signOut(page)
    }
  })
})

test.describe('Sign-up (onboarding)', () => {
  test('without the email server, sign-up explains that email is not configured', async ({ page }) => {
    await page.route('**/api/auth/email/health', (route) =>
      route.fulfill({ json: { configured: false, provider: null, from: null, inboxUrl: null } }))
    await page.goto('/')
    await page.getByRole('button', { name: 'Create an account' }).click()
    await expect(page.getByText('Email delivery is not configured.')).toBeVisible()
    await page.getByPlaceholder('e.g. Maya Chen').fill('No Mail')
    await page.getByPlaceholder('e.g. studyfox').fill('nomail')
    await page.getByPlaceholder('PIN or passphrase').fill('4321')
    await page.getByPlaceholder('repeat').fill('4321')
    await expect(page.getByRole('button', { name: /^Continue/ })).toBeDisabled()
  })

  test('creates a new student account (email verified) and signs straight in', async ({ page }) => {
    await stubEmailServer(page)
    await page.goto('/')
    await page.getByRole('button', { name: 'Create an account' }).click()
    await expect(page.getByRole('heading', { name: 'Who is this space for?' })).toBeVisible()

    const next = page.getByRole('button', { name: /^Continue/ })
    await expect(next).toBeDisabled()
    await page.getByPlaceholder('e.g. Maya Chen').fill('Test Pilot')
    await page.getByPlaceholder('e.g. studyfox').fill('testpilot')
    await page.getByPlaceholder('PIN or passphrase').fill('4321')
    await page.getByPlaceholder('repeat').fill('4321')
    // Credentials alone are not enough: the email must be verified first.
    await expect(next).toBeDisabled()
    await page.locator('#verify-email').fill('e2e-pilot@example.test')
    await page.getByRole('button', { name: /Send code/ }).click()
    await page.locator('#verify-code').fill('123456')
    await page.locator('#verify-code').press('Enter')
    await expect(next).toBeEnabled()
    await next.click()

    await expect(page.getByRole('heading', { name: 'What are you studying?' })).toBeVisible()
    await page.getByRole('button', { name: 'Skip the rest' }).click()

    await expect(heading(page, /Test\./)).toBeVisible()
    await expect(page.getByText('Set up your study space in three steps')).toBeVisible()

    // The new account works with its own PIN after signing out.
    await signOut(page)
    await signIn(page, 'testpilot', '4321')
    await expect(heading(page, /Test\./)).toBeVisible()
    await expect(page.getByText('Set up your study space in three steps')).toBeVisible()
  })

  test('keeps Continue disabled when the PINs do not match', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Create an account' }).click()
    await page.getByPlaceholder('e.g. Maya Chen').fill('Mismatch')
    await page.getByPlaceholder('e.g. studyfox').fill('mismatch')
    await page.getByPlaceholder('PIN or passphrase').fill('4321')
    await page.getByPlaceholder('repeat').fill('1111')
    await expect(page.getByRole('button', { name: /^Continue/ })).toBeDisabled()
  })

  test('can go back to the sign-in screen', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Create an account' }).click()
    await page.getByRole('button', { name: 'Back to sign in', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
  })
})
