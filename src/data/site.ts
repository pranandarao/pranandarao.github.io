export const siteName = "Pranav Anandarao";

/** The main page: where the hero redirects to and the site name links to. */
export const homePath = "/home/";

export const socialLinks = [
  { href: "https://github.com/pranandarao", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/pranav-anandarao-6bb570191/",
    label: "LinkedIn",
  },
];

/**
 * Résumé link. Placeholder for now: once the new PDF is uploaded (e.g. to
 * public/resume.pdf), set href to its path ("/resume.pdf").
 */
export const resumeLink = { href: "", label: "Resume" };

/** Links in the menu under the name in the header. */
export const menuLinks = [...socialLinks, resumeLink];
