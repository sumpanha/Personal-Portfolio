import { memo } from 'react'
import {
  BANK_TILES,
  BOATS,
  BRIDGE,
  BUILDINGS_WITH_WINDOWS,
  CARS,
  CLOUDS,
  FAR_SKYLINE,
  FIREFLIES,
  GRASS_TUFTS,
  HORIZON,
  MOON,
  REFLECTIONS,
  RIPPLES,
  RIVER_BOTTOM,
  SCENE_H,
  SCENE_W,
  STARS,
  SUN,
  TEMPLE,
  pixelCrescent,
  pixelDisc,
} from './coverData'

const SUN_CELLS = pixelDisc(SUN.cx, SUN.cy, SUN.r, SUN.block)
const SUN_CORE_CELLS = pixelDisc(SUN.cx, SUN.cy, 19, SUN.block)
const MOON_CELLS = pixelCrescent(
  MOON.cx - 4,
  MOON.cy,
  MOON.r,
  MOON.block,
  22,
  -9,
  25,
)

const TONE_FILL = {
  a: 'var(--bldg-a)',
  b: 'var(--bldg-b)',
  c: 'var(--bldg-c)',
  tower: 'var(--tower)',
}

function Building({ building }) {
  const { x, w, h, id, tone, roof, windows, lit } = building
  const topY = HORIZON - h
  return (
    <g className="cover-building" data-id={id}>
      <rect
        className="bldg"
        x={x}
        y={topY}
        width={w}
        height={h}
        fill={TONE_FILL[tone] || TONE_FILL.a}
      />
      <rect
        className="bldg-shade"
        x={x + w - 12}
        y={topY}
        width={12}
        height={h}
        fill="var(--bldg-shade)"
        opacity="0.34"
      />
      {tone === 'tower' && (
        <g opacity="0.22">
          {Array.from({ length: Math.floor(h / 22) }, (_, i) => (
            <rect
              key={i}
              x={x}
              y={topY + 26 + i * 22}
              width={w}
              height="2"
              fill="var(--bldg-shade)"
            />
          ))}
        </g>
      )}

      {/* roof cap + rooftop structures */}
      <rect
        className="bldg-top"
        x={x}
        y={topY - 4}
        width={w}
        height="4"
        fill="var(--bldg-top)"
      />
      {roof === 'flat' && (
        <>
          <rect
            className="bldg-top"
            x={x + w * 0.26}
            y={topY - 9}
            width={w * 0.36}
            height="5"
            fill="var(--bldg-top)"
          />
          <rect
            className="bldg"
            x={x + w * 0.66}
            y={topY - 16}
            width="3"
            height="12"
            fill="var(--bldg-shade)"
          />
        </>
      )}
      {roof === 'tank' && (
        <>
          <rect
            className="bldg-top"
            x={x + w * 0.18}
            y={topY - 12}
            width="14"
            height="8"
            fill="var(--bldg-shade)"
          />
          <rect
            x={x + w * 0.18}
            y={topY - 14}
            width="14"
            height="2"
            fill="var(--bldg-top)"
          />
          <rect
            className="bldg-top"
            x={x + w * 0.62}
            y={topY - 8}
            width={w * 0.2}
            height="4"
            fill="var(--bldg-top)"
          />
        </>
      )}
      {roof === 'step' && (
        <>
          <rect
            className="bldg"
            x={x + 10}
            y={topY - 10}
            width={Math.max(0, w - 30)}
            height="6"
            fill={TONE_FILL[tone] || TONE_FILL.a}
          />
          <rect
            className="bldg-top"
            x={x + 22}
            y={topY - 17}
            width={Math.max(0, w - 52)}
            height="7"
            fill="var(--bldg-top)"
          />
        </>
      )}
      {roof === 'antenna' && (
        <>
          <rect
            className="bldg-top"
            x={x + w * 0.2}
            y={topY - 9}
            width={w * 0.34}
            height="5"
            fill="var(--bldg-top)"
          />
          <rect
            x={x + w * 0.62}
            y={topY - 30}
            width="3"
            height="26"
            fill="var(--bldg-shade)"
          />
          <rect
            x={x + w * 0.62 - 4}
            y={topY - 32}
            width="11"
            height="3"
            fill="var(--bldg-shade)"
          />
          <circle
            className="beacon"
            cx={x + w * 0.62 + 1.5}
            cy={topY - 35}
            r="3"
            fill="#ff5d5d"
          />
        </>
      )}
      {roof === 'sail' && (
        <>
          <rect
            className="bldg"
            x={x + w * 0.36}
            y={topY - 12}
            width={w * 0.64}
            height="12"
            fill="var(--tower)"
          />
          <rect
            className="bldg"
            x={x + w * 0.56}
            y={topY - 24}
            width={w * 0.44}
            height="12"
            fill="var(--tower)"
          />
          <rect
            className="bldg-top"
            x={x + w * 0.74}
            y={topY - 34}
            width={w * 0.26}
            height="10"
            fill="var(--tower-light)"
          />
          <rect
            x={x + w * 0.84}
            y={topY - 50}
            width="3"
            height="18"
            fill="var(--bldg-shade)"
          />
          <g opacity="0.32">
            <rect x={x + 10} y={topY + 18} width={w * 0.36} height="3" fill="var(--tower-light)" />
            <rect x={x + 22} y={topY + 46} width={w * 0.5} height="3" fill="var(--tower-light)" />
            <rect x={x + 8} y={topY + 78} width={w * 0.26} height="3" fill="var(--tower-light)" />
            <rect x={x + 30} y={topY + 112} width={w * 0.42} height="3" fill="var(--tower-light)" />
          </g>
        </>
      )}

      {/* base windows (reflective by day, dark glass by night) */}
      <g>
        {windows.map((win) => (
          <rect
            key={win.id}
            className="win"
            x={win.x}
            y={win.y}
            width={win.w}
            height={win.h}
            fill="var(--win-base)"
          />
        ))}
      </g>
      {/* lit windows (turn on at night) */}
      <g>
        {lit.map((win) => (
          <rect
            key={win.id}
            className="win-lit"
            x={win.x}
            y={win.y}
            width={win.w}
            height={win.h}
            fill="var(--win-lit)"
            style={{ '--wd': win.wd }}
          />
        ))}
      </g>
    </g>
  )
}

