import { skills } from '../../data/content'

export default function SkillsScreen() {
  const categories = Object.entries(skills)
  return (
    <div className="screen sub-screen">
      <div className="sub-title">SKILLS</div>
      <div className="sub-body scroll">
        {categories.map(([category, items]) => (
          <div key={category} className="skill-group">
            <p className="body-line small skill-category">{category}</p>
            <p className="body-line">{items.join(' · ')}</p>
          </div>
        ))}
      </div>
      <div className="sub-hint">PRESS B TO RETURN</div>
    </div>
  )
}
