import { getSteveSprite } from './steveSprites'

function PixelSteve({ size = 48, className = '' }) {
  const width = Math.round((size * 14) / 16)
  const spriteStyle = {
    width: `${width}px`,
    height: `${size}px`,
    '--sprite-w': `${width}px`,
    '--frames': 4,
    '--sprite-speed': '0.52s',
    backgroundImage: `url("${getSteveSprite()}")`,
  }

  return (
    <span
      className={`pixel-sprite ${className}`}
      style={spriteStyle}
      aria-hidden="true"
    />
  )
}

export default PixelSteve