function Temple() {
  const { hill, steps, base, pillars, doors, roofs, eaves, finial } = TEMPLE
  return (
    <g className="cover-temple">
      {/* hill + foliage blocks */}
      {hill.map((block, i) => (
        <g key={`hill-${i}`}>
          <rect x={block.x} y={block.y} width={block.w} height={block.h} fill="var(--hill)" />
          <rect
            x={block.x}
            y={block.y + block.h - 3}
            width={block.w}
            height="3"
            fill="var(--hill-dark)"
            opacity="0.7"
          />
        </g>
      ))}
      {[
        [612, 230, 14, 8],
        [640, 224, 10, 8],
        [884, 224, 12, 8],
        [912, 230, 14, 8],
        [600, 238, 10, 6],
        [930, 238, 10, 6],
      ].map(([x, y, w, h], i) => (
        <rect key={`bush-${i}`} x={x} y={y} width={w} height={h} fill="var(--hill-light)" opacity="0.8" />
      ))}

      {/* warm floodlight behind the temple at night */}
      <ellipse
        className="temple-glow"
        cx="774"
        cy="222"
        rx="150"
        ry="64"
        fill="url(#templeGlow)"
      />

      {/* steps */}
      {steps.map((step, i) => (
        <g key={`step-${i}`}>
          <rect x={step.x} y={step.y} width={step.w} height={step.h} fill="var(--temple-shade)" />
          <rect x={step.x} y={step.y} width={step.w} height="2" fill="var(--temple-wall)" opacity="0.55" />
        </g>
      ))}

      {/* base hall */}
      <rect x={base.x} y={base.y} width={base.w} height={base.h} fill="var(--temple-wall)" />
      <rect x={base.x} y={base.y} width={base.w} height="4" fill="var(--temple-shade)" opacity="0.7" />
      <rect
        x={base.x}
        y={base.y + base.h - 5}
        width={base.w}
        height="5"
        fill="var(--temple-shade)"
        opacity="0.85"
      />
      {pillars.map((px) => (
        <g key={`pillar-${px}`}>
          <rect x={px} y={base.y + 5} width="5" height={base.h - 10} fill="var(--temple-shade)" />
          <rect x={px - 2} y={base.y + 3} width="9" height="3" fill="var(--temple-gold)" opacity="0.75" />
        </g>
      ))}
      {doors.map((door, i) => (
        <g key={`door-${i}`}>
          <rect
            className="temple-door"
            x={door.x}
            y={door.y}
            width={door.w}
            height={door.h}
            fill="var(--temple-door)"
          />
          <rect
            className="temple-door-glow"
            x={door.x + 2}
            y={door.y + 3}
            width={door.w - 4}
            height={door.h - 3}
            fill="var(--temple-lamp)"
          />
        </g>
      ))}

      {/* tiered Khmer roofs */}
      {roofs.map((roof, i) => (
        <g key={`roof-${i}`}>
          <rect x={roof.x} y={roof.y} width={roof.w} height={roof.h} fill="var(--temple-roof)" />
          <rect x={roof.x} y={roof.y} width={roof.w} height={roof.trim} fill="var(--temple-gold)" />
          {roof.w > 8 && (
            <rect
              x={roof.x + 4}
              y={roof.y + roof.h - 2}
              width={roof.w - 8}
              height="2"
              fill="var(--temple-roof-shade)"
            />
          )}
        </g>
      ))}
      {eaves.map((eave, i) => (
        <rect
          key={`eave-${i}`}
          x={eave.x}
          y={eave.y}
          width={eave.w}
          height={eave.h}
          fill="var(--temple-roof-shade)"
        />
      ))}
      <rect
        x={finial.x}
        y={finial.y}
        width={finial.w}
        height={finial.h}
        fill="var(--temple-gold)"
      />
      <rect x={finial.x + 3} y={finial.y - 5} width="4" height="5" fill="var(--temple-gold)" />
      {/* small golden corner ornaments */}
      {[
        [674, 188, 4, 4],
        [870, 188, 4, 4],
        [700, 172, 4, 4],
        [844, 172, 4, 4],
        [726, 157, 4, 4],
        [818, 157, 4, 4],
      ].map(([x, y, w, h], i) => (
        <rect key={`orn-${i}`} x={x} y={y} width={w} height={h} fill="var(--temple-gold)" />
      ))}
    </g>
  )
}

