export const SITE_CONFIG = {
  name: "Pranav Sutar",
  shortName: "PS.",
  title: "Pranav Sutar — AI & ML Engineer",
  description:
    "Pranav Sutar is a Computer Science Engineering (AI & ML) student building RAG pipelines, FastAPI microservices, and edge ML systems. Open to AI Developer and Generative AI roles.",
  email: "pranavsutar1505@gmail.com",
  githubUrl: "https://github.com/PranavSutar851",
  linkedinUrl: "https://linkedin.com/in/pranav-sutar-5a950928a",
  location: "Panvel, Maharashtra",
} as const;

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}
