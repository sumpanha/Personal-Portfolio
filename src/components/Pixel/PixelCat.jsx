import { getCatSprite, CAT_STATE_CONFIG } from './catSprites'

function PixelCat({
  state = 'idle',
  size = 48,
  className = '',
  style,
  onClick,
  ariaLabel,
  showZzz = false,
}) {
  const config = CAT_STATE_CONFIG[state] || CAT_STATE_CONFIG.idle
  const width = Math.round((size * 16) / 12)
  const extraClass =
    state === 'jump'
      ? 'cat-jump'
      : state === 'excited'
        ? 'cat-happy'
        : state === 'idle' || state === 'sit'
          ? 'cat-float'
          : ''

  const catStyle = {
    width: `${width}px`,
    height: `${size}px`,
    '--cat-w': `${width}px`,
    '--frames': config.frames,
    '--cat-speed': config.speed,
    backgroundImage: `url("${getCatSprite(state)}")`,
    ...style,
  }

  const content = (
    <>
      <span className={`inline-flex ${extraClass}`}>
        <span
          className={`pixel-cat ${className}`}
          data-frames={config.frames}
          data-state={state}
          style={catStyle}
          aria-hidden="true"
        />
      </span>
      {showZzz ? (
        <>
          <span
            className="zzz text-[10px]"
            style={{ right: '-2px', top: '-6px', animationDelay: '0s' }}
            aria-hidden="true"
          >
            z
          </span>
          <span
            className="zzz text-xs"
            style={{ right: '-9px', top: '-14px', animationDelay: '1.1s' }}
            aria-hidden="true"
          >
            Z
          </span>
        </>
      ) : null}
    </>
  )

  if (!onClick) {
    return (
      <span className="relative inline-flex shrink-0 items-end justify-center">
        {content}
      </span>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="pixel-cat-btn relative inline-flex shrink-0 items-end justify-center"
    >
      {content}
    </button>
  )
}

export default PixelCat
