export type BlogPost = {
  slug: string
  title: string
  category: string
  excerpt: string
  cover: string
  paragraphs: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: "developing-a-delivery-app",
    title: "Developing a Delivery App Using React Native and Supabase",
    category: "Mobile Development",
    excerpt: "This is an MVP for a delivery app. React Native is an excellent framework for building mobile apps with a resilient, interactive UI, and Supabase simplifies authentication, including handling subscriptions. You can easily configure an SMTP email provider in Supabase and use it to send OTP codes, email confirmations, and more.",
    cover: "https://res.cloudinary.com/jdlwtfgh/image/upload/v1793307803/Madi_Delivery_App_Showcase.png",
    paragraphs: [
      "This is an MVP for a delivery app. React Native is an excellent framework for building mobile apps with a resilient, interactive UI, and Supabase simplifies authentication, including handling subscriptions. You can easily configure an SMTP email provider in Supabase and use it to send OTP codes, email confirmations, and more.",
    ],
  },
  
]
