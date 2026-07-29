import { expect, test } from '@playwright/test'

test('happy path: category, question, story and locale', async ({ page }) => {
  await page.goto('/#/explore')
  await page.getByRole('button', { name: /Architettura/i }).click()
  await expect(page.getByRole('heading', { name: 'Che cosa vuoi esplorare?' })).toBeVisible()

  await page.getByRole('button', { name: /Come costruisce un'impresa/i }).click()
  await expect(page.getByRole('heading', { name: /Come costruisce un'impresa/i })).toBeVisible()

  await page.getByRole('button', { name: /Apri il racconto: Officine ICO/i }).click()
  await expect(page.getByRole('heading', { name: /Officine ICO: una fabbrica/i })).toBeVisible()

  await page.getByRole('button', { name: 'ES', exact: true }).click()
  await expect(page.getByRole('heading', { name: /Talleres ICO/i })).toBeVisible()
  await expect(page).toHaveURL(/#\/story\/officine-ico$/)
})

test('all nine categories remain available without drag or hover', async ({ page }) => {
  await page.goto('/#/explore')
  const categories = [
    'Storia aziendale',
    'Tecnologia',
    'Pubblicità e design',
    'Architettura',
    'Prodotti',
    'Attività sociali',
    'Personaggi',
    'Iniziative culturali',
    'Lavoro'
  ]
  for (const category of categories) {
    await expect(page.getByRole('button', { name: new RegExp(category, 'i') })).toBeVisible()
  }

  const topology = await page.evaluate(() =>
    [...document.querySelectorAll<SVGGElement>('.explore-constellation__family')].map((family) => {
      const slug = family.dataset.slug!
      const clusters = [...family.querySelectorAll<SVGGElement>('.explore-constellation__microcluster')]
      const label = document.querySelector<HTMLElement>(`.category-node--${slug}`)!
      const labelRect = label.getBoundingClientRect()
      const labelText = label.querySelector<HTMLElement>('.category-node__label')!
      const labelLineHeight = Number.parseFloat(getComputedStyle(labelText).lineHeight)
      const orbRect = label.querySelector<HTMLElement>('.category-node__orb')!.getBoundingClientRect()
      const centers = clusters.map((cluster) => {
        const rect = cluster.getBoundingClientRect()
        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      })
      const familyCenter = centers.reduce(
        (center, point) => ({
          x: center.x + point.x / centers.length,
          y: center.y + point.y / centers.length
        }),
        { x: 0, y: 0 }
      )
      return {
        slug,
        clusters: clusters.length,
        dots: clusters.map((cluster) => cluster.querySelectorAll('circle').length),
        lines: Math.round(labelText.getBoundingClientRect().height / labelLineHeight),
        alignment: Math.hypot(
          labelRect.left + labelRect.width / 2 - familyCenter.x,
          labelRect.top + labelRect.height / 2 - familyCenter.y
        ),
        orbAlignment: Math.hypot(
          orbRect.left + orbRect.width / 2 - familyCenter.x,
          orbRect.top + orbRect.height / 2 - familyCenter.y
        ),
        orbWidth: orbRect.width,
        orbHeight: orbRect.height
      }
    })
  )

  expect(topology).toHaveLength(9)
  expect(topology.every(({ clusters }) => clusters === 5)).toBe(true)
  expect(topology.every(({ dots }) => dots.every((count) => count === 6))).toBe(true)
  expect(Math.max(...topology.map(({ alignment }) => alignment))).toBeLessThan(2)
  expect(Math.max(...topology.map(({ orbAlignment }) => orbAlignment))).toBeLessThan(2)
  expect(topology.every(({ orbWidth, orbHeight }) => (
    orbWidth >= 104 &&
    orbWidth <= 124 &&
    Math.abs(orbWidth - orbHeight) < 0.1
  ))).toBe(true)

  expect(Object.fromEntries(topology.map(({ slug, lines }) => [slug, lines]))).toEqual({
    'storia-aziendale': 2,
    tecnologia: 1,
    'pubblicita-design': 2,
    architettura: 1,
    prodotti: 1,
    'attivita-sociali': 2,
    personaggi: 1,
    'iniziative-culturali': 2,
    lavoro: 1
  })

  const network = await page.evaluate(() => {
    const anchors = new Map(
      [...document.querySelectorAll<SVGGElement>('[data-cluster]')].map((cluster) => {
        const translation = cluster.transform.baseVal.getItem(0).matrix
        return [cluster.dataset.cluster!, { x: translation.e, y: translation.f }]
      })
    )
    const endpoints = new Set<string>()
    let curvesThroughCenter = 0
    const errors = [...document.querySelectorAll<SVGPathElement>('.explore-constellation__curve')].flatMap((path) => {
      const fromId = path.dataset.from!
      const toId = path.dataset.to!
      const from = anchors.get(fromId)!
      const to = anchors.get(toId)!
      const start = path.getPointAtLength(0)
      const end = path.getPointAtLength(path.getTotalLength())
      const length = path.getTotalLength()
      const crossesCenter = Array.from({ length: 37 }, (_, index) => path.getPointAtLength(length * index / 36))
        .some((point) => point.x >= 1250 && point.x <= 1950 && point.y >= 600 && point.y <= 1180)
      if (crossesCenter) curvesThroughCenter += 1
      endpoints.add(fromId)
      endpoints.add(toId)
      return [
        Math.hypot(start.x - from.x, start.y - from.y),
        Math.hypot(end.x - to.x, end.y - to.y)
      ]
    })

    return {
      linkCount: errors.length / 2,
      curvesThroughCenter,
      maxEndpointError: Math.max(...errors),
      unlinkedClusters: [...anchors.keys()].filter((id) => !endpoints.has(id))
    }
  })

  expect(network.linkCount).toBeGreaterThanOrEqual(60)
  expect(network.curvesThroughCenter).toBeGreaterThanOrEqual(15)
  expect(network.maxEndpointError).toBeLessThan(0.1)
  expect(network.unlinkedClusters).toEqual([])

  const architectureButton = page.getByRole('button', { name: 'Architettura', exact: true })
  const architectureOrb = architectureButton.locator('.category-node__orb')
  await architectureButton.hover()
  await expect(architectureButton.locator('..')).toHaveClass(/is-active/)
  await expect(architectureOrb).toHaveCSS('background-color', 'rgb(35, 35, 35)')
  await expect.poll(() => architectureButton.evaluate((button) => {
    const matrix = new DOMMatrix(getComputedStyle(button).transform)
    return matrix.a
  })).toBeGreaterThan(1.05)
})

test('the selected question becomes the center of the radial story bloom', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('olivetti-motion', 'full'))
  await page.goto('/#/category/architettura')

  await page
    .getByRole('button', { name: /Come l'architettura comunica una visione/i })
    .first()
    .click()

  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.routeTransition)).toBe('question-bloom')

  const choreography = await page.evaluate(() => {
    const root = document.documentElement
    return {
      header: getComputedStyle(document.querySelector('.app-header')!).viewTransitionName,
      source: getComputedStyle(root, '::view-transition-old(question-anchor)').animationName,
      destination: getComputedStyle(root, '::view-transition-new(question-anchor)').animationName,
      seed: getComputedStyle(root, '::view-transition-old(story-ray-4)').animationName,
      firstRay: getComputedStyle(root, '::view-transition-new(story-ray-4)').animationName,
      label: getComputedStyle(root, '::view-transition-new(story-label-4)').animationName,
      oldPage: getComputedStyle(root, '::view-transition-old(page-stage)').animationName
    }
  })

  expect(choreography).toEqual({
    header: 'app-header',
    source: 'question-anchor-source',
    destination: 'question-anchor-destination',
    seed: 'question-story-seed-expand',
    firstRay: 'question-story-ellipse-enter',
    label: 'question-story-label-enter',
    oldPage: 'question-field-leave'
  })

  await expect(page).toHaveURL(/#\/question\/architettura-visione$/)
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.routeTransition)).toBeUndefined()

  const flower = await page.evaluate(() => {
    const focusRect = document.querySelector('.stories-focus')!.getBoundingClientRect()
    const center = {
      x: focusRect.left + focusRect.width / 2,
      y: focusRect.top + focusRect.height / 2
    }
    const petals = [...document.querySelectorAll<HTMLElement>('.story-card')].map((element) => {
      const rect = element.getBoundingClientRect()
      const style = getComputedStyle(element)
      const image = element.querySelector<HTMLImageElement>('img')!
      const worldImageTransform = new DOMMatrix(style.transform)
        .multiply(new DOMMatrix(getComputedStyle(image).transform))
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2
      return {
        width: parseFloat(style.width),
        height: parseFloat(style.height),
        radius: Math.hypot(x - center.x, y - center.y),
        angle: (Math.atan2(y - center.y, x - center.x) * 180 / Math.PI + 360) % 360,
        imageRotation: Math.atan2(worldImageTransform.b, worldImageTransform.a) * 180 / Math.PI,
        clip: getComputedStyle(element.querySelector('.story-card__image')!).clipPath
      }
    })
    return petals
  })

  expect(flower).toHaveLength(6)
  expect(new Set(flower.map(({ width }) => width.toFixed(1))).size).toBe(1)
  expect(new Set(flower.map(({ height }) => height.toFixed(1))).size).toBe(1)
  expect(Math.max(...flower.map(({ radius }) => radius)) - Math.min(...flower.map(({ radius }) => radius))).toBeLessThan(1)
  expect(flower.every(({ clip }) => clip.startsWith('ellipse('))).toBe(true)
  expect(flower.every(({ imageRotation }) => Math.abs(imageRotation) < 0.5)).toBe(true)

  const angles = flower.map(({ angle }) => angle).sort((a, b) => a - b)
  expect(angles.map((angle) => Math.round(angle))).toEqual([30, 90, 150, 210, 270, 330])
  const gaps = angles.map((angle, index) => (angles[(index + 1) % angles.length] - angle + 360) % 360)
  expect(gaps.every((gap) => Math.abs(gap - 60) < 0.5)).toBe(true)
})

test('the production build makes no external runtime requests', async ({ page }) => {
  const external: string[] = []
  page.on('request', (request) => {
    const url = new URL(request.url())
    if (url.hostname !== '127.0.0.1') external.push(request.url())
  })
  await page.goto('/#/question/costruisce-luoghi')
  await page.waitForLoadState('networkidle')
  expect(external).toEqual([])
})

test('story content follows the ellipse with wheel and drag gestures', async ({ page }) => {
  await page.goto('/#/story/palazzo-uffici')
  await expect(page.getByRole('heading', { name: /Palazzo Uffici: una sede/i })).toBeVisible()

  const orbit = page.locator('.story-orbit-journey')
  const primary = page.locator('.story-orbit-item--primary')
  const position = async () => primary.evaluate((element) => {
    const item = element as HTMLElement
    return {
      left: Number.parseFloat(item.style.left),
      top: Number.parseFloat(item.style.top)
    }
  })

  expect(await page.locator('.journey-controls').count()).toBe(0)

  const start = await position()
  await orbit.dispatchEvent('wheel', { deltaX: 0, deltaY: 500 })
  await expect.poll(async () => (await position()).left).toBeLessThan(start.left - 10)
  await expect.poll(async () => (await position()).top).toBeLessThan(start.top - 5)

  const afterWheel = await position()
  const bounds = await orbit.boundingBox()
  expect(bounds).not.toBeNull()
  if (!bounds) return

  await page.mouse.move(bounds.x + bounds.width * 0.82, bounds.y + bounds.height * 0.75)
  await page.mouse.down()
  await page.mouse.move(bounds.x + bounds.width * 0.35, bounds.y + bounds.height * 0.75, { steps: 8 })
  await page.mouse.up()

  await expect.poll(async () => (await position()).top).toBeLessThan(afterWheel.top - 20)
})

test('the active caption stays attached and clear of the central story node', async ({ page }) => {
  await page.setViewportSize({ width: 1348, height: 597 })
  await page.goto('/#/story/palazzo-uffici')
  await expect(page.getByRole('heading', { name: /Palazzo Uffici: una sede/i })).toBeVisible()

  const orbit = page.locator('.story-orbit-journey')
  const cards = page.locator('.story-orbit-card')
  const checkpoints = [0, 32, 68, 104, 140]
  let currentProgress = 0

  for (const checkpoint of checkpoints) {
    if (checkpoint > currentProgress) {
      await orbit.dispatchEvent('wheel', {
        deltaX: 0,
        deltaY: (checkpoint - currentProgress) * 10
      })
      currentProgress = checkpoint
    }

    const node = await page.locator('.story-orbit__story-node').boundingBox()
    expect(node).not.toBeNull()
    if (!node) return

    let visibleCaptions = 0
    for (let index = 0; index < await cards.count(); index += 1) {
      const card = cards.nth(index)
      const cardOpacity = Number(await card.evaluate((element) => getComputedStyle(element).opacity))
      if (cardOpacity < 0.24) continue

      const media = card.locator(':scope > .story-orbit-card__media')
      const mediaBox = await media.boundingBox()
      expect(mediaBox).not.toBeNull()
      if (!mediaBox) continue

      const overlapsNodeHorizontally =
        mediaBox.x < node.x + node.width &&
        mediaBox.x + mediaBox.width > node.x
      const overlapsNodeVertically =
        mediaBox.y < node.y + node.height &&
        mediaBox.y + mediaBox.height > node.y
      expect(overlapsNodeHorizontally && overlapsNodeVertically).toBe(false)

      const caption = card.locator(':scope > .story-orbit-card__caption')
      if (!await caption.count()) continue
      const captionOpacity = Number(await caption.evaluate((element) => getComputedStyle(element).opacity))
      if (captionOpacity <= 0.1) continue

      visibleCaptions += 1
      const captionBox = await caption.boundingBox()
      expect(captionBox).not.toBeNull()
      if (captionBox) expect(captionBox.y).toBeGreaterThanOrEqual(mediaBox.y + mediaBox.height - 1)
    }

    expect(visibleCaptions).toBe(1)
  }
})
