import { about, profile } from '../../data/content'

export default function AboutScreen() {
  return (
    <div className="screen sub-screen">
      <div className="sub-title">ABOUT</div>
      <div className="sub-body">
        <p className="char-name">{profile.name}</p>
        <p className="char-tagline">{profile.tagline}</p>
        <p className="char-tagline">{profile.location}</p>
        <div className="divider" />
        {about.map((line, i) => (
          <p key={i} className="body-line">
            {line || '\u00A0'}
          </p>
        ))}
      </div>
      <div className="sub-hint">PRESS B TO RETURN</div>
    </div>
  )
}
