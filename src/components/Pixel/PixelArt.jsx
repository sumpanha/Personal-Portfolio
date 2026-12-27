function PixelArt({
  pattern,
  palette,
  width = 32,
  className = '',
  style,
  title,
}) {
  if (!pattern || !pattern.length) return null
  const cols = pattern[0].length
  const rows = pattern.length
  const height = Math.round((width * rows) / cols)
  const rects = []

  pattern.forEach((row, y) => {
    for (let x = 0; x < row.length; x += 1) {
      const ch = row[x]
      const fill = palette[ch]
      if (!fill) continue
      rects.push(
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          fill={fill}
        />,
      )
    }
  })

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${cols} ${rows}`}
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {rects}
    </svg>
  )
}

export default PixelArt
