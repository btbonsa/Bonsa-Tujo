export type { Project, Video, Certification, Education, Service, Stat, Result } from './projects'

export interface NavLink {
  label: string
  path: string
}

export interface SiteConfig {
  name: string
  title: string
  tagline: string
  bio: string
  email: string
  phone: string
  location: string
  availableForHire: boolean
  resumeUrl: string
  socials: {
    instagram?: string
    tiktok?: string
    youtube?: string
    linkedin?: string
    twitter?: string
  }
}

export type Theme = 'dark' | 'light'
