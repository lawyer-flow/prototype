import { test, expect } from '@playwright/test'
import { versions, devices, scenes, palettes, sprints } from '../src/data/catalog'
const errors: string[] = []
test.beforeEach(({ page }) => {
  errors.length = 0
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
})
test.afterEach(() => expect(errors).toEqual([]))

test('Compare, swap and enlarge versions without losing keyboard focus', async ({ page }) => {
  await page.goto('/evolucion.html')
  const panels = page.locator('select')
  await expect(panels.last()).toHaveValue(String(versions.length - 1))
  await panels.last().selectOption('0')
  await expect(panels.first()).toHaveValue(String(versions.length - 1))
  await page.getByRole('button', { name: 'Móvil', exact: true }).click()
  await page.getByRole('button', { name: 'Ficha', exact: true }).click()
  const zoom = page.locator('.shot').last()
  await zoom.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('#zoom-title')).toContainText('Ficha · V2 · Móvil')
  await page.keyboard.press('Escape')
  await expect(zoom).toBeFocused()
  const total = await page.evaluate(
    async ({ devices, scenes, versions }) => {
      const sources = versions.flatMap(({ id }) =>
        Object.keys(scenes).flatMap((scene) =>
          Object.keys(devices).map(
            (d) => 'screenshots/' + String(id).padStart(2, '0') + '-' + scene + '-' + d + '.png',
          ),
        ),
      )
      for (const src of sources) {
        const img = new Image()
        img.src = src
        await img.decode()
      }
      return sources.length
    },
    { devices, scenes, versions },
  )
  expect(total).toBe(versions.length * 8)
})
test('Historical HTMLs open with demo data', async ({ page }) => {
  await page.goto('/evolucion.html')
  const links = await page
    .locator('.entry a')
    .evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
  for (const href of [...links.slice(0, -1), 'archive/v10-paletas.html']) {
    await page.goto(href)
    await page
      .locator('button.nav,button.nav-button')
      .filter({ hasText: 'Clientes', visible: true })
      .first()
      .click()
    await expect(page.locator('body')).toContainText('María Demo')
    await expect(page.locator('body')).not.toContainText('600 123 456')
  }
})
test('Each sprint adds its own functionality and keeps its changes separate', async ({ page }) => {
  await page.goto('/evolucion.html#sprints')
  for (const [i, s] of sprints.entries()) {
    await page.locator('.choices button').nth(i).click()
    const frame = page.frameLocator('iframe')
    await expect(frame.locator('html')).toHaveAttribute('data-stage', String(i + 1))
    await expect(frame.locator('#nav [data-id="cases"]')).toHaveCount(i > 0 ? 1 : 0)
    await expect(frame.locator('#nav [data-id="agenda"]')).toHaveCount(i === 3 ? 1 : 0)
    if (i === 0) {
      await frame.locator('[data-do="new-client"]').click()
      await frame.locator('#f-name').fill('Solo sprint uno')
      await frame.locator('[type="submit"]').click()
      await expect(frame.locator('h1')).toHaveText('Solo sprint uno')
    } else if (i < 3) {
      await expect(frame.locator('tbody tr')).toHaveCount(6)
      await frame.getByText('María Demo', { exact: true }).click()
      await frame.getByText('Autorización de residencia', { exact: true }).click()
      await expect(frame.locator('.phase')).toHaveCount(i === 2 ? 4 : 0)
    }
    await expect(page.locator('.choices button').nth(i)).toContainText(s.name)
  }
})
test('Lab changes six palettes without leaving the current view', async ({ page }) => {
  await page.goto('/evolucion.html#laboratorio')
  const frame = page.frameLocator('iframe')
  await frame.locator('#nav [data-id="clients"]').click()
  for (const [k, v] of Object.entries(palettes)) {
    await page.getByRole('button', { name: v }).click()
    await expect(frame.locator('html')).toHaveAttribute('data-palette', k)
  }
  await page.getByText('Oscuro', { exact: true }).click()
  await expect(frame.locator('html')).toHaveAttribute('data-mode', 'dark')
  await expect(frame.locator('h1')).toHaveText('Clientes')
  await frame.locator('[data-do="mode"]').click()
  await expect(page.getByText('Claro', { exact: true })).toHaveAttribute('aria-pressed', 'true')
})
test('Homepage opens v11 and Archivo returns to the evolution index', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText('Recordatorios')
  await page.getByRole('link', { name: '← Archivo' }).click()
  await expect(page).toHaveURL(/evolucion\.html#evolucion/)
  await expect(page.locator('h1')).toHaveText('Evolución del diseño')
})
test('Create a client, case, phase and linked reminder, then reset', async ({ page }) => {
  await page.goto('/')
  const act = (name: string) =>
    page
      .locator('[data-do="' + name + '"]')
      .first()
      .click()
  const submit = () => page.locator('#modal [type="submit"]').click()
  await page.locator('#nav [data-id="clients"]').click()
  await page.locator('#query').fill('missing-demo')
  await expect(page.locator('.blank')).toContainText('Sin resultados')
  await act('reset-filter')
  await act('new-client')
  await submit()
  await expect(page.locator('#error')).not.toBeEmpty()
  await page.fill('#f-name', 'Cliente Demo')
  await submit()
  await act('new-case')
  await page.fill('#f-title', 'Asunto Demo')
  await submit()
  await act('phase')
  await page.fill('#f-name', 'Primera fase')
  await submit()
  await act('status')
  await page.locator('.option').filter({ hasText: 'Hecha' }).click()
  await expect(page.locator('.phase-progress')).toContainText('1 de 1')
  await act('add-linked')
  await page.fill('#f-title', 'Tarea Demo')
  await submit()
  await page.reload()
  await expect(page.locator('.task-name')).toHaveText('Tarea Demo')
  await act('toggle')
  await expect(page.locator('.task-name')).toHaveCount(0)
  await act('undo')
  await expect(page.locator('.task-name')).toHaveText('Tarea Demo')
  await act('demo')
  await act('reset')
  await act('yes')
  await expect(page.locator('h1')).toHaveText('Recordatorios')
  await page.keyboard.press('Control+k')
  await page.fill('#everywhere', 'Cliente Demo')
  await expect(page.locator('#hits')).not.toContainText('Cliente Demo')
})
test('Mobile calendar, search and theme', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.locator('.mobile-cal').click()
  await page.locator('.day.today').click()
  await expect(page.locator('.selected-day')).toBeVisible()
  await page.locator('[data-do="no-date"]').click()
  await page.locator('#query').fill('pablo')
  await expect(page.locator('.task')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(page.locator('.task')).toHaveCount(6)
  await page.locator('[data-do="mode"]').click()
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark')
})

