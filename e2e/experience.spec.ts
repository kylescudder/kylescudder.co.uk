import type { Locator } from '@playwright/test'
import { expect, test } from './fixtures'

// Runs an action that toggles a role and returns whether the role is open once
// the page's own toggle handling has finished, so a role that springs back
// open (or shut) cannot pass on a momentary state.
type WatchedDetails = HTMLDetailsElement & { nextToggle?: Promise<void> }

async function settledOpenState(role: Locator, action: () => Promise<void>) {
  await role.evaluate((details: WatchedDetails) => {
    details.nextToggle = new Promise((resolve) =>
      details.addEventListener('toggle', () => resolve(), { once: true })
    )
  })
  await action()
  return role.evaluate(async (details: WatchedDetails) => {
    await details.nextToggle
    await new Promise((resolve) =>
      requestAnimationFrame(() => setTimeout(resolve))
    )
    return details.open
  })
}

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
  expect(
    await settledOpenState(role, () => role.locator('summary').click())
  ).toBe(false)

  await expect(role).not.toHaveAttribute('open', '')
  await expect(role.locator('li').first()).toBeHidden()
})

test('roles open and close from the keyboard', async ({ page }) => {
  const role = page.locator('.experience-item').nth(1)
  const summary = role.locator('summary')

  await summary.focus()
  expect(await settledOpenState(role, () => page.keyboard.press('Enter'))).toBe(
    true
  )
  await expect(role).toHaveAttribute('open', '')
  await expect(role.locator('li').first()).toBeVisible()

  expect(await settledOpenState(role, () => page.keyboard.press('Space'))).toBe(
    false
  )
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
