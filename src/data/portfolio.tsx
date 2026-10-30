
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
    telegram: "",
    email: "btbonsa@gmail.com",
  },


  skills: {
    Frontend: [],
    Backend: [],
    Database: [],
    Tools: [],
  },
};
