import { test, expect, signIn, goTo, heading, sidebar, type DemoUser } from './fixtures'

/** Every route each role can open, with a heading that proves the page rendered. */
const PAGES: Record<'maya' | 'daniel' | 'jordan', [string, string | RegExp][]> = {
  maya: [
    ['/', /Maya/],
    ['/subjects', 'My Subjects'],
    ['/work', 'My Work'],
    ['/learn', 'My Learning'],
    ['/assistant', 'AI Study Assistant'],
    ['/progress', 'My Progress'],
    ['/focus', 'Focus Mode'],
    ['/community', 'Community'],
    ['/achievements', 'Achievements'],
    ['/pop-quiz-settings', 'Pop Quiz Settings'],
    ['/quiz', /personalised quiz/],
    ['/notifications', 'Notification Centre'],
    ['/settings', 'Settings'],
    ['/credits', 'Credits'],
  ],
  daniel: [
    ['/', /Rivera/],
    ['/classroom', 'Classrooms'],
    ['/assignments', 'Assignments'],
    ['/analytics', 'Class Analytics'],
    ['/announcements', 'Announcements'],
    ['/notifications', 'Notification Centre'],
    ['/settings', 'Settings'],
    ['/credits', 'Credits'],
  ],
  jordan: [
    ['/', /Maya’s week/],
    ['/children', 'Children'],
    ['/reports', 'Progress Reports'],
    ['/notifications', 'Notification Centre'],
    ['/settings', 'Settings'],
    ['/credits', 'Credits'],
  ],
}

for (const [user, pages] of Object.entries(PAGES) as [DemoUser, [string, string | RegExp][]][]) {
  test.describe(`${user}: every page renders`, () => {
    for (const [path, title] of pages) {
      test(`${path}`, async ({ page }) => {
        await signIn(page, user)
        await goTo(page, path)
        await expect(page).toHaveURL(new RegExp(`#${path.replace(/\//g, '\\/')}$`))
        await expect(heading(page, title)).toBeVisible()
      })
    }
  })
}

test('sidebar links reach every student page', async ({ page }) => {
  await signIn(page, 'maya')
  const nav = sidebar(page)
  const links: [string, string][] = [
    ['My Subjects', 'My Subjects'],
    ['My Work', 'My Work'],
    ['My Learning', 'My Learning'],
    ['AI Assistant', 'AI Study Assistant'],
    ['My Progress', 'My Progress'],
    ['Focus Mode', 'Focus Mode'],
    ['Community', 'Community'],
    ['Achievements', 'Achievements'],
    ['Settings', 'Settings'],
    ['Credits', 'Credits'],
  ]
  for (const [link, title] of links) {
    await nav.getByRole('link', { name: link }).first().click()
    await expect(heading(page, title)).toBeVisible()
  }
})

test.describe('Role guards', () => {
  test('a student cannot open teacher or parent pages', async ({ page }) => {
    await signIn(page, 'maya')
    for (const path of ['/classroom', '/assignments', '/analytics', '/announcements', '/children', '/reports']) {
      await goTo(page, path)
      await expect(page).toHaveURL(/#\/$/)
    }
  })

  test('a teacher cannot open student or parent pages', async ({ page }) => {
    await signIn(page, 'daniel')
    for (const path of ['/subjects', '/work', '/assistant', '/quiz', '/children']) {
      await goTo(page, path)
      await expect(page).toHaveURL(/#\/$/)
    }
  })

  test('a parent cannot open student or teacher pages', async ({ page }) => {
    await signIn(page, 'jordan')
    for (const path of ['/work', '/focus', '/classroom', '/assignments']) {
      await goTo(page, path)
      await expect(page).toHaveURL(/#\/$/)
    }
  })

  test('unknown routes go home', async ({ page }) => {
    await signIn(page, 'maya')
    await goTo(page, '/does-not-exist')
    await expect(page).toHaveURL(/#\/$/)
  })

  test('signed-out visitors see the sign-in screen on any route', async ({ page }) => {
    await page.goto('/#/settings')
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
  })
})

test.describe('Grade-gated rewards', () => {
  test('shop and leaderboard are off by default for grade 8 (redirect home)', async ({ page }) => {
    await signIn(page, 'maya')
    for (const path of ['/shop', '/leaderboard']) {
      await goTo(page, path)
      await expect(page).toHaveURL(/#\/$/)
    }
  })
})
