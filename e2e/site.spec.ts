import { expect, stubPage, test } from './fixtures'

test('visitors can find the work and contact details', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Kyle Scudder'
  )
  if (page.viewportSize()!.width > 920) {
    await page.getByRole('link', { name: 'Scroll to profile details' }).click()
    await expect(page).toHaveURL(/#profile-details$/)
  } else {
    await page
      .getByRole('heading', { name: 'Projects', exact: true })
      .scrollIntoViewIfNeeded()
  }
  await expect(
    page.getByRole('heading', { name: 'Projects', exact: true })
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Email', exact: true })
  ).toHaveAttribute('href', /^mailto:/)
  const cv = await page.request.get('/CV.pdf')
  expect(cv.ok()).toBe(true)
  expect(cv.headers()['content-type']).toContain('pdf')
  await page.evaluate(() => document.fonts.ready)
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true)
})
test('unknown pages return 404', async ({ page }) => {
  const response = await page.goto('/e2e-missing-page')
  expect(response?.status()).toBe(404)
  await expect(page.locator('body')).toContainText(/404|not found/i)
})

test('contact links point at the right places and the CV is a PDF', async ({
  page
}) => {
  await page.goto('/')
  const contacts = page.getByRole('navigation', { name: 'Contact links' })

  await expect(
    contacts.getByRole('link', { name: 'GitHub', exact: true })
  ).toHaveAttribute('href', 'https://github.com/kylescudder')
  await expect(
    contacts.getByRole('link', { name: 'LinkedIn', exact: true })
  ).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\/in\/[\w-]+\/?$/)
  await expect(
    contacts.getByRole('link', { name: 'Email', exact: true })
  ).toHaveAttribute('href', /^mailto:[^@\s]+@kylescudder\.co\.uk$/)
  await expect(
    contacts.getByRole('link', { name: 'Download CV', exact: true })
  ).toHaveAttribute('href', '/CV.pdf')

  const cv = await page.request.get('/CV.pdf')
  expect(cv.status()).toBe(200)
  expect((await cv.body()).subarray(0, 5).toString('latin1')).toBe('%PDF-')
})

test('the personal cards open Rhiann Bull Designs and Letterboxd', async ({
  page
}) => {
  const destinations = [
    {
      name: 'Visit Rhiann Bull Designs',
      url: 'https://rhiannbulldesigns.co.uk/'
    },
    {
      name: 'Visit Kyle Scudder on Letterboxd',
      url: 'https://letterboxd.com/LITTLESCUD/'
    }
  ]
  for (const { url } of destinations)
    await page.route(url, (route) => route.fulfill(stubPage(`Stub ${url}`)))

  for (const { name, url } of destinations) {
    await page.goto('/')
    await page.getByRole('link', { name, exact: true }).click()
    await expect(page).toHaveURL(url)
    await expect(
      page.getByRole('heading', { name: `Stub ${url}` })
    ).toBeVisible()
  }
})
