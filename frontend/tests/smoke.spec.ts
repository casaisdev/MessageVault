import { test, expect } from '@playwright/test'

// The smoke build uses placeholder WalletConnect/Alchemy credentials, so those
// third-party services answer 4xx. Network failures from external hosts are
// expected here; every other console error (and any uncaught exception) fails.
function isExternalResourceFailure(text: string, url: string, baseURL: string): boolean {
  if (!text.startsWith('Failed to load resource')) return false
  try {
    return new URL(url).origin !== new URL(baseURL).origin
  } catch {
    return false
  }
}

test('production build loads without console errors and shows the connect wallet button', async ({ page, baseURL }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return
    const url = msg.location().url
    if (isExternalResourceFailure(msg.text(), url, baseURL!)) return
    errors.push(`${msg.text()} (${url})`)
  })
  page.on('pageerror', (err) => errors.push(err.message))

  await page.goto('/')
  await expect(page.getByRole('button', { name: /connect wallet/i }).first()).toBeVisible({ timeout: 30_000 })
  await page.waitForLoadState('networkidle').catch(() => {})

  expect(errors, errors.join('\n')).toEqual([])
})
