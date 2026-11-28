export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  linkedin?: string;
  github?: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Muhammad Sawaiz",
    role: "Founder · AI Engineer",
    bio: "Leads CleanCraft’s AI product work across offline NLP, RAG, and production Python systems. Previously shipped translation, media, and document intelligence products in air-gapped environments.",
    linkedin: "https://www.linkedin.com/in/muhammad-sawaiz-668976246",
    github: "https://github.com/codewithscriptbaker",
  },
];
