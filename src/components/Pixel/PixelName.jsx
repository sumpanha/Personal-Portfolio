import { motion, useReducedMotion } from 'framer-motion'

const GLYPHS = {
  S: [
    '.###.',
    '#...#',
    '#....',
    '.###.',
    '....#',
    '#...#',
    '.###.',
  ],
  U: [
    '#...#',
    '#...#',
    '#...#',
    '#...#',
    '#...#',
    '#...#',
    '.###.',
  ],
  M: [
    '#...#',
    '##.##',
    '#.#.#',
    '#.#.#',
    '#...#',
    '#...#',
    '#...#',
  ],
  P: [
    '####.',
    '#...#',
    '#...#',
    '####.',
    '#....',
    '#....',
    '#....',
  ],
  A: [
    '.###.',
    '#...#',
    '#...#',
    '#####',
    '#...#',
    '#...#',
    '#...#',
  ],
  N: [
    '#...#',
    '##..#',
    '#.#.#',
    '#..##',
    '#...#',
    '#...#',
    '#...#',
  ],
  H: [
    '#...#',
    '#...#',
    '#...#',
    '#####',
    '#...#',
    '#...#',
    '#...#',
  ],
  '.': [
    '.....',
    '.....',
    '.....',
    '.....',
    '.....',
    '..##.',
    '..##.',
  ],
}

function hash(value) {
  const x = Math.sin(value * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function blockColor(seed) {
  const roll = hash(seed)
  if (roll > 0.9) return 'var(--hero-block-gold)'
  if (roll > 0.8) return 'var(--hero-block-sky)'
  if (roll > 0.64) return 'var(--hero-block-accent)'
  return 'var(--hero-block)'
}

function countFilledCells(glyph) {
  return glyph.reduce(
    (sum, row) =>
      sum + Array.from(row).filter((cell) => cell === '#').length,
    0,
  )
}

function PixelName({ text = 'Sum Panha' }) {
  const reduced = useReducedMotion()
  const words = text
    .toUpperCase()
    .split(/\s+/)
    .filter(Boolean)

  let globalLetterIndex = 0

  return (
    <span
      className="name-grid"
      style={{ '--block-size': 'clamp(4.5px, 1.6vw, 12px)' }}
    >
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="name-word">
          {Array.from(word).map((char, letterIndex) => {
            const glyph = GLYPHS[char] || GLYPHS['.']
            const letterSeed = wordIndex * 97 + letterIndex * 31
            const currentLetter = globalLetterIndex
            globalLetterIndex += 1
            const totalCells = Math.max(1, countFilledCells(glyph))
            let cellIndex = 0

            return (
              <span
                key={`${char}-${letterIndex}`}
                className="name-letter"
                aria-hidden="true"
              >
                {glyph.flatMap((row, rowIndex) =>
                  Array.from(row).map((cell, colIndex) => {
                    if (cell !== '#') {
                      return (
                        <span
                          key={`${rowIndex}-${colIndex}`}
                          className="name-block"
                          style={{ visibility: 'hidden' }}
                          aria-hidden="true"
                        />
                      )
                    }

                    const currentCell = cellIndex
                    cellIndex += 1
                    const seed = letterSeed + rowIndex * 11 + colIndex * 5
                    const color = blockColor(seed + 13)

                    if (reduced) {
                      return (
                        <span
                          key={`${rowIndex}-${colIndex}`}
                          className="name-block"
                          style={{ backgroundColor: color }}
                        />
                      )
                    }

                    // Steve builds the blocks letter by letter across ~7s,
                    // then the whole name resets and rebuilds on every 7s cycle.
                    const angle = hash(seed + 5) * Math.PI * 2
                    const distance = 86 + hash(seed + 21) * 132
                    const dx = Math.cos(angle) * distance
                    const dy = Math.sin(angle) * distance * 0.72 - 10
                    const rotate = (hash(seed + 7) - 0.5) * 130
                    const delay =
                      0.12 +
                      currentLetter * 0.72 +
                      (currentCell / totalCells) * 0.36

                    return (
                      <motion.span
                        key={`${rowIndex}-${colIndex}`}
                        className="name-block"
                        style={{ backgroundColor: color }}
                        initial={{
                          opacity: 0,
                          scale: 0.15,
                          x: dx,
                          y: dy,
                          rotate,
                        }}
                        animate={{
                          opacity: [0, 1, 1],
                          scale: [0.15, 1.12, 1],
                          x: [dx, 0, 0],
                          y: [dy, 0, 0],
                          rotate: [rotate, 0, 0],
                        }}
                        transition={{
                          duration: 0.52,
                          delay,
                          times: [0, 0.72, 1],
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    )
                  }),
                )}
              </span>
            )
          })}
        </span>
      ))}
    </span>
  )
}

export default PixelName
