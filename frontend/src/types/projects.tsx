export interface Project {
  slug: string
  title: string
  platform: string
  handle: string
  url: string
  followers: string
  icon: string
  color: string
  description: string
  longDescription: string
  tags: string[]
  results: Result[]
  featured: boolean
  coverImage: string
}

export interface Result {
  metric: string
  value: string
}

export interface Video {
  id: string
  title: string
  platform: string
  url: string
  thumbnail: string
  views: string
  duration: string
  description: string
}

export interface Certification {
  name: string
  issuer: string
  year: string
  badge: string
  credentialUrl?: string
}

export interface Education {
  degree: string
  school: string
  period: string
  gpa: string | null
  honors: string | null
  description?: string
}

export interface Service {
  icon: string
  title: string
  desc: string
}

export interface Stat {
  value: string
  label: string
}
