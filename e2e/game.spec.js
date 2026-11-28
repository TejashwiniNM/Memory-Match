import { expect, test } from '@playwright/test'

const cards = (page) => page.getByRole('group', { name: /Memory cards/ }).getByRole('button')

async function playNextPair(page) {
  const boardCards = cards(page)
  const faceDown = []

  for (let index = 0; index < await boardCards.count(); index += 1) {
    const candidate = boardCards.nth(index)
    if ((await candidate.getAttribute('aria-label'))?.startsWith('Face-down card')) {
      faceDown.push(candidate)
      if (faceDown.length === 2) break
    }
  }

  if (faceDown.length < 2) throw new Error('Two face-down cards are required to make a move.')
  await faceDown[0].click()
  await faceDown[1].click()
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0.999999
  })
  await page.goto('/')
  await page.evaluate(() => window.localStorage.clear())
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Find all 8 pairs' })).toBeVisible()
})

test('difficulty changes reset the board and deal the selected number of pairs', async ({ page }) => {
  const boardCards = cards(page)
  await expect(boardCards).toHaveCount(16)

  await page.getByRole('button', { name: 'Gentle, 4 pairs' }).click()
  await expect(boardCards).toHaveCount(8)
  await expect(page.getByRole('heading', { name: 'Find all 4 pairs' })).toBeVisible()

  await page.getByRole('button', { name: 'Challenge, 12 pairs' }).click()
  await expect(boardCards).toHaveCount(24)
  await expect(page.getByRole('heading', { name: 'Find all 12 pairs' })).toBeVisible()
})

test('a completed round records a personal best for its difficulty and keeps it after reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Gentle, 4 pairs' }).click()

  for (let pair = 0; pair < 4; pair += 1) {
    await playNextPair(page)
  }

  await expect(page.getByRole('status')).toContainText('All 4 pairs')
  const gentleRecord = page.getByRole('listitem').filter({ hasText: 'Gentle' })
  await expect(gentleRecord).toContainText(/04 moves · \d{2}:\d{2}/)

  await page.reload()
  const savedRecord = page.getByRole('listitem').filter({ hasText: 'Gentle' })
  await expect(savedRecord).toContainText(/04 moves · \d{2}:\d{2}/)
  await expect(page.getByRole('listitem').filter({ hasText: 'Challenge' })).toContainText('Not set')
})

test('new game resets progress without changing the selected difficulty', async ({ page }) => {
  await page.getByRole('button', { name: 'Gentle, 4 pairs' }).click()
  await playNextPair(page)
  await expect(page.getByRole('group', { name: 'Game statistics' })).toContainText('01')

  await page.getByRole('button', { name: 'New game' }).click()
  await expect(page.getByRole('heading', { name: 'Find all 4 pairs' })).toBeVisible()
  await expect(page.getByRole('group', { name: 'Game statistics' })).toContainText('00')
  await expect(cards(page)).toHaveCount(8)
})
