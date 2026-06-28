import { contact } from '../../data/content'

export default function ContactScreen() {
  return (
    <div className="screen sub-screen">
      <div className="sub-title">CONTACT</div>
      <div className="sub-body">
        <p className="body-line">EMAIL:</p>
        <p className="body-line small link-line">{contact.email}</p>
        <div className="divider" />
        <p className="body-line">GITHUB:</p>
        <p className="body-line small link-line">{contact.github.replace('https://', '')}</p>
        <div className="divider" />
        <p className="body-line">LINKEDIN:</p>
        <p className="body-line small link-line">{contact.linkedin.replace('https://', '')}</p>
      </div>
      <div className="sub-hint">PRESS B TO RETURN</div>
    </div>
  )
}
