import { memo } from 'react'
import { MOON } from './coverData'

const STAGE_W = 1720
const STAGE_H = 400

function stageBox(x, y, w, h) {
  return {
    left: `${(x / STAGE_W) * 100}%`,
    top: `${(y / STAGE_H) * 100}%`,
    width: `${(w / STAGE_W) * 100}%`,
    height: `${(h / STAGE_H) * 100}%`,
  }
}

/* ------------------------------------------------------------------ */
/* Static desk props (table, plant, coffee + steam, books)             */
/* ------------------------------------------------------------------ */
export const CoverPropsLayer = memo(function CoverPropsLayer() {
  return (
    <svg
      className="cover-props"
      viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* soft shadow under the desk */}
      <rect x="1036" y="383" width="382" height="10" fill="#000" opacity="0.2" />

      {/* desk */}
      <rect x="1048" y="332" width="356" height="11" fill="var(--desk-top)" />
      <rect x="1048" y="332" width="356" height="3" fill="var(--desk-top-light)" />
      <rect x="1048" y="343" width="356" height="5" fill="var(--desk-side)" />
      {Array.from({ length: 15 }, (_, i) => (
        <rect
          key={`grain-${i}`}
          x={1058 + i * 24}
          y={337 + (i % 2) * 2}
          width="12"
          height="1.6"
          fill="var(--desk-side)"
          opacity="0.55"
        />
      ))}
      <rect x="1062" y="348" width="14" height="42" fill="var(--desk-leg)" />
      <rect x="1062" y="348" width="4" height="42" fill="var(--desk-side)" />
      <rect x="1378" y="348" width="14" height="42" fill="var(--desk-leg)" />
      <rect x="1378" y="348" width="4" height="42" fill="var(--desk-side)" />
      <rect x="1076" y="372" width="302" height="6" fill="var(--desk-leg)" />
      <rect x="1076" y="372" width="302" height="2" fill="var(--desk-side)" opacity="0.7" />

      {/* plant */}
      <g className="cover-plant">
        <rect x="1066" y="294" width="4" height="24" fill="#2c6a47" />
        <rect x="1056" y="278" width="8" height="8" fill="#3f8f5a" />
        <rect x="1062" y="282" width="10" height="8" fill="#2f7a4c" />
        <rect x="1068" y="270" width="12" height="10" fill="#4fa267" />
        <rect x="1076" y="280" width="10" height="9" fill="#3f8f5a" />
        <rect x="1048" y="286" width="12" height="8" fill="#2f7a4c" />
        <rect x="1050" y="288" width="6" height="3" fill="#56a86a" opacity="0.7" />
        <rect x="1080" y="276" width="6" height="5" fill="#6fbf82" opacity="0.7" />
        <rect x="1052" y="314" width="34" height="6" fill="#d17a52" />
        <rect x="1056" y="320" width="26" height="12" fill="#b5603f" />
        <rect x="1056" y="320" width="8" height="12" fill="#9c4c30" />
        <rect x="1074" y="320" width="8" height="12" fill="#c96e49" />
      </g>

      {/* coffee cup + rising steam */}
      <g className="cover-coffee">
        <rect x="1086" y="329" width="30" height="3" fill="#e8dfcf" />
        <rect x="1090" y="315" width="22" height="14" fill="#f5f0e6" />
        <rect x="1090" y="315" width="22" height="3" fill="#fffaf0" />
        <rect x="1092" y="323" width="18" height="4" fill="#d9cdb8" />
        <rect x="1112" y="318" width="4" height="8" fill="#f5f0e6" />
        <rect x="1116" y="320" width="3" height="4" fill="#f5f0e6" />
        <rect x="1092" y="315" width="18" height="2" fill="#6f4e37" />
        <g className="steam steam-1">
          <rect x="1097" y="304" width="4" height="4" fill="var(--steam)" />
          <rect x="1095" y="298" width="4" height="4" fill="var(--steam)" />
          <rect x="1098" y="292" width="3" height="3" fill="var(--steam)" />
        </g>
        <g className="steam steam-2">
          <rect x="1103" y="307" width="3" height="3" fill="var(--steam)" />
          <rect x="1104" y="301" width="4" height="4" fill="var(--steam)" />
          <rect x="1102" y="295" width="3" height="3" fill="var(--steam)" />
        </g>
        <g className="steam steam-3">
          <rect x="1099" y="301" width="3" height="3" fill="var(--steam)" />
          <rect x="1100" y="294" width="3" height="3" fill="var(--steam)" />
          <rect x="1098" y="288" width="2.5" height="2.5" fill="var(--steam)" />
        </g>
      </g>

      {/* stack of books */}
      <g className="cover-books">
        <rect x="1356" y="324" width="44" height="8" fill="#c94f4f" />
        <rect x="1360" y="326" width="36" height="3" fill="#f6e7d8" />
        <rect x="1362" y="317" width="38" height="7" fill="#4f6fd9" />
        <rect x="1366" y="319" width="30" height="2.5" fill="#e7edff" />
        <rect x="1352" y="310" width="40" height="7" fill="#e0a94f" />
        <rect x="1356" y="312" width="32" height="2.5" fill="#fff3d6" />
      </g>

      {/* laptop glow on the desk */}
      <rect className="laptop-desk-glow" x="1118" y="322" width="148" height="12" fill="#8fd0ff" opacity="0.18" />
    </svg>
  )
})

