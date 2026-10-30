export type ProjectCategory = "mobile-app" | "website" | "AI"

export type Project = {
  slug: string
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
    slug: "madi",
    category: "mobile-app",
    title: "Madi delivery app",
    description: "A local food delivery platform designed for Holeta Town, Ethiopia, connecting customers, restaurants, and delivery riders. The system features a mobile ordering experience, restaurant management dashboard, order processing, delivery coordination, and cash-on-delivery payments, built using React Native, Expo, Supabase, and PostgreSQL. ",
    demo: "",
    cover: "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793307803/Madi_Delivery_App_Showcase.png",
    repo: "https://github.com/btbonsa/madi_delivery.git",
  },
    {
    slug: "certiverify",
    category: "website",
    title: "certiverify",
    description: "CertiVerify is a web-based platform designed to generate PDF certificates with unique QR codes that can be printed directly on each certificate for easy verification. The platform helps reduce the time, paper, and operational costs associated with certificate issuance while minimizing spelling errors and other mistakes commonly found in manual and traditional certificate management systems. ",
    demo: "https://certiverify-two.vercel.app/",
    cover: "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793312327/Certiverify_Certificate_Verification_Showcase.png",
    repo: "https://github.com/btbonsa/certiverify.git",
  },
  {
    slug: "logos-college-student-portal",
    category: "website",
    title: "Logos college student portal",
    description: "A web-based student portal developed to simplify and digitize the student registration process at Logos College. The system enables students to register online, submit payment proof, and access their registration status and class schedules. It also provides an administrative dashboard for managing student registrations, verifying payments, organizing class schedules, and monitoring registration activities. ",
    cover: "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793311900/Logos_College_Student_Portal_Showcase.png",

    demo: "https://student-portal-nine-delta.vercel.app/",
    repo: "https://github.com/btbonsa/student-portal.git",
  },
  {
    slug: "Walin saccos official website",
    category: "website",
    title: "Walin saccos official website",
    description: " A modern, responsive website developed for Walin Saccos Ltd to showcase its financial services and improve its online presence. The website provides information about the organization's savings and loan services, membership benefits, savings plans, and financial opportunities for individuals and families. It features a clean user interface, responsive design, and clear navigation to help visitors easily explore the organization's services.",
    cover: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778101/walin-sacco-web_ov4yaw.png",
    demo: "https://waliin-saccos-web.vercel.app/",
    repo: "https://student-portal-nine-delta.vercel.app/",
  },
  {
    slug: "Ethiopian-Talent-Network",
    category: "website",
    title: "Ethiopian Talent Network",
    description: "Ethiopian Talent Network (ETN) is an AI-powered talent marketplace designed to connect skilled professionals, freelancers, and employers across Ethiopia. The platform helps employers discover qualified talent and enables professionals to showcase their skills, build portfolios, receive endorsements, and find relevant job opportunities. It integrates AI-powered job recommendations and CV generation to improve the hiring experience and make talent discovery more efficient. ",
    demo: "https://etn-front-ba74.vercel.app/",
    cover: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778100/etn_vmlgpo.png",
    repo: "https://github.com/btbonsa/Etn_Front.git",
  },

  {
    slug: "ETN-AI-Assistant",
    category: "AI",
    title: "ETN-AI-Assistant",
    description: " ETN AI Assistant is an AI-powered assistant designed to help users of the Ethiopian Talent Network access relevant information and receive intelligent support. It uses modern AI technologies and semantic search to understand user queries, retrieve relevant information, and provide context-aware responses. The project aims to make information discovery easier and enhance the overall user experience within the ETN platform.",
    demo: "",
    cover: "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793315359/Futuristic_AI_Assistant_Chat_Interface.png",
    repo: "https://github.com/btbonsa/etn_assistant.git",
  },

]