function Clouds() {
  return (
    <g className="cover-clouds-layer" aria-hidden="true">
      {CLOUDS.map((cloud) => (
        <g
          key={cloud.id}
          className="cover-cloud"
          style={{
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
          }}
        >
          {[0, -SCENE_W].map((offset, copy) => (
            <g
              key={copy}
              transform={`translate(${cloud.x + offset} ${cloud.y}) scale(${cloud.scale})`}
            >
              {cloud.blocks.map(([x, y, w, h], i) => (
                <rect
                  key={i}
                  className="cloud-block"
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill="var(--cloud)"
                />
              ))}
            </g>
          ))}
        </g>
      ))}
    </g>
  )
}

function River() {
  return (
    <g className="cover-river" aria-hidden="true">
      <rect x="0" y={HORIZON} width={SCENE_W} height={RIVER_BOTTOM - HORIZON} fill="url(#waterDay)" />
      <rect
        className="water-night"
        x="0"
        y={HORIZON}
        width={SCENE_W}
        height={RIVER_BOTTOM - HORIZON}
        fill="url(#waterNight)"
      />
      <rect x="0" y={HORIZON} width={SCENE_W} height="2" fill="var(--horizon-line)" opacity="0.55" />

      {/* daytime sun path on water */}
      <g className="sun-path">
        {[
          [1382, 254, 46, 3],
          [1374, 262, 62, 4],
          [1364, 272, 82, 4],
          [1372, 284, 66, 5],
          [1360, 298, 92, 5],
          [1374, 314, 64, 6],
          [1384, 332, 44, 5],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill="var(--sun-path)" />
        ))}
      </g>

      {/* river ripples */}
      <g>
        {RIPPLES.map((ripple) => (
          <rect
            key={ripple.id}
            className="ripple"
            x={ripple.x}
            y={ripple.y}
            width={ripple.width}
            height={ripple.height}
            fill="var(--ripple)"
            style={{
              '--rdur': `${ripple.duration}s`,
              '--rdel': `${ripple.delay}s`,
              '--rdrift': `${ripple.drift}px`,
            }}
          />
        ))}
      </g>

      {/* night reflections */}
      <g className="reflections">
        {REFLECTIONS.map((reflection) => (
          <g
            key={reflection.id}
            className="reflection"
            style={{
              animationDuration: `${reflection.duration}s`,
              animationDelay: `${reflection.delay}s`,
            }}
          >
            {reflection.segments.map((seg) => (
              <rect
                key={seg.id}
                x={seg.x}
                y={seg.y}
                width={seg.w}
                height={seg.h}
                fill={`var(--refl-${reflection.tone})`}
              />
            ))}
          </g>
        ))}
      </g>

      {/* boats drift behind the bridge */}
      <g clipPath="url(#riverClip)">
        {BOATS.map((boat) => (
          <g
            key={boat.id}
            className={`boat ${boat.direction === -1 ? 'boat-left' : 'boat-right'}`}
            style={{
              animationDuration: `${boat.duration}s`,
              animationDelay: `${boat.delay}s`,
            }}
          >
            <g transform={`translate(0 ${boat.y}) scale(${boat.scale * (boat.direction === -1 ? -1 : 1)} 1)`}>
              <g className="boat-bob" style={{ animationDelay: `${boat.delay * 0.4}s` }}>
                <rect className="boat-wake" x="-26" y="6" width="28" height="2" fill="var(--ripple)" />
                <rect x="-4" y="2" width="6" height="5" fill={boat.hull} />
                <rect x="0" y="0" width="40" height="8" fill={boat.hull} />
                <rect x="40" y="2" width="6" height="4" fill={boat.hull} />
                <rect x="0" y="0" width="40" height="2" fill="#ffffff" opacity="0.22" />
                <rect x="12" y="-9" width="16" height="9" fill={boat.cabin} />
                <rect x="10" y="-12" width="20" height="3" fill={boat.cabin} />
                <rect x="16" y="-6" width="5" height="4" fill="#0f2147" opacity="0.8" />
                <rect x="24" y="-6" width="3" height="4" fill="#0f2147" opacity="0.8" />
                <rect x="32" y="-13" width="2" height="15" fill="#3a2a1f" />
                <rect className="boat-light" x="28" y="-19" width="8" height="8" fill={boat.light} />
                <circle
                  className="boat-halo"
                  cx="32"
                  cy="-15"
                  r="15"
                  fill="url(#lampGlow)"
                />
              </g>
            </g>
          </g>
        ))}
      </g>
    </g>
  )
}

