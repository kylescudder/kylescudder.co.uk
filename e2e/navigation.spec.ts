import { expect, test } from './fixtures'

test('keyboard users reach the contact links first, in order', async ({
  page
}) => {
  await page.goto('/')
  const contacts = page.getByRole('navigation', { name: 'Contact links' })

  for (const name of ['GitHub', 'LinkedIn', 'Email', 'Download CV']) {
    await page.keyboard.press('Tab')
    await expect(
      contacts.getByRole('link', { name, exact: true })
    ).toBeFocused()
  }
})

test('the scroll shortcut jumps to the profile details on desktop only', async ({
  page
}, testInfo) => {
  await page.goto('/')
  const shortcut = page.getByRole('link', { name: 'Scroll to profile details' })

  if (testInfo.project.name === 'mobile') {
    await expect(shortcut).toBeHidden()
    return
  }

  await shortcut.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#profile-details$/)
  await expect(
    page.getByRole('heading', { name: 'Projects', exact: true })
  ).toBeInViewport()
})

test('no content is wider than the page, even with every role expanded', async ({
  page
}) => {
  await page.goto('/')
  const roles = page.locator('.experience-item')
  const count = await roles.count()
  for (let i = 0; i < count; i++)
    if ((await roles.nth(i).getAttribute('open')) === null)
      await roles.nth(i).locator('summary').click()
  await expect(roles.last()).toHaveAttribute('open', '')

  await page.evaluate(() => document.fonts.ready)
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true)

  // The experience section clips its overflow, so the page width alone would
  // miss duties or titles cut off at the edge. Check each role's own content.
  const clipped = await roles.evaluateAll((items) =>
    items
      .filter((item) => item.scrollWidth > item.clientWidth)
      .map((item) => item.querySelector('.summary-title')?.textContent)
  )
  expect(clipped, 'roles whose content is cut off').toEqual([])
})
