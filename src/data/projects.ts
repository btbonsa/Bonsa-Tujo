export type ProjectCategory = "mobile-app" | "website" | "AI"

export type Project = {
  category: ProjectCategory
  title: string
  description: string
  image?: string
  video?: string
  demo?: string
  repo?: string
  cover?: string
  technologies?: string[]
}

export const projects: Project[] = [
  {
    category: "mobile-app",
    title: "Madi Delivery App",
    description:
      "A local food-delivery platform for Holeta Town connecting customers, restaurants, and riders, with ordering, delivery coordination, and cash-on-delivery payments.",
    cover:
      "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793307803/Madi_Delivery_App_Showcase.png",
    repo: "https://github.com/btbonsa/madi_delivery.git",
    technologies: ["React Native", "Expo", "Supabase", "PostgreSQL"],
  },
  {
    category: "website",
    title: "CertiVerify",
    description:
      "A platform that generates PDF certificates with unique QR codes, reducing manual certificate-management errors, paper use, and issuance time.",
    demo: "https://certiverify-two.vercel.app/",
    cover:
      "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793312327/Certiverify_Certificate_Verification_Showcase.png",
    repo: "https://github.com/btbonsa/certiverify.git",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "website",
    title: "Logos College Student Portal",
    description:
      "A student registration portal with online registration, payment-proof submission, class schedules, and an administrative dashboard for registration management.",
    demo: "https://student-portal-nine-delta.vercel.app/",
    cover:
      "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793311900/Logos_College_Student_Portal_Showcase.png",
    repo: "https://github.com/btbonsa/student-portal.git",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "website",
    title: "Walin Saccos Website",
    description:
      "A responsive marketing website for Walin Saccos Ltd, presenting savings plans, loan services, membership benefits, and financial opportunities.",
    demo: "https://waliin-saccos-web.vercel.app/",
    cover:
      "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778101/walin-sacco-web_ov4yaw.png",
    repo: "https://github.com/btbonsa/walin-saccos.git",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "website",
    title: "Ethiopian Talent Network",
    description:
      "An AI-powered talent marketplace connecting Ethiopian professionals and employers through portfolios, endorsements, job recommendations, and CV generation.",
    demo: "https://etn-front-ba74.vercel.app/",
    cover:
      "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778100/etn_vmlgpo.png",
    repo: "https://github.com/btbonsa/Etn_Front.git",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "AI"],
  },
  {
    category: "AI",
    title: "ETN AI Assistant",
    description:
      "An AI assistant for the Ethiopian Talent Network that uses semantic search to answer user questions and provide context-aware platform support.",
    cover:
      "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793315359/Futuristic_AI_Assistant_Chat_Interface.png",
    repo: "https://github.com/btbonsa/etn_assistant.git",
    technologies: ["Next.js", "TypeScript", "AI", "Semantic Search"],
  },
]