function Bridge() {
  const { x1, x2, deckY, deckH, railY, piers, lamps } = BRIDGE
  return (
    <g className="cover-bridge" aria-hidden="true">
      {/* piers + stepped arches */}
      {piers.map((px) => (
        <g key={`pier-${px}`}>
          <rect x={px - 7} y={deckY + deckH} width="14" height={RIVER_BOTTOM - deckY - deckH - 2} fill="var(--bridge-pier)" />
          <rect x={px - 11} y={RIVER_BOTTOM - 12} width="22" height="10" fill="var(--bridge-pier)" />
          <rect x={px - 11} y={deckY + deckH} width="22" height="4" fill="var(--bridge-dark)" />
          <rect className="pier-reflect" x={px - 8} y={RIVER_BOTTOM} width="16" height="18" fill="var(--bridge-pier)" opacity="0.3" />
        </g>
      ))}
      {piers.slice(0, -1).map((px, i) => {
        const next = piers[i + 1]
        const start = px + 11
        const span = next - px - 22
        return (
          <g key={`arch-${px}`}>
            <rect x={start} y={deckY + deckH} width={span} height="3" fill="var(--bridge)" />
            <rect x={start + 12} y={deckY + deckH + 3} width={span - 24} height="3" fill="var(--bridge)" />
            <rect x={start + 28} y={deckY + deckH + 6} width={span - 56} height="3" fill="var(--bridge-dark)" />
          </g>
        )
      })}

      {/* deck */}
      <rect x={x1} y={deckY} width={x2 - x1} height={deckH} fill="var(--bridge)" />
      <rect x={x1} y={deckY} width={x2 - x1} height="2" fill="var(--bridge-rail)" opacity="0.8" />
      <rect x={x1} y={deckY + deckH - 3} width={x2 - x1} height="3" fill="var(--bridge-dark)" />
      <rect x={x1} y={railY} width={x2 - x1} height="3" fill="var(--bridge-rail)" />
      {Array.from({ length: 47 }, (_, i) => (
        <rect
          key={`rail-post-${i}`}
          x={x1 + i * 26}
          y={railY}
          width="2"
          height={deckY - railY}
          fill="var(--bridge-pier)"
          opacity="0.75"
        />
      ))}

      {/* lamps */}
      {lamps.map((lx) => (
        <g key={`lamp-${lx}`}>
          <circle className="lamp-glow" cx={lx} cy="252" r="22" fill="url(#lampGlow)" />
          <rect x={lx - 1.5} y="254" width="3" height="19" fill="var(--bridge-pier)" />
          <rect className="lamp-head" x={lx - 4} y="249" width="8" height="7" fill="var(--lamp)" />
        </g>
      ))}
      <rect className="bridge-lamp-strip" x={x1} y={railY - 1} width={x2 - x1} height="1" fill="var(--lamp)" />

      {/* vehicles */}
      <g clipPath="url(#bridgeClip)">
        {CARS.map((car) => (
          <g
            key={car.id}
            className={`car ${car.direction === -1 ? 'car-left' : 'car-right'}`}
            style={{
              animationDuration: `${car.duration}s`,
              animationDelay: `${car.delay}s`,
            }}
          >
            <g transform={`translate(0 ${deckY}) scale(${car.direction === -1 ? -1 : 1} 1)`}>
              <rect x="3" y="-9" width={car.length - 6} height="5" fill={car.color} />
              <rect
                x={car.length * 0.24}
                y={car.kind === 'van' ? -14 : -13}
                width={car.length * (car.kind === 'van' ? 0.6 : 0.5)}
                height={car.kind === 'van' ? 5 : 4}
                fill={car.color}
              />
              <rect
                x={car.length * 0.28}
                y={car.kind === 'van' ? -13 : -12}
                width={car.length * 0.2}
                height="3"
                fill="#dbeafe"
                opacity="0.75"
              />
              <rect x="4" y="-4" width="4" height="3" fill="#1f2937" />
              <rect x={car.length - 9} y="-4" width="4" height="3" fill="#1f2937" />
              <rect className="car-headlight" x={car.length - 2} y="-7" width="3" height="2" fill="#fff0b3" />
              <rect className="car-taillight" x="-1" y="-7" width="2" height="2" fill="#ff6b6b" />
            </g>
          </g>
        ))}
      </g>

      {/* bridge gate towers (cars vanish behind the right pylon) */}
      <rect x="1146" y="238" width="14" height="78" fill="var(--bridge-pier)" />
      <rect x="1142" y="232" width="22" height="8" fill="var(--bridge)" />
      <rect x="1178" y="238" width="18" height="78" fill="var(--bridge-pier)" />
      <rect x="1174" y="232" width="26" height="8" fill="var(--bridge)" />
      <rect x="1146" y="226" width="50" height="8" fill="var(--bridge)" />
      <rect className="lamp-head" x="1168" y="243" width="6" height="6" fill="var(--lamp)" />
      <circle className="lamp-glow" cx="1171" cy="246" r="16" fill="url(#lampGlow)" />
    </g>
  )
}

