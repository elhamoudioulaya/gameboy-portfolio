import { useEffect } from 'react'

type Props = {
  onDone: () => void
}

export default function BootScreen({ onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="screen boot-screen">
      <div className="boot-logo">PORTFOLIO™</div>
      <div className="boot-sub">v1.0</div>
    </div>
  )
}
