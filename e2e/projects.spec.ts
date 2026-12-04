import { expect, stubPage, test } from './fixtures'

test('visitors can open each featured project on GitHub', async ({ page }) => {
  // Stand-in for GitHub: proves where each link goes without leaving the test.
  await page.route('https://github.com/**', (route) =>
    route.fulfill(stubPage('GitHub stub'))
  )
  await page.goto('/')

  const panel = page.locator('article', {
    has: page.getByRole('heading', { name: 'Projects', exact: true })
  })
  const links = panel.getByRole('link')
  const count = await links.count()
  expect(count).toBeGreaterThan(0)

  const hrefs: string[] = []
  for (let i = 0; i < count; i++) {
    const link = links.nth(i)
    const name = (await link.getAttribute('aria-label')) ?? ''
    expect(name.trim()).not.toBe('')
    await expect(link).toContainText(name)
    await expect(link).toHaveAttribute(
      'href',
      /^https:\/\/github\.com\/kylescudder\/[\w.-]+$/
    )
    hrefs.push((await link.getAttribute('href'))!)
  }
  expect(new Set(hrefs).size).toBe(hrefs.length)

  for (const [i, href] of hrefs.entries()) {
    await page.goto('/')
    await links.nth(i).click()
    await expect(page).toHaveURL(href)
    await expect(
      page.getByRole('heading', { name: 'GitHub stub' })
    ).toBeVisible()
  }
})
