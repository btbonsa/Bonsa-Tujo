export type EducationRecord = {
  institution: string
  qualification: string
  field: string
  period: string
  description?: string
  avatar?:string
}

export const education: EducationRecord[] = [
  {
    institution: "Haramaya University",
    qualification:"",
    field:"Computer Science",
    period:"march 2023 - may 2026 ",
    description:"I studied at Haramaya University, where I gained a strong understanding of how the technology industry works. The university also gave me real opportunities to take part in projects, and it is where I developed my skills in software development.",
    avatar:"https://res.cloudinary.com/bonzqsnp/image/upload/v1793392818/haramaya.png"



  }
]
