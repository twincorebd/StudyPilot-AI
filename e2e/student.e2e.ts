import { test, expect, signIn, signOut, goTo, heading, popQuizDialog, control, sidebar } from './fixtures'

test.beforeEach(async ({ page }) => {
  await signIn(page, 'maya')
})

test.describe('Dashboard', () => {
  test('shows the study plan, deadlines and mastery', async ({ page }) => {
    for (const title of ['Today’s study plan', 'Upcoming work', 'Topic mastery', 'My subjects']) {
      await expect(heading(page, title)).toBeVisible()
    }
  })

  test('quick actions open focus and the assistant', async ({ page }) => {
    await page.getByRole('button', { name: 'Ask your assistant' }).or(page.getByRole('link', { name: 'Ask your assistant' })).first().click()
    await expect(heading(page, 'AI Study Assistant')).toBeVisible()
    await goTo(page, '/')
    await page.getByRole('button', { name: 'Start focus block' }).or(page.getByRole('link', { name: 'Start focus block' })).first().click()
    await expect(heading(page, 'Focus Mode')).toBeVisible()
  })
})

test.describe('My Work', () => {
  const title = `E2E worksheet ${Date.now()}`

  test('adds, completes, persists and deletes a task', async ({ page }) => {
    await goTo(page, '/work')
    await page.getByRole('button', { name: 'New task' }).click()
    const dialog = page.getByRole('dialog', { name: 'Add a new task' })
    await expect(dialog).toBeVisible()
    await dialog.getByPlaceholder('e.g. Complete algebra worksheet').fill(title)
    await dialog.getByRole('button', { name: 'Add task' }).click()
    await expect(dialog).toBeHidden()

    await page.getByLabel('Search tasks').fill(title)
    await expect(page.getByRole('button', { name: `Complete ${title}` })).toBeVisible()

    await page.getByRole('button', { name: `Complete ${title}` }).click()
    await expect(page.getByRole('button', { name: `Mark ${title} incomplete` })).toBeVisible()

    // Data is saved to localStorage and survives a reload.
    await page.reload()
    await page.getByLabel('Search tasks').fill(title)
    await expect(page.getByRole('button', { name: `Mark ${title} incomplete` })).toBeVisible()

    await page.getByRole('button', { name: 'Delete task' }).click()
    await page.getByRole('dialog', { name: 'Delete this task?' }).getByRole('button', { name: 'Delete task' }).click()
    await expect(page.getByRole('button', { name: `Mark ${title} incomplete` })).toHaveCount(0)
  })

  test('switches between list, board, calendar and exam views', async ({ page }) => {
    await goTo(page, '/work')
    for (const view of ['Board', 'Calendar', 'Exams', 'List']) {
      await control(page, view).click()
    }
    await expect(heading(page, 'My Work')).toBeVisible()
  })
})

test.describe('Subjects', () => {
  test('adds a subject and opens its page', async ({ page }) => {
    await goTo(page, '/subjects')
    await page.getByRole('button', { name: 'Add subject', exact: true }).click()
    const dialog = page.getByRole('dialog', { name: 'Add a subject' })
    await dialog.getByPlaceholder('e.g. Mathematics').fill('Geography')
    await dialog.getByRole('button', { name: 'Add subject' }).click()
    await expect(page.getByRole('button', { name: 'Edit Geography' })).toBeVisible()

    await page.getByLabel('Search subjects').fill('Geography')
    await page.locator('main').getByRole('link', { name: /Geography/ }).first().click()
    await expect(page).toHaveURL(/#\/subjects\/.+/)
    await expect(heading(page, /Geography/)).toBeVisible()
  })

  test('opens an existing subject', async ({ page }) => {
    await goTo(page, '/subjects')
    await page.locator('main').getByRole('link', { name: /Mathematics/ }).first().click()
    await expect(heading(page, /Mathematics/)).toBeVisible()
  })
})

test.describe('Learning', () => {
  test('creates a study note', async ({ page }) => {
    await goTo(page, '/learn')
    await page.getByRole('button', { name: 'New note' }).click()
    const dialog = page.getByRole('dialog', { name: 'New study note' })
    await dialog.getByPlaceholder('e.g. Photosynthesis in three steps').fill('E2E note on volcanoes')
    await dialog.locator('textarea').fill('Magma rises, pressure builds, the volcano erupts.')
    await dialog.getByRole('button', { name: 'Save note' }).click()
    await expect(dialog).toBeHidden()
    await expect(page.locator('main').getByText('E2E note on volcanoes').first()).toBeVisible()
  })
})

test.describe('AI assistant (offline engine)', () => {
  test('answers a suggested prompt and a typed question', async ({ page }) => {
    await goTo(page, '/assistant')
    const answers = page.locator('main').getByText('Offline rule/evidence engine')
    const before = await answers.count()

    await page.getByRole('button', { name: 'What should I study today?' }).click()
    await expect(answers).toHaveCount(before + 1, { timeout: 15_000 })

    await page.getByLabel('Message the study assistant').fill('Explain fractions please')
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.locator('main').getByText('Explain fractions please')).toBeVisible()
    await expect(answers).toHaveCount(before + 2, { timeout: 15_000 })

    await page.getByRole('button', { name: 'Clear chat' }).click()
    await expect(page.locator('main').getByText('Explain fractions please')).toHaveCount(0)
  })
})

