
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
    github: "",
    linkedin: "",
    email: "btbonsa@gmail.com",
  },


  skills: {
    Frontend: [],
    Backend: [],
    Database: [],
    Tools: [],
  },
};
