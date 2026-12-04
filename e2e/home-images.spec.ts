import { expect, test } from '@playwright/test'

test('home page portrait is served as a processed image', async ({ page }) => {
  await page.goto('/')

  const portrait = page.getByRole('img', { name: 'Kyle Scudder' })
  await expect(portrait).toHaveAttribute('src', /profile-signal\..+\.webp$/)
  await expect(portrait).toHaveJSProperty('complete', true)

  const { width, height } = await portrait.evaluate(
    (img: HTMLImageElement) => ({
      width: img.naturalWidth,
      height: img.naturalHeight
    })
  )
  expect([280, 320, 640]).toContain(width)
  expect(height).toBeGreaterThan(0)
})
