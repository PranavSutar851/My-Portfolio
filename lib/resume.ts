import fs from "node:fs";
import path from "node:path";

export type ResumeInfo = {
  href: string;
  fileName: string;
};

/**
 * Resolves a resume PDF from `public/resume.pdf` or the first `.pdf` file in `public/resume/`.
 */
export function getResumeInfo(): ResumeInfo | null {
  const publicDir = path.join(process.cwd(), "public");
  const rootPdf = path.join(publicDir, "resume.pdf");

  if (fs.existsSync(rootPdf)) {
    return {
      href: "/resume.pdf",
      fileName: "Pranav_Sutar_Resume.pdf",
    };
  }

  const resumeDir = path.join(publicDir, "resume");
  if (!fs.existsSync(resumeDir)) {
    return null;
  }

  const pdfFile = fs
    .readdirSync(resumeDir)
    .filter((entry) => entry.toLowerCase().endsWith(".pdf"))
    .sort()[0];

  if (!pdfFile) {
    return null;
  }

  return {
    href: `/resume/${encodeURIComponent(pdfFile)}`,
    fileName: pdfFile,
  };
}
