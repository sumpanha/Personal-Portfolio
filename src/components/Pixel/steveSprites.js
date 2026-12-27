const FRAME_W = 14
const FRAME_H = 16
const FRAME_COUNT = 4

const PALETTE = {
  h: '#3a2a1e',
  s: '#c98f65',
  e: '#231b16',
  t: '#1f9d9a',
  d: '#167673',
  p: '#36498f',
  k: '#2c2f3a',
  l: '#7cc36c',
  g: '#4b9a50',
  b: '#8c603d',
}

function createGrid() {
  return Array.from({ length: FRAME_H }, () => Array(FRAME_W).fill('.'))
}

function setPx(grid, x, y, ch) {
  if (x < 0 || x >= FRAME_W || y < 0 || y >= FRAME_H) return
  grid[y][x] = ch
}

function drawRect(grid, x1, y1, x2, y2, ch) {
  for (let y = y1; y <= y2; y += 1) {
    for (let x = x1; x <= x2; x += 1) {
      setPx(grid, x, y, ch)
    }
  }
}

function drawLeg(grid, x1, x2, lifted) {
  if (lifted) {
    // Foot raised mid-step
    drawRect(grid, x1, 11, x2, 12, 'p')
    drawRect(grid, x1, 13, x2, 13, 'k')
  } else {
    drawRect(grid, x1, 11, x2, 13, 'p')
    drawRect(grid, x1, 14, x2, 14, 'k')
  }
}

function buildSteveFrame(frame) {
  const grid = createGrid()
  const bob = frame % 2

  // Head (hair, face, eyes)
  drawRect(grid, 4, 1, 9, 2, 'h')
  drawRect(grid, 4, 3, 9, 5, 's')
  setPx(grid, 4, 3, 'h')
  setPx(grid, 9, 3, 'h')
  setPx(grid, 5, 4, 'e')
  setPx(grid, 8, 4, 'e')

  // Torso shirt
  drawRect(grid, 4, 6, 9, 10, 't')
  drawRect(grid, 6, 6, 7, 6, 's')
  drawRect(grid, 4, 10, 9, 10, 'd')

  // Left arm hanging
  drawRect(grid, 2, 6, 3, 8, 't')
  drawRect(grid, 2, 9, 3, 9, 's')

  // Raised right arm holding a grass block
  const blockTop = 1 - bob
  const armTop = blockTop + 4
  drawRect(grid, 10, armTop, 11, armTop + 2, 't')
  drawRect(grid, 10, armTop + 3, 11, armTop + 3, 's')

  // Held block (4x4 grass block)
  drawRect(grid, 10, blockTop, 13, blockTop, 'l')
  drawRect(grid, 10, blockTop + 1, 13, blockTop + 2, 'g')
  drawRect(grid, 10, blockTop + 3, 13, blockTop + 3, 'b')

  // Legs alternate while walking
  const leftLifted = frame === 0 || frame === 3
  const rightLifted = frame === 2 || frame === 3
  drawLeg(grid, 4, 6, leftLifted)
  drawLeg(grid, 7, 9, rightLifted)

  return grid
}

let cachedSprite = null

export function getSteveSprite() {
  if (cachedSprite) return cachedSprite

  const frames = Array.from({ length: FRAME_COUNT }, (_, index) =>
    buildSteveFrame(index),
  )
  const spriteWidth = FRAME_W * FRAME_COUNT
  const rects = []

  frames.forEach((grid, frameIndex) => {
    grid.forEach((row, y) => {
      row.forEach((ch, x) => {
        const fill = PALETTE[ch]
        if (!fill) return
        rects.push(
          `<rect x="${frameIndex * FRAME_W + x}" y="${y}" width="1" height="1" fill="${fill}"/>`,
        )
      })
    })
  })

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${spriteWidth} ${FRAME_H}" width="${spriteWidth}" height="${FRAME_H}" shape-rendering="crispEdges">${rects.join('')}</svg>`
  cachedSprite = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  return cachedSprite
}
