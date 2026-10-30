
type SkillGroups = {
  Frontend: string[];
  Backend: string[];
  Database: string[];
  Tools: string[];
};

type Portfolio = {
  name: string;
  role: string;
  tagline: string;
  description: string;
  links: {
    github: string;
    linkedin: string;
    whatsapp: string;
    telegram: string;
    email: string;
    phone: string;
  };
  icons: {
    github: string;
    linkedin: string;
    whatsapp: string;
    telegram: string;
    email: string;
    phone: string;
  };
  skills: SkillGroups;
};

export const portfolio: Portfolio = {
  name: "Your Name",
  role: "Full-Stack Software Engineer",
  tagline: "I build digital products with purpose.",
  description:
    "I develop modern web applications and thoughtful digital experiences, combining frontend engineering with reliable backend systems.",

  links: {
    github: "https://github.com/btbonsa",
    linkedin: "https://www.linkedin.com/in/bonsa-tujo-640069347/",
    whatsapp: "https://wa.me/251945198348",
    telegram: "https://t.me/Bnasssss",
    email: "btbonsa@gmail.com",
    phone: "+251945198348",
  },

  icons: {
    github: "github",
    linkedin: "linkedin",
    whatsapp: "whatsapp",
    telegram: "telegram",
    email: "email",
    phone: "phone",
  },

  skills: {
    Frontend: [],
    Backend: [],
    Database: [],
    Tools: [],
  },
};
