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
    slug: "logos-college-student-portal",
    category: "website",
    title: "Logos college student portal",
    description: "A web-based student portal developed to simplify and digitize the student registration process at Logos College. The system enables students to register online, submit payment proof, and access their registration status and class schedules. It also provides an administrative dashboard for managing student registrations, verifying payments, organizing class schedules, and monitoring registration activities. ",
    cover: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778102/logos-student-portal_na8kdm.png",

    demo: "https://student-portal-nine-delta.vercel.app/",
    video: "https://res.cloudinary.com/jdlwtfgh/video/upload/v1792766304/logos_portal_showcase.mp4",
    repo: "https://student-portal-nine-delta.vercel.app/",
  },
  {
    slug: "l",
    category: "website",
    title: "Walin saccos official website",
    description: " A modern, responsive website developed for Walin Saccos Ltd to showcase its financial services and improve its online presence. The website provides information about the organization's savings and loan services, membership benefits, savings plans, and financial opportunities for individuals and families. It features a clean user interface, responsive design, and clear navigation to help visitors easily explore the organization's services.",
    cover: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778101/walin-sacco-web_ov4yaw.png",
    demo: "https://waliin-saccos-web.vercel.app/",
    video: "https://res.cloudinary.com/jdlwtfgh/video/upload/v1792761792/Screencast_From_2026-10-23_16-15-20.webm",
    repo: "https://student-portal-nine-delta.vercel.app/",
  },
  {
    slug: "Ethiopian-Talent-Network",
    category: "website",
    title: "Ethiopian Talent Network",
    description: "Ethiopian Talent Network (ETN) is an AI-powered talent marketplace designed to connect skilled professionals, freelancers, and employers across Ethiopia. The platform helps employers discover qualified talent and enables professionals to showcase their skills, build portfolios, receive endorsements, and find relevant job opportunities. It integrates AI-powered job recommendations and CV generation to improve the hiring experience and make talent discovery more efficient. ",
    demo: "https://student-portal-nine-delta.vercel.app/",
    cover: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778100/etn_vmlgpo.png",
    video: "https://res.cloudinary.com/jdlwtfgh/video/upload/v1792777025/scan_and_view_student_showcase_1.mp4",
    repo: "https://student-portal-nine-delta.vercel.app/",
  },
  {
    slug: "logos-college-student-portal-3",
    category: "mobile-app",
    title: "Logos college student portal",
    description: " ",
    demo: "https://student-portal-nine-delta.vercel.app/",
    cover: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778100/etn_vmlgpo.png",
    video: "https://res.cloudinary.com/jdlwtfgh/video/upload/v1792777025/scan_and_view_student_showcase_1.mp4",
    repo: "https://student-portal-nine-delta.vercel.app/",
  },
  {
    slug: "ETN-AI-Assistant",
    category: "mobile-app",
    title: "Logos college student portal",
    description: " ",
    demo: "https://student-portal-nine-delta.vercel.app/",
    cover: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778100/etn_vmlgpo.png",
    video: "https://res.cloudinary.com/jdlwtfgh/video/upload/v1792777025/scan_and_view_student_showcase_1.mp4",
    repo: "https://student-portal-nine-delta.vercel.app/",
  },
  {
    slug: "logos-college-student-portal-3",
    category: "mobile-app",
    title: "Logos college student portal",
    description: " ",
    demo: "https://student-portal-nine-delta.vercel.app/",
    cover: "https://res.cloudinary.com/dzqma6sfk/image/upload/v1792778100/etn_vmlgpo.png",
    video: "https://res.cloudinary.com/jdlwtfgh/video/upload/v1792777025/scan_and_view_student_showcase_1.mp4",
    repo: "https://student-portal-nine-delta.vercel.app/",
  },
]
