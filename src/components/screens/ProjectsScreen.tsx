import { projects } from '../../data/content'

type Props = {
  selectedIndex: number
  viewingDetail: boolean
  loading: boolean
}

export default function ProjectsScreen({ selectedIndex, viewingDetail, loading }: Props) {
  if (loading) {
    return (
      <div className="screen sub-screen cartridge-loading">
        <div className="sub-title">LOADING…</div>
        <div className="loading-bar">
          <div className="loading-fill" />
        </div>
      </div>
    )
  }

  if (viewingDetail) {
    const p = projects[selectedIndex]
    return (
      <div className="screen sub-screen">
        <div className="sub-title">{p.title}</div>
        <div className="sub-body">
          <p className="body-line">{p.description}</p>
          <div className="divider" />
          <p className="body-line small">TECH: {p.tech}</p>
          <p className="body-line small link-line">{p.link}</p>
        </div>
        <div className="sub-hint">PRESS B TO RETURN</div>
      </div>
    )
  }

  return (
    <div className="screen sub-screen">
      <div className="sub-title">PROJECTS</div>
      <ul className="menu-list">
        {projects.map((p, i) => (
          <li key={p.title} className={i === selectedIndex ? 'menu-item active' : 'menu-item'}>
            <span className="cursor">{i === selectedIndex ? '\u25B6' : ' '}</span>
            {p.title}
          </li>
        ))}
      </ul>
      <div className="sub-hint">A: INSERT CARTRIDGE · B: BACK</div>
    </div>
  )
}
