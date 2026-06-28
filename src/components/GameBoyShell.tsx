import type { ReactNode } from 'react'
import './GameBoyShell.css'

type Props = {
  children: ReactNode
  poweredOn: boolean
  onDpad: (dir: 'up' | 'down' | 'left' | 'right') => void
  onA: () => void
  onB: () => void
}

export default function GameBoyShell({ children, poweredOn, onDpad, onA, onB }: Props) {
  return (
    <div className="gb-console">
      <div className="gb-top-row">
        <div className={poweredOn ? 'gb-power-led on' : 'gb-power-led'} />
        <span className="gb-power-label">POWER</span>
      </div>

      <div className="gb-screen-frame">
        <div className="gb-screen-bezel">
          <span className="gb-brand">PORTFOLIO™</span>
          <div className="gb-screen">{children}</div>
        </div>
      </div>

      <div className="gb-logo-row">
        <span className="gb-logo">DEV·BOY</span>
      </div>

      <div className="gb-controls">
        <div className="gb-dpad" role="group" aria-label="Navigation pad">
          <button
            type="button"
            className="dpad-btn dpad-up"
            aria-label="Up"
            onClick={() => onDpad('up')}
          >
            ▲
          </button>
          <button
            type="button"
            className="dpad-btn dpad-left"
            aria-label="Left"
            onClick={() => onDpad('left')}
          >
            ◀
          </button>
          <div className="dpad-center" />
          <button
            type="button"
            className="dpad-btn dpad-right"
            aria-label="Right"
            onClick={() => onDpad('right')}
          >
            ▶
          </button>
          <button
            type="button"
            className="dpad-btn dpad-down"
            aria-label="Down"
            onClick={() => onDpad('down')}
          >
            ▼
          </button>
        </div>

        <div className="gb-ab-buttons">
          <button type="button" className="ab-btn btn-b" aria-label="B - back" onClick={onB}>
            B
          </button>
          <button type="button" className="ab-btn btn-a" aria-label="A - select" onClick={onA}>
            A
          </button>
        </div>
      </div>

      <div className="gb-meta-row">
        <button type="button" className="meta-btn" aria-label="Select" onClick={onB}>
          SELECT
        </button>
        <button type="button" className="meta-btn" aria-label="Start" onClick={onA}>
          START
        </button>
      </div>

      <div className="gb-speaker">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="speaker-hole" />
        ))}
      </div>
    </div>
  )
}
