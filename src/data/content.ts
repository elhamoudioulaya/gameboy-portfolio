// Edit everything in this file to personalize your portfolio.
// Nothing else needs to change to update your content.

export const profile = {
  name: 'Oulaya El Hamoudi',
  tagline: 'Full-Stack Developer · AI Enthusiast · DevOps & Cloud',
  location: 'France',
}

export const about = [
  "Master's student in Computer Science, building modern full-stack apps,",
  'REST APIs, and exploring AI to solve real problems.',
  '',
  'Completed a Full-Stack Developer internship at Worldline.',
  'Currently looking for my next opportunity as a Software Engineer.',
]

export type Project = {
  title: string
  description: string
  tech: string
  link: string
}

export const projects: Project[] = [
  {
    title: 'PROJECT_01',
    description: 'projet 1.',
    tech: 'Spring Boot · React · PostgreSQL',
    link: 'https://github.com/elhamoudioulaya/',
  },
  {
    title: 'PROJECT_02',
    description: 'project 2.',
    tech: 'FastAPI · Pandas · Scikit-learn',
    link: 'https://github.com/elhamoudioulaya/',
  },
  {
    title: 'PROJECT_03',
    description: 'project 3.',
    tech: 'Docker · Terraform · GitHub Actions',
    link: 'https://github.com/elhamoudioulaya/',
  },
]

export const skills = {
  Languages: ['Java', 'Python', 'JavaScript', 'SQL', 'C#'],
  Frameworks: ['Spring Boot', 'FastAPI', 'Flask', 'React', 'Angular', 'Node.js'],
  Data: ['PostgreSQL', 'MySQL', 'MongoDB', 'Pandas', 'NumPy', 'Scikit-learn'],
  'DevOps & Cloud': ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Terraform', 'Ansible'],
}

export const contact = {
  email: 'oulayaelhamoudi.work@gmail.com',
  github: 'https://github.com/elhamoudioulaya',
  linkedin: 'https://www.linkedin.com/in/elhamoudioulaya',
}
