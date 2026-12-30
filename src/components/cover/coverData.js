export const SCENE_W = 1720
export const SCENE_H = 400
export const HORIZON = 250
export const RIVER_BOTTOM = 352

function mulberry32(seed) {
  let a = seed
  return function random() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hashString(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/* ----------------------------- Stars ----------------------------- */
export const STARS = (() => {
  const random = mulberry32(20260702)
  const stars = []
  for (let i = 0; i < 84; i += 1) {
    const x = Math.round(random() * (SCENE_W - 20) + 10)
    const y = Math.round(random() * 214 + 6)
    const inMoonArea = x > 1320 && x < 1470 && y > 20 && y < 140
    if (inMoonArea && random() > 0.2) {
      i -= 1
      continue
    }
    stars.push({
      id: i,
      x,
      y,
      size: random() > 0.82 ? 3.4 : random() > 0.55 ? 2.4 : 1.8,
      duration: +(2.4 + random() * 3.6).toFixed(2),
      delay: +(-random() * 6).toFixed(2),
      opacity: +(0.55 + random() * 0.45).toFixed(2),
    })
  }
  return stars
})()

/* ---------------------------- Clouds ----------------------------- */
export const CLOUDS = [
  {
    id: 'c1',
    x: 60,
    y: 54,
    scale: 1.05,
    duration: 150,
    delay: -32,
    blocks: [
      [0, 14, 112, 10],
      [14, 7, 78, 8],
      [34, 0, 44, 8],
      [96, 10, 34, 8],
      [10, 22, 96, 6],
    ],
  },
  {
    id: 'c2',
    x: 420,
    y: 96,
    scale: 0.72,
    duration: 190,
    delay: -110,
    blocks: [
      [0, 12, 92, 9],
      [16, 5, 58, 8],
      [36, 0, 30, 6],
      [78, 9, 26, 7],
    ],
  },
  {
    id: 'c3',
    x: 760,
    y: 38,
    scale: 1.28,
    duration: 220,
    delay: -150,
    blocks: [
      [0, 15, 128, 11],
      [18, 8, 84, 8],
      [44, 0, 46, 9],
      [108, 9, 40, 9],
      [12, 25, 108, 7],
    ],
  },
  {
    id: 'c4',
    x: 1080,
    y: 118,
    scale: 0.82,
    duration: 170,
    delay: -70,
    blocks: [
      [0, 12, 104, 9],
      [20, 5, 62, 8],
      [46, 0, 32, 6],
      [86, 9, 30, 7],
    ],
  },
  {
    id: 'c5',
    x: 210,
    y: 148,
    scale: 0.6,
    duration: 235,
    delay: -190,
    blocks: [
      [0, 10, 84, 8],
      [14, 4, 50, 7],
      [40, 0, 24, 5],
    ],
  },
  {
    id: 'c6',
    x: 1320,
    y: 64,
    scale: 0.66,
    duration: 205,
    delay: -8,
    blocks: [
      [0, 10, 88, 8],
      [18, 4, 48, 7],
      [38, 0, 26, 5],
      [72, 8, 24, 6],
    ],
  },
]

/* ------------------------- Far skyline --------------------------- */
export const FAR_SKYLINE = (() => {
  const random = mulberry32(9917)
  const items = []
  let x = -12
  let i = 0
  while (x < SCENE_W + 20) {
    const w = Math.round(16 + random() * 30)
    const h = Math.round(22 + random() * 88)
    items.push({ id: `far-${i}`, x, w, h })
    x += w + Math.round(random() * 6)
    i += 1
  }
  return items
})()

/* ---------------------- Main skyline ----------------------------- */
export const BUILDINGS = [
  { id: 'b1', x: -10, w: 66, h: 92, tone: 'a', roof: 'flat' },
  { id: 'b2', x: 60, w: 56, h: 128, tone: 'b', roof: 'tank' },
  { id: 'b3', x: 122, w: 74, h: 174, tone: 'tower', roof: 'sail' },
  { id: 'b4', x: 204, w: 48, h: 104, tone: 'c', roof: 'flat' },
  { id: 'b5', x: 258, w: 68, h: 146, tone: 'a', roof: 'step' },
  { id: 'b6', x: 334, w: 52, h: 118, tone: 'b', roof: 'tank' },
  { id: 'b7', x: 394, w: 74, h: 188, tone: 'c', roof: 'antenna' },
  { id: 'b8', x: 476, w: 58, h: 130, tone: 'a', roof: 'flat' },
  { id: 'b9', x: 540, w: 56, h: 100, tone: 'b', roof: 'tank' },
  { id: 'b10', x: 934, w: 64, h: 140, tone: 'b', roof: 'step' },
  { id: 'b11', x: 1004, w: 58, h: 186, tone: 'tower', roof: 'antenna' },
  { id: 'b12', x: 1070, w: 82, h: 122, tone: 'a', roof: 'flat' },
  { id: 'b13', x: 1160, w: 64, h: 158, tone: 'c', roof: 'tank' },
  { id: 'b14', x: 1230, w: 74, h: 106, tone: 'b', roof: 'step' },
  { id: 'b15', x: 1312, w: 54, h: 136, tone: 'a', roof: 'flat' },
  { id: 'b16', x: 1374, w: 86, h: 92, tone: 'c', roof: 'tank' },
  { id: 'b17', x: 1468, w: 66, h: 164, tone: 'b', roof: 'antenna' },
  { id: 'b18', x: 1542, w: 78, h: 120, tone: 'a', roof: 'step' },
  { id: 'b19', x: 1628, w: 94, h: 142, tone: 'c', roof: 'flat' },
]

export const BUILDINGS_WITH_WINDOWS = (() => {
  let litCounter = 0
  return BUILDINGS.map((building) => {
    const { x, w, h, id } = building
    const windows = []
    const lit = []
    if (building.tone === 'tower') {
      // glass curtain-wall tower: fine vertical mullions + lit strips
      const cols = Math.max(3, Math.floor((w - 16) / 11))
      const rows = Math.max(4, Math.floor((h - 46) / 13))
      for (let c = 0; c < cols; c += 1) {
        for (let r = 0; r < rows; r += 1) {
          const wx = x + 9 + c * 11
          const wy = HORIZON - h + 42 + r * 13
          windows.push({ id: `${id}-w-${c}-${r}`, x: wx, y: wy, w: 6, h: 7 })
          const seed = hashString(`${id}-${c}-${r}`) % 100
          if (seed < 46) {
            lit.push({
              id: `${id}-l-${c}-${r}`,
              x: wx,
              y: wy,
              w: 6,
              h: 7,
              wd: litCounter % 26,
            })
            litCounter += 1
          }
        }
      }
      return { ...building, windows, lit }
    }

    const padX = 9
    const padTop = 13
    const stepX = 12
    const stepY = 14
    const cols = Math.max(1, Math.floor((w - padX * 2 + 5) / stepX))
    const rows = Math.max(1, Math.floor((h - padTop - 8) / stepY))
    const gridW = cols * stepX - (stepX - 5)
    const startX = x + Math.round((w - gridW) / 2)
    const startY = HORIZON - h + padTop
    for (let c = 0; c < cols; c += 1) {
      for (let r = 0; r < rows; r += 1) {
        const wx = startX + c * stepX
        const wy = startY + r * stepY
        windows.push({ id: `${id}-w-${c}-${r}`, x: wx, y: wy, w: 5, h: 7 })
        const seed = hashString(`${id}-${c}-${r}`) % 100
        if (seed < 54) {
          lit.push({
            id: `${id}-l-${c}-${r}`,
            x: wx,
            y: wy,
            w: 5,
            h: 7,
            wd: litCounter % 26,
          })
          litCounter += 1
        }
      }
    }
    return { ...building, windows, lit }
  })
})()

/* --------------------------- Temple ------------------------------ */
export const TEMPLE = {
  hill: [
    { x: 596, y: 244, w: 350, h: 8 },
    { x: 612, y: 236, w: 318, h: 9 },
    { x: 630, y: 228, w: 282, h: 9 },
    { x: 650, y: 221, w: 242, h: 8 },
  ],
  steps: [
    { x: 678, y: 233, w: 190, h: 7 },
    { x: 690, y: 227, w: 166, h: 6 },
    { x: 700, y: 221, w: 146, h: 6 },
  ],
  base: { x: 700, y: 194, w: 148, h: 28 },
  pillars: [712, 744, 792, 824],
  doors: [
    { x: 752, y: 201, w: 14, h: 21 },
    { x: 780, y: 201, w: 14, h: 21 },
  ],
  roofs: [
    { x: 676, y: 186, w: 196, h: 9, trim: 3 },
    { x: 702, y: 170, w: 144, h: 8, trim: 3 },
    { x: 728, y: 155, w: 92, h: 8, trim: 3 },
    { x: 748, y: 143, w: 52, h: 6, trim: 2 },
    { x: 758, y: 131, w: 32, h: 6, trim: 2 },
    { x: 764, y: 118, w: 20, h: 7, trim: 2 },
    { x: 768, y: 106, w: 12, h: 7, trim: 2 },
    { x: 771, y: 96, w: 6, h: 7, trim: 2 },
  ],
  eaves: [
    { x: 668, y: 181, w: 16, h: 6 },
    { x: 864, y: 181, w: 16, h: 6 },
    { x: 694, y: 165, w: 14, h: 6 },
    { x: 840, y: 165, w: 14, h: 6 },
    { x: 720, y: 150, w: 12, h: 6 },
    { x: 816, y: 150, w: 12, h: 6 },
  ],
  finial: { x: 769, y: 84, w: 10, h: 12 },
}

/* ---------------------------- River ------------------------------ */
export const RIPPLES = (() => {
  const random = mulberry32(4471)
  const ripples = []
  for (let i = 0; i < 40; i += 1) {
    const y = 257 + Math.round(random() * 88)
    const width = Math.round(12 + random() * 52)
    const x = Math.round(random() * (SCENE_W - width))
    ripples.push({
      id: i,
      x,
      y,
      width,
      height: random() > 0.72 ? 2.5 : 1.5,
      duration: +(4.5 + random() * 6).toFixed(2),
      delay: +(-random() * 8).toFixed(2),
      drift: +(random() > 0.5 ? 1 : -1) * Math.round(4 + random() * 10),
    })
  }
  return ripples
})()

const REFLECTION_SOURCES = [
  { x: 84, h: 120, tone: 'warm' },
  { x: 168, h: 150, tone: 'cool' },
  { x: 252, h: 110, tone: 'warm' },
  { x: 330, h: 130, tone: 'amber' },
  { x: 430, h: 160, tone: 'warm' },
  { x: 520, h: 100, tone: 'cool' },
  { x: 610, h: 90, tone: 'amber' },
  { x: 775, h: 150, tone: 'gold' },
  { x: 846, h: 110, tone: 'warm' },
  { x: 962, h: 120, tone: 'cool' },
  { x: 1038, h: 150, tone: 'warm' },
  { x: 1110, h: 110, tone: 'amber' },
  { x: 1196, h: 130, tone: 'warm' },
  { x: 1272, h: 100, tone: 'cool' },
  { x: 1344, h: 110, tone: 'amber' },
  { x: 1408, h: 120, tone: 'gold' },
  { x: 1510, h: 140, tone: 'warm' },
  { x: 1590, h: 100, tone: 'cool' },
  { x: 1680, h: 120, tone: 'warm' },
]

export const REFLECTIONS = (() => {
  const random = mulberry32(8802)
  return REFLECTION_SOURCES.map((source, idx) => {
    const segments = []
    let y = 256
    const segmentCount = Math.round(4 + random() * 3)
    for (let s = 0; s < segmentCount; s += 1) {
      const h = Math.round(4 + random() * 8)
      const w = Math.round(source.h / 16 + random() * 10)
      if (y + h > RIVER_BOTTOM - 4) break
      segments.push({
        id: `${idx}-${s}`,
        y,
        x: source.x - w / 2 + Math.round((random() - 0.5) * 10),
        w,
        h,
      })
      y += h + Math.round(4 + random() * 6)
    }
    return {
      id: idx,
      x: source.x,
      tone: source.tone,
      segments,
      duration: +(3.4 + random() * 3.8).toFixed(2),
      delay: +(-random() * 5).toFixed(2),
    }
  })
})()

/* ---------------------------- Bridge ----------------------------- */
export const BRIDGE = {
  x1: -30,
  x2: 1180,
  deckY: 286,
  deckH: 10,
  railY: 272,
  piers: [40, 210, 380, 550, 720, 890, 1060],
  lamps: [24, 130, 236, 342, 448, 554, 660, 766, 872, 978, 1084, 1160],
}

export const CARS = [
  { id: 'car-1', direction: 1, duration: 26, delay: -3, color: '#ef476f', length: 22, kind: 'car' },
  { id: 'car-2', direction: 1, duration: 34, delay: -19, color: '#f4f1de', length: 18, kind: 'car' },
  { id: 'car-3', direction: -1, duration: 29, delay: -8, color: '#3a86ff', length: 24, kind: 'van' },
  { id: 'car-4', direction: 1, duration: 40, delay: -31, color: '#ffd166', length: 20, kind: 'car' },
  { id: 'car-5', direction: -1, duration: 24, delay: -15, color: '#2ec4b6', length: 18, kind: 'car' },
  { id: 'car-6', direction: -1, duration: 36, delay: -28, color: '#ff8fab', length: 26, kind: 'van' },
  { id: 'car-7', direction: 1, duration: 22, delay: -11, color: '#e9c46a', length: 16, kind: 'car' },
]

/* ---------------------------- Boats ------------------------------ */
export const BOATS = [
  { id: 'boat-1', y: 318, direction: 1, duration: 74, delay: -18, scale: 1, hull: '#c8553d', cabin: '#f2e8cf', light: '#ffd166' },
  { id: 'boat-2', y: 334, direction: -1, duration: 96, delay: -52, scale: 0.86, hull: '#3d6b8c', cabin: '#e9f1f7', light: '#ffb703' },
  { id: 'boat-3', y: 306, direction: 1, duration: 118, delay: -88, scale: 0.7, hull: '#7a5c9e', cabin: '#f5e6ff', light: '#ffe08a' },
  { id: 'boat-4', y: 342, direction: 1, duration: 58, delay: -30, scale: 0.92, hull: '#b5651d', cabin: '#fff3d6', light: '#ffd166' },
]

/* ------------------------- Bank / terrain ------------------------ */
export const BANK_TILES = (() => {
  const random = mulberry32(3319)
  const tiles = []
  let x = -8
  let i = 0
  while (x < SCENE_W + 10) {
    const w = Math.round(26 + random() * 22)
    const h = random() > 0.6 ? 12 : 8
    tiles.push({ id: i, x, w, h, tone: Math.floor(random() * 3) })
    x += w + 2
    i += 1
  }
  return tiles
})()

export const GRASS_TUFTS = (() => {
  const random = mulberry32(7113)
  return Array.from({ length: 46 }, (_, i) => ({
    id: i,
    x: Math.round(random() * SCENE_W),
    y: 363 + Math.round(random() * 28),
    h: 3 + Math.round(random() * 5),
    w: 3 + Math.round(random() * 3),
  }))
})()

/* -------------------------- Fireflies ---------------------------- */
export const FIREFLIES = [
  { id: 1, x: 1000, y: 338, dx: 18, dy: -16, duration: 5.2, delay: 0 },
  { id: 2, x: 1030, y: 312, dx: -14, dy: -22, duration: 6.4, delay: -1.8 },
  { id: 3, x: 1058, y: 344, dx: 22, dy: -18, duration: 4.8, delay: -3.1 },
  { id: 4, x: 1436, y: 326, dx: 16, dy: -20, duration: 6.8, delay: -0.6 },
  { id: 5, x: 1474, y: 340, dx: -20, dy: -14, duration: 5.6, delay: -2.4 },
  { id: 6, x: 1510, y: 318, dx: 12, dy: -18, duration: 7.2, delay: -4.2 },
  { id: 7, x: 964, y: 352, dx: 14, dy: -12, duration: 6.1, delay: -3.5 },
  { id: 8, x: 1548, y: 344, dx: -12, dy: -20, duration: 5.9, delay: -1.2 },
]

/* ----------------------------- Sun ------------------------------- */
export const SUN = { cx: 1404, cy: 148, r: 38, block: 8 }
export const MOON = { cx: 1392, cy: 78, r: 32, block: 7 }

export function pixelDisc(cx, cy, r, block) {
  const cells = []
  const limit = Math.ceil(r / block) + 1
  for (let i = -limit; i <= limit; i += 1) {
    for (let j = -limit; j <= limit; j += 1) {
      const centerX = i * block + block / 2
      const centerY = j * block + block / 2
      if (centerX * centerX + centerY * centerY <= r * r) {
        cells.push({
          x: cx + i * block,
          y: cy + j * block,
          w: block,
          h: block,
        })
      }
    }
  }
  return cells
}

export function pixelCrescent(cx, cy, r, block, offsetX, offsetY, cutR) {
  const cells = []
  const limit = Math.ceil(r / block) + 1
  for (let i = -limit; i <= limit; i += 1) {
    for (let j = -limit; j <= limit; j += 1) {
      const centerX = i * block + block / 2
      const centerY = j * block + block / 2
      const inOuter = centerX * centerX + centerY * centerY <= r * r
      const cutX = centerX - offsetX
      const cutY = centerY - offsetY
      const inCut = cutX * cutX + cutY * cutY <= cutR * cutR
      if (inOuter && !inCut) {
        cells.push({
          x: cx + i * block,
          y: cy + j * block,
          w: block,
          h: block,
        })
      }
    }
  }
  return cells
}
