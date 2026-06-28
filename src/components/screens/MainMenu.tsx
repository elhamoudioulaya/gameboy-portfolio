type Props = {
  items: string[]
  selectedIndex: number
}

export default function MainMenu({ items, selectedIndex }: Props) {
  return (
    <div className="screen menu-screen">
      <div className="menu-title">MAIN MENU</div>
      <ul className="menu-list">
        {items.map((item, i) => (
          <li key={item} className={i === selectedIndex ? 'menu-item active' : 'menu-item'}>
            <span className="cursor">{i === selectedIndex ? '\u25B6' : ' '}</span>
            {item}
          </li>
        ))}
      </ul>
      <div className="menu-hint">USE ▲▼ + A</div>
    </div>
  )
}
