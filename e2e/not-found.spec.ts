import { expect, test } from './fixtures'

for (const path of ['/missing-page', '/projects/missing', '/missing.pdf'])
  test(`${path} shows the not-found page`, async ({ page }) => {
    const response = await page.goto(path)

    expect(response?.status()).toBe(404)
    await expect(page).toHaveTitle('404 - Not Found')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Page not found' })
    ).toBeVisible()
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true)
  })

test('visitors can get back home from the not-found page', async ({
  page,
  baseURL
}) => {
  await page.goto('/missing-page')
  await expect(
    page
      .getByRole('navigation', { name: 'Error page links' })
      .getByRole('link', { name: 'GitHub' })
  ).toHaveAttribute('href', 'https://github.com/kylescudder')

  await page.getByRole('link', { name: 'Back home' }).click()

  await expect(page).toHaveURL(`${baseURL}/`)
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Kyle Scudder'
  )
})