function Bank() {
  const rows = [
    { y: 360, h: 11, offset: 0 },
    { y: 371, h: 11, offset: 16 },
    { y: 382, h: 11, offset: 4 },
    { y: 393, h: 9, offset: 20 },
  ]
  return (
    <g className="cover-bank" aria-hidden="true">
      <rect x="0" y={RIVER_BOTTOM} width={SCENE_W} height={SCENE_H - RIVER_BOTTOM} fill="var(--bank)" />
      <rect x="0" y={RIVER_BOTTOM} width={SCENE_W} height="5" fill="var(--grass)" />
      <rect x="0" y={RIVER_BOTTOM} width={SCENE_W} height="2" fill="var(--grass-light)" />
      {[40, 96, 170, 238, 305, 452, 520, 628, 704, 760, 862, 930, 978, 1460, 1502, 1560, 1622, 1690].map(
        (x, i) => (
          <rect
            key={`grass-${i}`}
            x={x}
            y={RIVER_BOTTOM - 3}
            width={i % 3 === 0 ? 6 : 4}
            height="3"
            fill="var(--grass-light)"
          />
        ),
      )}
      {rows.map((row, rowIndex) => (
        <g key={`row-${rowIndex}`}>
          {BANK_TILES.map((tile, i) => {
            const w = tile.w + (rowIndex % 2 === 0 ? 0 : 6)
            const x = tile.x + row.offset - (i % 2 === 0 ? 0 : 18)
            if (x > SCENE_W + 20 || x + w < -20) return null
            return (
              <g key={`${rowIndex}-${tile.id}`}>
                <rect
                  x={x}
                  y={row.y}
                  width={w}
                  height={row.h}
                  fill={`var(--stone-${tile.tone})`}
                />
                <rect x={x} y={row.y} width={w} height="1.5" fill="var(--stone-line)" opacity="0.4" />
                <rect x={x + w - 2} y={row.y} width="2" height={row.h} fill="var(--stone-line)" opacity="0.28" />
              </g>
            )
          })}
        </g>
      ))}
      {GRASS_TUFTS.map((tuft) => (
        <rect
          key={`moss-${tuft.id}`}
          x={tuft.x}
          y={366 + (tuft.id % 5) * 6}
          width={tuft.w + 2}
          height="2"
          fill="var(--grass)"
          opacity="0.5"
        />
      ))}
      {/* low bushes at the edges */}
      {[
        [884, 344, 16, 8],
        [898, 338, 14, 12],
        [912, 332, 16, 18],
        [926, 340, 14, 12],
        [940, 346, 12, 8],
        [1488, 342, 18, 10],
        [1504, 334, 16, 14],
        [1520, 328, 18, 20],
        [1538, 334, 14, 14],
        [1552, 342, 18, 10],
        [1570, 348, 14, 6],
      ].map(([x, y, w, h], i) => (
        <g key={`bush-${i}`}>
          <rect x={x} y={y} width={w} height={h} fill="var(--bush)" />
          <rect x={x} y={y} width={w} height="3" fill="var(--bush-light)" opacity="0.55" />
        </g>
      ))}
    </g>
  )
}

