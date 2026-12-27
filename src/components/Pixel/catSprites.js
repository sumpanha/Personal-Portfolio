const FRAME_W = 16
const FRAME_H = 12

const PALETTE = {
  o: '#2f2824',
  b: '#e2a05a',
  d: '#c07a3a',
  w: '#fff3de',
  p: '#f2a7a0',
  y: '#f4c445',
  k: '#2f2824',
}

const SIT_BASE = [
  '...o......o...',
  '..obo....obo..',
  '..obbo..obbo..',
  '..obbbbbbbbo..',
  '.obbbbbbbbbbo.',
  '.obyybbbbyybo.',
  '.obbbbppbbbbo.',
  '.obbbwwwwbbbo.',
  '..obbbwwbbbo..',
  '.obbbbwwbbbbo.',
  '.obwwbbbbwwbo.',
  '..oooo..oooo..',
]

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

function drawRows(grid, rows, offsetX = 0, offsetY = 0) {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x += 1) {
      const ch = row[x]
      if (ch !== '.') setPx(grid, x + offsetX, y + offsetY, ch)
    }
  })
}

function drawFrontTail(grid, variant) {
  // Tail tucked along the right side of the sitting cat
  for (let y = 6; y <= 11; y += 1) {
    setPx(grid, 13, y, 'o')
    setPx(grid, 14, y, y <= 8 ? 'd' : 'b')
    setPx(grid, 15, y, 'o')
  }
  if (variant === 0) {
    setPx(grid, 13, 5, 'o')
    setPx(grid, 14, 5, 'd')
    setPx(grid, 14, 6, 'd')
  } else {
    setPx(grid, 14, 5, 'o')
    setPx(grid, 15, 5, 'o')
    setPx(grid, 14, 6, 'd')
    setPx(grid, 14, 7, 'd')
  }
}

function buildSit({ eyes = 'open', tailVariant = 0, blush = false } = {}) {
  const grid = createGrid()
  drawRows(grid, SIT_BASE)
  drawFrontTail(grid, tailVariant)

  if (eyes === 'closed') {
    ;[3, 4, 9, 10].forEach((x) => setPx(grid, x, 5, 'k'))
    // Add tiny lower eyelid pixels so the closed eyes read as sleepy lines
    setPx(grid, 3, 6, 'b')
    setPx(grid, 10, 6, 'b')
  } else if (eyes === 'happy') {
    setPx(grid, 3, 5, 'o')
    setPx(grid, 4, 5, 'k')
    setPx(grid, 9, 5, 'k')
    setPx(grid, 10, 5, 'o')
    setPx(grid, 3, 4, 'k')
    setPx(grid, 10, 4, 'k')
  }

  if (blush) {
    setPx(grid, 2, 6, 'p')
    setPx(grid, 11, 6, 'p')
  }

  return grid
}

function buildSleep(frame) {
  const grid = createGrid()

  // Curled body
  drawRect(grid, 2, 7, 14, 11, 'o')
  drawRect(grid, 3, 8, 13, 10, 'b')
  drawRect(grid, 5, 8, 5, 9, 'd')
  drawRect(grid, 8, 8, 8, 9, 'd')
  drawRect(grid, 11, 8, 11, 9, 'd')

  // Head resting on paws
  drawRect(grid, 9, 5, 15, 10, 'o')
  drawRect(grid, 10, 6, 14, 9, 'b')
  setPx(grid, 10, 4, 'o')
  setPx(grid, 11, 4, 'o')
  setPx(grid, 11, 5, 'b')
  setPx(grid, 13, 4, 'o')
  setPx(grid, 14, 4, 'o')
  setPx(grid, 13, 5, 'b')
  setPx(grid, 12, 8, 'k')
  setPx(grid, 13, 8, 'k')
  setPx(grid, 14, 9, 'p')
  setPx(grid, 11, 9, 'w')
  setPx(grid, 10, 10, 'w')
  setPx(grid, 11, 10, 'w')
  setPx(grid, 12, 10, 'w')

  // Tail wrapped around the front
  drawRect(grid, 1, 10, 5, 11, 'o')
  drawRect(grid, 2, 10, 4, 10, frame === 0 ? 'd' : 'b')
  if (frame === 1) {
    setPx(grid, 2, 9, 'd')
    setPx(grid, 1, 9, 'o')
  }

  return grid
}