/* ------------------------------------------------------------------ */
/* Moon hit area                                                       */
/* ------------------------------------------------------------------ */
export function MoonHit({ onClick }) {
  return (
    <button
      type="button"
      className="cover-hit cover-moon-hit tip"
      data-tip="Click the moon for a shooting star"
      style={stageBox(MOON.cx - 46, MOON.cy - 46, 92, 92)}
      onClick={onClick}
      aria-label="Make a wish — generate a shooting star"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Lanterns                                                            */
/* ------------------------------------------------------------------ */
function LanternGraphic({ id }) {
  return (
    <>
      <defs>
        <radialGradient id={`lanternHalo-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe6a8" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffbf5e" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffaf4d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle
        className="lantern-halo"
        cx="40"
        cy="38"
        r="34"
        fill={`url(#lanternHalo-${id})`}
      />
      {/* post + arm */}
      <rect x="8" y="22" width="8" height="64" fill="var(--lantern-post)" />
      <rect x="8" y="22" width="3" height="64" fill="var(--lantern-post-light)" />
      <rect x="8" y="22" width="38" height="6" fill="var(--lantern-post)" />
      <rect x="8" y="22" width="38" height="2" fill="var(--lantern-post-light)" />
      <rect x="8" y="82" width="16" height="5" fill="var(--lantern-post)" />
      {/* hanging chain */}
      <rect x="38" y="28" width="4" height="6" fill="#3b2b24" />
      {/* lantern */}
      <g className="lantern-body">
        <rect x="30" y="34" width="20" height="4" fill="#3b2b24" />
        <rect x="28" y="38" width="24" height="22" fill="var(--lantern-body)" />
        <rect x="32" y="40" width="16" height="18" fill="var(--lantern-core)" />
        <rect x="28" y="44" width="24" height="1.6" fill="#a55a2a" opacity="0.65" />
        <rect x="28" y="52" width="24" height="1.6" fill="#a55a2a" opacity="0.65" />
        <rect x="36" y="38" width="2" height="22" fill="#3b2b24" opacity="0.55" />
        <rect x="42" y="38" width="2" height="22" fill="#3b2b24" opacity="0.55" />
        <rect x="30" y="60" width="20" height="4" fill="#3b2b24" />
        <rect x="36" y="64" width="8" height="4" fill="#c94f4f" />
        <rect x="38" y="68" width="4" height="6" fill="#c94f4f" />
        <rect x="40" y="74" width="2" height="3" fill="#e0a94f" />
      </g>
    </>
  )
}

export function LanternButton({ id, x, y, w = 76, h = 88, level, onCycle, mirrored = false, tip }) {
  return (
    <button
      type="button"
      className={`cover-hit cover-lantern lantern glow-${level} tip ${mirrored ? 'tip-left cover-lantern-right' : ''}`}
      style={stageBox(x, y, w, h)}
      onClick={onCycle}
      aria-label={`${tip}. Current glow level ${level + 1} of 3`}
      data-tip={tip}
    >
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <g transform={mirrored ? `translate(${w} 0) scale(-1 1)` : undefined}>
          <LanternGraphic id={id} />
        </g>
      </svg>
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* Laptop                                                              */
/* ------------------------------------------------------------------ */
export const LaptopButton = memo(function LaptopButton({ onClick, active }) {
  return (
    <button
      type="button"
      className={`cover-hit cover-laptop tip ${active ? 'is-active' : ''}`}
      style={stageBox(1108, 266, 152, 80)}
      onClick={onClick}
      aria-label="Open the hidden developer terminal"
      data-tip="Click the laptop to open the developer terminal"
    >
      <svg viewBox="0 0 152 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="laptopHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93d5ff" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#5aa7ff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#5aa7ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse className="laptop-halo" cx="76" cy="40" rx="92" ry="52" fill="url(#laptopHalo)" />
        {/* lid */}
        <rect x="16" y="10" width="120" height="52" fill="#222c40" />
        <rect x="16" y="10" width="120" height="3" fill="#3b4a66" />
        <rect x="20" y="14" width="112" height="44" fill="#0a1430" />
        <rect x="20" y="14" width="112" height="44" fill="none" stroke="#1e3a8a" strokeWidth="1.5" />
        {/* code on screen */}
        <text
          x="25"
          y="22.5"
          fill="#7dd3fc"
          fontSize="4.6"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          ~/edunity — zsh
        </text>
        <rect x="24" y="24.5" width="104" height="0.6" fill="#1e3a8a" />
        <g className="code-group" style={{ '--ci': 0 }}>
          <rect x="25" y="28" width="20" height="2.6" fill="#f472b6" />
          <rect x="47" y="28" width="24" height="2.6" fill="#fde68a" />
          <rect x="73" y="28" width="12" height="2.6" fill="#93c5fd" />
        </g>
        <g className="code-group" style={{ '--ci': 1 }}>
          <rect x="29" y="33" width="30" height="2.6" fill="#34d399" />
          <rect x="61" y="33" width="18" height="2.6" fill="#fbbf24" />
        </g>
        <g className="code-group" style={{ '--ci': 2 }}>
          <rect x="29" y="38" width="22" height="2.6" fill="#93c5fd" />
          <rect x="53" y="38" width="36" height="2.6" fill="#c4b5fd" />
        </g>
        <g className="code-group" style={{ '--ci': 3 }}>
          <rect x="33" y="43" width="34" height="2.6" fill="#f87171" />
          <rect x="69" y="43" width="14" height="2.6" fill="#94a3b8" />
        </g>
        <g className="code-group" style={{ '--ci': 4 }}>
          <rect x="29" y="48" width="16" height="2.6" fill="#5eead4" />
          <rect x="47" y="48" width="26" height="2.6" fill="#60a5fa" />
        </g>
        <rect className="code-caret" x="76" y="48" width="3" height="2.6" fill="#f8fafc" />
        <rect x="25" y="53" width="8" height="2" fill="#22c55e" opacity="0.8" />
        {/* hinge + base */}
        <rect x="68" y="62" width="16" height="2" fill="#111827" />
        <rect x="8" y="64" width="136" height="9" fill="#334155" />
        <rect x="8" y="64" width="136" height="2" fill="#64748b" />
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={16 + i * 8} y={67.5} width="5.5" height="2.2" fill="#1f2937" />
        ))}
        <rect x="66" y="67.5" width="22" height="3.4" fill="#475569" />
        <rect x="8" y="71" width="136" height="2" fill="#1e293b" />
      </svg>
    </button>
  )
})

/* ------------------------------------------------------------------ */
/* Cat                                                                 */
/* ------------------------------------------------------------------ */
export const CatButton = memo(function CatButton({ onClick, happy, isNight }) {
  return (
    <button
      type="button"
      className={`cover-hit cover-cat tip ${happy ? 'cat-happy' : ''}`}
      style={stageBox(1236, 268, 132, 70)}
      onClick={onClick}
      aria-label="Pet the orange voxel cat"
      data-tip="Click to pet the cat"
    >
      <svg viewBox="0 0 132 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {/* ---------- Day: sitting, awake ---------- */}
        <g className="cat-day">
          <g className="cat-hop">
            <g className="cat-tail">
              <rect x="100" y="50" width="10" height="7" fill="#e07a26" />
              <rect x="108" y="42" width="8" height="12" fill="#e07a26" />
              <rect x="104" y="35" width="9" height="8" fill="#ee8f38" />
              <rect x="103" y="34" width="5" height="4" fill="#fde8cc" />
            </g>
            {/* body */}
            <rect x="66" y="38" width="34" height="24" fill="#ee8f38" />
            <rect x="92" y="42" width="10" height="20" fill="#d9772a" />
            <rect x="58" y="40" width="12" height="22" fill="#f8a957" />
            <rect x="60" y="36" width="12" height="10" fill="#fde8cc" />
            <rect x="62" y="34" width="6" height="24" fill="#ee8f38" />
            <rect x="62" y="34" width="3" height="24" fill="#d9772a" opacity="0.6" />
            <rect x="74" y="34" width="6" height="24" fill="#ee8f38" />
            <rect x="74" y="34" width="3" height="24" fill="#d9772a" opacity="0.6" />
            {/* paws */}
            <rect x="60" y="58" width="11" height="5" fill="#fde8cc" />
            <rect x="72" y="58" width="11" height="5" fill="#fde8cc" />
            <rect x="86" y="58" width="10" height="5" fill="#f3d7b0" />
            {/* head */}
            <rect x="44" y="14" width="48" height="28" fill="#f39a45" />
            <rect x="48" y="30" width="40" height="12" fill="#f8ab5e" />
            <rect x="44" y="14" width="48" height="4" fill="#d9772a" />
            {/* ears */}
            <rect x="44" y="6" width="8" height="10" fill="#f39a45" />
            <rect x="46" y="1" width="8" height="8" fill="#f39a45" />
            <rect x="47" y="8" width="4" height="6" fill="#f7b7a3" />
            <rect x="84" y="6" width="8" height="10" fill="#f39a45" />
            <rect x="82" y="1" width="8" height="8" fill="#f39a45" />
            <rect x="85" y="8" width="4" height="6" fill="#f7b7a3" />
            {/* forehead stripes */}
            <rect x="59" y="14" width="4" height="7" fill="#c9651f" />
            <rect x="67" y="14" width="4" height="7" fill="#c9651f" />
            <rect x="75" y="14" width="4" height="7" fill="#c9651f" />
            <rect x="44" y="21" width="4" height="6" fill="#d9772a" />
            <rect x="88" y="21" width="4" height="6" fill="#d9772a" />
            {/* eyes */}
            <g className="cat-eyes">
              <rect x="53" y="25" width="8" height="8" fill="#a3e635" />
              <rect x="56" y="26" width="3" height="6" fill="#1f2a12" />
              <rect x="57" y="26" width="1.5" height="2" fill="#ffffff" />
              <rect x="73" y="25" width="8" height="8" fill="#a3e635" />
              <rect x="76" y="26" width="3" height="6" fill="#1f2a12" />
              <rect x="77" y="26" width="1.5" height="2" fill="#ffffff" />
            </g>
            {/* nose + mouth */}
            <rect x="64" y="34" width="6" height="4" fill="#e8667a" />
            <rect x="61" y="37" width="4" height="2" fill="#8a4a2a" />
            <rect x="69" y="37" width="4" height="2" fill="#8a4a2a" />
            {/* whiskers */}
            <rect x="28" y="31" width="14" height="1.4" fill="#fff4e0" opacity="0.8" />
            <rect x="26" y="36" width="16" height="1.4" fill="#fff4e0" opacity="0.8" />
            <rect x="94" y="31" width="14" height="1.4" fill="#fff4e0" opacity="0.8" />
            <rect x="94" y="36" width="16" height="1.4" fill="#fff4e0" opacity="0.8" />
          </g>
        </g>

        {/* ---------- Night: curled up asleep ---------- */}
        <g className="cat-night">
          <g className="cat-sleep">
            <g className="cat-body">
              <rect x="48" y="40" width="52" height="22" fill="#ee8f38" />
              <rect x="42" y="46" width="10" height="16" fill="#f39a45" />
              <rect x="96" y="46" width="8" height="14" fill="#e07a26" />
              <rect x="54" y="38" width="34" height="5" fill="#f8ab5e" />
              <rect x="60" y="40" width="4" height="9" fill="#c9651f" />
              <rect x="70" y="40" width="4" height="9" fill="#c9651f" />
              <rect x="80" y="40" width="4" height="9" fill="#c9651f" />
              {/* head resting */}
              <rect x="34" y="42" width="24" height="18" fill="#f39a45" />
              <rect x="34" y="36" width="7" height="10" fill="#f39a45" />
              <rect x="36" y="38" width="3" height="6" fill="#f7b7a3" />
              <rect x="50" y="36" width="7" height="10" fill="#f39a45" />
              <rect x="52" y="38" width="3" height="6" fill="#f7b7a3" />
              <rect x="40" y="44" width="4" height="4" fill="#d9772a" />
              <rect x="36" y="51" width="8" height="2" fill="#4a2a18" />
              <rect x="47" y="51" width="7" height="2" fill="#4a2a18" />
              <rect x="43" y="54" width="5" height="3" fill="#e8667a" />
              {/* wrapped tail */}
              <rect x="78" y="52" width="18" height="7" fill="#e07a26" />
              <rect x="92" y="47" width="8" height="10" fill="#ee8f38" />
              <rect x="94" y="46" width="6" height="5" fill="#fde8cc" />
              <rect x="48" y="62" width="52" height="2" fill="#7a4a22" opacity="0.35" />
            </g>
            <g className="cat-zzz">
              <text x="92" y="30" fontSize="9" fontWeight="700" fill="var(--zzz-color, #cbd5ff)" fontFamily="JetBrains Mono, monospace">
                z
              </text>
              <text x="100" y="21" fontSize="7" fontWeight="700" fill="var(--zzz-color, #cbd5ff)" fontFamily="JetBrains Mono, monospace">
                z
              </text>
              <text x="106" y="13" fontSize="5.5" fontWeight="700" fill="var(--zzz-color, #cbd5ff)" fontFamily="JetBrains Mono, monospace">
                z
              </text>
            </g>
          </g>
        </g>
      </svg>

      <span className={`cat-bubble ${happy ? 'is-visible' : ''}`} aria-hidden="true">
        {isNight ? 'purr…' : 'meow!'}
      </span>
      {happy && (
        <span className="cat-hearts" aria-hidden="true">
          <span>♥</span>
          <span>♥</span>
        </span>
      )}
    </button>
  )
})

/* ------------------------------------------------------------------ */
/* Foreground leaves (parallax layer)                                  */
/* ------------------------------------------------------------------ */
export const CoverForeground = memo(function CoverForeground() {
  return (
    <svg
      className="cover-leaves"
      viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* bottom-right foliage */}
      <g>
        <rect x="1648" y="398" width="90" height="24" fill="var(--leaf-dark)" />
        <rect x="1628" y="380" width="88" height="20" fill="var(--leaf-dark)" />
        <rect x="1610" y="364" width="82" height="18" fill="var(--leaf)" />
        <rect x="1634" y="348" width="68" height="18" fill="var(--leaf)" />
        <rect x="1660" y="334" width="50" height="16" fill="var(--leaf-light)" />
        <rect x="1684" y="322" width="34" height="14" fill="var(--leaf)" />
        <rect x="1634" y="366" width="46" height="3" fill="var(--leaf-light)" opacity="0.55" />
        <rect x="1656" y="350" width="38" height="3" fill="var(--leaf-light)" opacity="0.5" />
        <rect x="1678" y="336" width="26" height="2.6" fill="var(--leaf-dark)" opacity="0.5" />

        <rect x="1684" y="386" width="48" height="22" fill="var(--leaf)" />
        <rect x="1672" y="368" width="44" height="20" fill="var(--leaf-dark)" />
        <rect x="1660" y="352" width="34" height="18" fill="var(--leaf)" />
        <rect x="1668" y="338" width="24" height="16" fill="var(--leaf-light)" opacity="0.85" />
        <rect x="1662" y="370" width="24" height="2.6" fill="var(--leaf-light)" opacity="0.35" />
        <rect x="1702" y="386" width="20" height="24" fill="var(--leaf-dark)" opacity="0.8" />
      </g>
      {/* bottom-left foliage (mostly tucked behind the avatar) */}
      <g>
        <rect x="-10" y="386" width="96" height="30" fill="var(--leaf-dark)" />
        <rect x="-10" y="366" width="70" height="22" fill="var(--leaf)" />
        <rect x="8" y="350" width="52" height="18" fill="var(--leaf-dark)" />
        <rect x="26" y="336" width="36" height="16" fill="var(--leaf)" />
        <rect x="44" y="324" width="22" height="14" fill="var(--leaf-light)" opacity="0.8" />
        <rect x="4" y="366" width="34" height="2.6" fill="var(--leaf-light)" opacity="0.45" />
      </g>
    </svg>
  )
})