function CoverScene() {
  return (
    <svg
      className="cover-scene"
      viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5378c4" />
          <stop offset="34%" stopColor="#8f86c8" />
          <stop offset="58%" stopColor="#ef9a98" />
          <stop offset="80%" stopColor="#ffb279" />
          <stop offset="100%" stopColor="#ffd69a" />
        </linearGradient>
        <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#04081a" />
          <stop offset="36%" stopColor="#0a1436" />
          <stop offset="70%" stopColor="#142457" />
          <stop offset="100%" stopColor="#24386e" />
        </linearGradient>
        <linearGradient id="waterDay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc796" />
          <stop offset="32%" stopColor="#d5a0aa" />
          <stop offset="66%" stopColor="#9890c0" />
          <stop offset="100%" stopColor="#6b8fc6" />
        </linearGradient>
        <linearGradient id="waterNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#182b5e" />
          <stop offset="36%" stopColor="#101f49" />
          <stop offset="100%" stopColor="#060f29" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe7a8" stopOpacity="0.95" />
          <stop offset="42%" stopColor="#ffb37a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ff9a7a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#dfe9ff" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#9fb8ff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#9fb8ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffdf9e" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffbf5e" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffaf4d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="templeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffc46e" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#ff9f4d" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ff9f4d" stopOpacity="0" />
        </radialGradient>
        <clipPath id="riverClip">
          <rect x="0" y={HORIZON + 2} width={SCENE_W} height={RIVER_BOTTOM - HORIZON - 2} />
        </clipPath>
        <clipPath id="bridgeClip">
          <rect x={BRIDGE.x1} y="262" width={BRIDGE.x2 - BRIDGE.x1} height="30" />
        </clipPath>
      </defs>

      {/* sky */}
      <rect x="0" y="0" width={SCENE_W} height={HORIZON + 4} fill="url(#skyDay)" />
      <rect
        className="sky-night"
        x="0"
        y="0"
        width={SCENE_W}
        height={HORIZON + 4}
        fill="url(#skyNight)"
      />

      {/* stars */}
      <g className="stars">
        {STARS.map((star) => (
          <rect
            key={star.id}
            className="star"
            x={star.x}
            y={star.y}
            width={star.size}
            height={star.size}
            fill="#f4f7ff"
            style={{
              '--tw-dur': `${star.duration}s`,
              '--tw-del': `${star.delay}s`,
              '--tw-op': star.opacity,
            }}
          />
        ))}
      </g>

      {/* sun */}
      <g className="sun">
        <circle cx={SUN.cx} cy={SUN.cy} r="155" fill="url(#sunGlow)" className="sun-glow" />
        {SUN_CELLS.map((cell, i) => (
          <rect key={`sun-${i}`} x={cell.x} y={cell.y} width={cell.w} height={cell.h} fill="#ffcf76" />
        ))}
        {SUN_CORE_CELLS.map((cell, i) => (
          <rect key={`sun-core-${i}`} x={cell.x} y={cell.y} width={cell.w} height={cell.h} fill="#fff0b8" />
        ))}
      </g>

      {/* moon */}
      <g className="moon">
        <circle cx={MOON.cx} cy={MOON.cy} r="92" fill="url(#moonGlow)" />
        {MOON_CELLS.map((cell, i) => (
          <rect key={`moon-${i}`} x={cell.x} y={cell.y} width={cell.w} height={cell.h} fill="#f5e9c0" />
        ))}
        <rect x={MOON.cx - 20} y={MOON.cy + 12} width="7" height="7" fill="#e4d5a6" />
        <rect x={MOON.cx - 8} y={MOON.cy - 18} width="7" height="7" fill="#e9dbb0" />
      </g>

      <Clouds />

      {/* distant skyline */}
      <g className="far-skyline">
        {FAR_SKYLINE.map((item) => (
          <rect
            key={item.id}
            x={item.x}
            y={HORIZON - item.h}
            width={item.w}
            height={item.h}
            fill="var(--skyline-far)"
          />
        ))}
      </g>

      {/* city skyline */}
      <g className="skyline">
        {BUILDINGS_WITH_WINDOWS.map((building) => (
          <Building key={building.id} building={building} />
        ))}
      </g>

      <Temple />

      <River />
      <Bridge />
      <Bank />

      {/* fireflies (drawn above bank, below DOM props) */}
      <g className="fireflies" aria-hidden="true">
        {FIREFLIES.map((fly) => (
          <g
            key={fly.id}
            className="firefly"
            style={{
              '--fx': `${fly.dx}px`,
              '--fy': `${fly.dy}px`,
              '--fdur': `${fly.duration}s`,
              '--fdel': `${fly.delay}s`,
            }}
          >
            <circle cx={fly.x} cy={fly.y} r="6" fill="url(#lampGlow)" opacity="0.5" />
            <rect x={fly.x - 1.5} y={fly.y - 1.5} width="3" height="3" fill="#f7f0a0" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export default memo(CoverScene)