function buildSideCat(frameIndex, { jumping = false } = {}) {
  const grid = createGrid()

  // Tail behind the body
  if (jumping) {
    drawRect(grid, 0, 6, 2, 7, 'o')
    drawRect(grid, 1, 6, 2, 6, 'd')
  } else {
    const lift = frameIndex % 2 === 0 ? 0 : 1
    drawRect(grid, 0, 5 - lift, 2, 6 - lift, 'o')
    drawRect(grid, 1, 5 - lift, 2, 5 - lift, 'd')
  }

  // Body
  drawRect(grid, 2, 4, 11, 9, 'o')
  drawRect(grid, 3, 5, 10, 8, 'b')
  drawRect(grid, 5, 5, 5, 6, 'd')
  drawRect(grid, 7, 5, 7, 6, 'd')
  drawRect(grid, 5, 8, 8, 8, 'w')

  // Head
  drawRect(grid, 10, 2, 15, 7, 'o')
  drawRect(grid, 11, 3, 14, 6, 'b')
  setPx(grid, 11, 1, 'o')
  setPx(grid, 11, 2, 'o')
  setPx(grid, 12, 2, 'b')
  setPx(grid, 14, 1, 'o')
  setPx(grid, 14, 2, 'o')
  setPx(grid, 13, 2, 'b')
  setPx(grid, 13, 4, 'y')
  setPx(grid, 14, 5, 'p')
  setPx(grid, 12, 5, 'w')
  setPx(grid, 13, 6, 'w')

  // Legs
  if (jumping) {
    drawRect(grid, 4, 9, 5, 10, 'o')
    setPx(grid, 4, 10, 'w')
    drawRect(grid, 8, 9, 9, 10, 'o')
    setPx(grid, 9, 10, 'w')
    if (frameIndex === 1) {
      drawRect(grid, 3, 10, 4, 11, 'o')
      setPx(grid, 4, 11, 'w')
      drawRect(grid, 9, 10, 10, 11, 'o')
      setPx(grid, 9, 11, 'w')
    }
  } else {
    const poses = [
      { back: 3, front: 9 },
      { back: 2, front: 8 },
      { back: 4, front: 10 },
      { back: 5, front: 8 },
    ]
    const pose = poses[frameIndex % 4]
    drawRect(grid, pose.back, 9, pose.back + 1, 11, 'o')
    setPx(grid, pose.back, 10, 'b')
    setPx(grid, pose.back, 11, 'w')
    drawRect(grid, pose.front, 9, pose.front + 1, 11, 'o')
    setPx(grid, pose.front + 1, 10, 'b')
    setPx(grid, pose.front + 1, 11, 'w')
  }

  return grid
}

function buildJump(frame) {
  const grid = buildSideCat(frame, { jumping: true })
  // Lift the whole cat one row inside the frame for an airborne pose
  for (let y = 0; y < FRAME_H - 1; y += 1) {
    for (let x = 0; x < FRAME_W; x += 1) {
      grid[y][x] = grid[y + 1][x]
    }
  }
  for (let x = 0; x < FRAME_W; x += 1) grid[FRAME_H - 1][x] = '.'
  return grid
}

function framesToDataUri(frames) {
  const spriteWidth = FRAME_W * frames.length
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
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const FRAMES = {
  idle: [buildSit({ tailVariant: 0 }), buildSit({ tailVariant: 1 })],
  sit: [buildSit({ tailVariant: 0 }), buildSit({ eyes: 'closed', tailVariant: 0 })],
  blink: [buildSit({ eyes: 'closed' }), buildSit({ eyes: 'open' })],
  excited: [
    buildSit({ eyes: 'happy', blush: true, tailVariant: 0 }),
    buildSit({ eyes: 'happy', blush: true, tailVariant: 1 }),
  ],
  walk: [
    buildSideCat(0),
    buildSideCat(1),
    buildSideCat(2),
    buildSideCat(3),
  ],
  jump: [buildJump(0), buildJump(1)],
  sleep: [buildSleep(0), buildSleep(1)],
}

const spriteCache = {}

export function getCatSprite(state) {
  const key = FRAMES[state] ? state : 'idle'
  if (!spriteCache[key]) {
    spriteCache[key] = framesToDataUri(FRAMES[key])
  }
  return spriteCache[key]
}

export const CAT_STATE_CONFIG = {
  idle: { frames: 2, speed: '1.5s' },
  sit: { frames: 2, speed: '2.8s' },
  blink: { frames: 2, speed: '2.6s' },
  excited: { frames: 2, speed: '0.32s' },
  walk: { frames: 4, speed: '0.58s' },
  jump: { frames: 2, speed: '0.3s' },
  sleep: { frames: 2, speed: '2.8s' },
}
