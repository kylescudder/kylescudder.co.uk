import { expect, test } from './fixtures'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('only the most recent role starts expanded', async ({ page }) => {
  const roles = page.locator('.experience-item')
  const count = await roles.count()
  expect(count).toBeGreaterThan(1)

  await expect(roles.first()).toHaveAttribute('open', '')
  await expect(roles.first().locator('li').first()).toBeVisible()
  for (let i = 1; i < count; i++) {
    await expect(roles.nth(i)).not.toHaveAttribute('open', '')
    await expect(roles.nth(i).locator('li').first()).toBeHidden()
  }
})

test('an expanded role collapses again', async ({ page }) => {
  const role = page.locator('.experience-item').first()
  await role.locator('summary').click()

  await expect(role).not.toHaveAttribute('open', '')
  await expect(role.locator('li').first()).toBeHidden()
})

test('roles open and close from the keyboard', async ({ page }) => {
  const role = page.locator('.experience-item').nth(1)
  const summary = role.locator('summary')

  await summary.focus()
  await page.keyboard.press('Enter')
  await expect(role).toHaveAttribute('open', '')
  await expect(role.locator('li').first()).toBeVisible()

  await page.keyboard.press('Space')
  await expect(role).not.toHaveAttribute('open', '')
  await expect(role.locator('li').first()).toBeHidden()
})

test('every role shows its dates, company link and duties', async ({
  page
}) => {
  const roles = page.locator('.experience-item')
  const count = await roles.count()

  for (let i = 0; i < count; i++) {
    const role = roles.nth(i)
    await expect(role.locator('summary')).toContainText(
      /\w+ \d{4} - (\w+ \d{4}|Current)/
    )
    if ((await role.getAttribute('open')) === null)
      await role.locator('summary').click()

    const company = role.locator('.role-context a')
    await expect(company).toBeVisible()
    await expect(company).toHaveAttribute('href', /^https:\/\/\S+$/)
    await expect(company).toHaveText(/\S/)
    expect(await role.locator('li').count()).toBeGreaterThan(0)
    await expect(role.locator('li').first()).toBeVisible()
  }
})