test.describe('Quiz', () => {
  test('takes a personalised quiz from start to result', async ({ page }) => {
    await goTo(page, '/quiz')
    await page.getByRole('button', { name: /Start quiz/ }).click()

    const check = page.getByRole('button', { name: /Check answer/ })
    const advance = page.getByRole('button', { name: /Next question|Finish quiz/ })
    for (let i = 0; i < 40; i++) {
      await expect(check.or(advance)).toBeVisible()
      if (await check.isVisible()) {
        const textInput = page.locator('main input.input:not([disabled])')
        if (await textInput.count()) {
          await textInput.first().fill('1')
        } else {
          await page.locator('main h2 ~ div button:not([disabled])').first().click()
        }
        await check.click()
      }
      const label = (await advance.textContent()) ?? ''
      await advance.click()
      if (label.includes('Finish quiz')) break
    }
    await expect(page.locator('main').getByText(/\d+ of \d+ correct/)).toBeVisible()
    await expect(page.locator('main').getByText('accuracy')).toBeVisible()
  })
})

test.describe('Focus mode', () => {
  test('starts and resets the timer', async ({ page }) => {
    await goTo(page, '/focus')
    await expect(page.getByText('Ready to focus')).toBeVisible()
    await page.getByRole('button', { name: 'Start focus' }).click()
    await expect(page.getByText('Focusing')).toBeVisible()
    await page.getByRole('button', { name: /Pause/ }).click()
    await page.getByRole('button', { name: 'Reset' }).click()
    await expect(page.getByText('Ready to focus')).toBeVisible()
  })
})

test.describe('Notifications', () => {
  test('marks everything read', async ({ page }) => {
    await goTo(page, '/notifications')
    await expect(page.getByRole('button', { name: /^Notifications, \d+ unread$/ })).toBeVisible()
    await page.getByRole('button', { name: 'Mark all read' }).click()
    await expect(page.getByRole('button', { name: 'Notifications', exact: true })).toBeVisible()
  })
})

test.describe('Pop quiz', () => {
  test('preview opens the prompt and it can be skipped', async ({ page }) => {
    await page.removeLocatorHandler(popQuizDialog(page))
    await goTo(page, '/pop-quiz-settings')
    await page.getByRole('button', { name: 'Preview now' }).click()
    const dialog = popQuizDialog(page)
    await expect(dialog).toBeVisible()
    await dialog.getByRole('button', { name: 'Skip for now' }).click()
    await expect(dialog).toBeHidden()
  })
})

test.describe('Settings', () => {
  test('a theme preset applies at once and persists after reload', async ({ page }) => {
    await goTo(page, '/settings')
    const primary = () => page.evaluate(() => document.documentElement.style.getPropertyValue('--primary').trim())
    const before = await primary()
    await page.getByRole('button', { name: /^Forest/ }).click()
    await expect.poll(primary).not.toBe(before)
    const forest = await primary()
    await page.reload()
    await expect.poll(primary).toBe(forest)
  })

  test('dark mode switches the document theme', async ({ page }) => {
    await goTo(page, '/settings')
    await page.getByRole('button', { name: 'Dark', exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.getByRole('button', { name: 'Light', exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })

  test('every settings category opens', async ({ page }) => {
    await goTo(page, '/settings')
    for (const category of ['Account & profile', 'Dashboard', 'Study preferences', 'AI preferences', 'Notifications', 'Pop quizzes', 'Community & privacy', 'Focus mode', 'Gamification', 'Data management', 'Appearance & themes']) {
      await page.locator('main').getByRole('button', { name: category, exact: true }).click()
      await expect(heading(page, 'Settings')).toBeVisible()
    }
  })
})

test.describe('Younger student (Leo, grade 3)', () => {
  test('gets the junior layout and the coin shop', async ({ page }) => {
    // beforeEach signed in Maya; switch to Leo.
    await signOut(page)
    await signIn(page, 'leo')
    await expect(heading(page, /Hi Leo/)).toBeVisible()
    await expect(sidebar(page).getByRole('link', { name: 'Coin Shop' })).toBeVisible()
    await goTo(page, '/shop')
    await expect(page).toHaveURL(/#\/shop$/)
  })
})
