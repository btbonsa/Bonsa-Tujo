export type Testimonial = {
  name: string
  role: string
  company: string
  quote: string
  avatar?: string
}

const AVATARS = {
  hailu: "https://res.cloudinary.com/bonzqsnp/image/upload/v1793388641/hailu.png",
  natnael: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1794998650/nati_snkibr.jpg",
} as const

const QUOTES = {
  hailu:
    "I had the pleasure of working with webcite Proffesional developer Bonsa Tujo on WALIN SACCOS Ltd. " +
    "He demonstrated outstanding technical skill, clear communication, and a genuine commitment to delivering quality. " +
    "The final website exceeded our expectations and was delivered on schedule. " +
    "I highly recommend him to any organization looking for a dependable and talented web developer." +
    "Thanks a lot",

  natnael:
    "I would like to express my sincere appreciation for your excellent work in developing our student registration management system." +
    "Your effort, creativity, technical skills, and commitment to delivering this system are truly appreciated. " +
    "The system is an important step toward improving our institution's registration process, organizing student information, and making our administrative work more efficient." +
    "I appreciate your professionalism and the time you invested in bringing this project to life. " +
    "I look forward to seeing further improvements, innovations, and continued collaboration in the future." +
    "Thank you, Bonsa Tujo, for your outstanding work. Keep up the great work!",
} as const

// ─── Testimonials ───────────────────────────────────────────
export const testimonials: Testimonial[] = [
  {
    name: "Hailu Delesa",
    role: "Founder & General Manager",
    company: "WALIN SACCOS Ltd",
    quote: QUOTES.hailu,
    avatar: AVATARS.hailu,
  },
  {
    name: "Natnael Dereje ",
    role: "CEO of Logos institution of technology ",
    company: "Logos institution of technology",
    quote: QUOTES.natnael,
    avatar: AVATARS.natnael,
  },
]