test('Bad local data can be reset and missing images leave a working comparison', async ({
  page,
}) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('lawyer-flow.prototype.v11.demo.4', 'bad-json'))
  await page.reload()
  await expect(page.locator('#storage')).toContainText('Datos locales incompatibles')
  await page.locator('.workspace').click()
  await page.locator('[data-do="reset"]').click()
  await page.locator('[data-do="yes"]').click()
  await expect(page.locator('#storage')).toBeEmpty()
  await page.route('**/01-agenda-pc.png', (route) => route.abort())
  await page.goto('/evolucion.html')
  await expect(page.locator('.shot .fallback')).toContainText('Sin captura')
  await expect(page.locator('.panel a').first()).toHaveAttribute('href', 'archive/v01.html')
  await page.locator('select').first().selectOption('1')
  await expect(page.locator('.shot img').first()).toBeVisible()
})
test('Responsive portal and live preview fit mobile, tablet and desktop', async ({ page }) => {
  for (const [width, height] of [
    [375, 812],
    [768, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    for (const path of ['/', '/evolucion.html', '/evolucion.html#laboratorio', '/evolucion.html#sprints']) {
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      if (path.includes('#')) await expect(page.frameLocator('iframe').locator('h1')).toBeVisible()
      for (const frame of page.frames())
        expect(await frame.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        )
    }
  }
})
test('Switch between the original v10 and v11 at the same sprint', async ({ page }) => {
  await page.goto('/evolucion.html#sprints')
  await page.getByRole('button', { name: 'V10' }).click()
  for (let n = 1; n <= 4; n++) {
    await page
      .locator('.choices button')
      .nth(n - 1)
      .click()
    await expect(page.locator('iframe')).toHaveAttribute('src', 'archive/v10.html#sprint=' + n)
    await expect(page.frameLocator('iframe').locator('html')).toHaveAttribute(
      'data-stage',
      String(n),
    )
  }
  await page.getByRole('button', { name: 'V' + versions.at(-1)!.id }).click()
  await expect(page.locator('iframe')).toHaveAttribute('src', './#sprint=4')
})

test('Portal theme follows the system until changed and persists across views', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/evolucion.html')
  const root = page.locator('html')
  await expect(root).toHaveAttribute('data-portal-theme', 'dark')
  await page.getByRole('button', { name: 'Activar modo claro' }).click()
  await page.reload()
  await expect(root).toHaveAttribute('data-portal-theme', 'light')
  await page.getByRole('button', { name: 'Activar modo oscuro' }).click()
  await page.locator('.shot').first().click()
  await expect(page.locator('dialog')).toHaveCSS('background-color', 'rgb(23, 34, 53)')
  await page.keyboard.press('Escape')
  await page.getByRole('link', { name: 'Sprints' }).click()
  await expect(root).toHaveAttribute('data-portal-theme', 'dark')
})
