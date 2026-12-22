import { drawLight, expect, fly, openMenu, test } from './help'

test.beforeEach(({ page }) => drawLight(page))

test('win a sortie and keep the score', async ({ page }) => {
  await fly(page, 'sortie')
  await page.evaluate(() => {
    const g = window.lowSun
    g.autopilot = true
    for (let i = 0; i < 400 && !g.combat!.over; i++) {
      g.advance(0.2)
      g.combat!.health = 100
      for (const e of g.combat!.enemies)
        (g.combat as unknown as { damage(e: unknown, n: number): void }).damage(e, 999)
    }
    g.advance(4)
  })
  await expect(page.locator('#result-title')).toHaveText('공중전 승리')
  await expect(page.locator('#result-note')).toContainText('16기 격추')
  await openMenu(page)
  await expect(page.locator('[data-mode=sortie]')).toContainText('최고 3100')
})

test('an abandoned race cannot replace the result of a sortie', async ({ page }) => {
  await fly(page, 'race')
  await page.evaluate(async () => {
    const g = window.lowSun
    g.autopilot = true
    while (!g.race!.finished) g.advance(0.1)
    await g.play('sortie')
    while (!g.combat!.over) {
      g.advance(0.2)
      g.combat!.health = 100
      for (const e of g.combat!.enemies)
        (g.combat as unknown as { damage(e: unknown, n: number): void }).damage(e, 999)
      g.flight.pos.y = 900
    }
    g.advance(4)
  })
  await expect(page.locator('#result-title')).toHaveText('공중전 승리')
})

test('lose a sortie', async ({ page }) => {
  await fly(page, 'sortie')
  await page.evaluate(() => {
    const g = window.lowSun
    g.autopilot = true
    g.advance(3)
    g.combat!.hurt(200, g.flight.pos)
    g.advance(3)
  })
  await expect(page.locator('#result-title')).toHaveText('격추당했어요')
  await page.locator('#retry').click()
  await page.waitForFunction(
    () => window.lowSun.phase === 'flying' && window.lowSun.combat!.health === 100,
  )
})
