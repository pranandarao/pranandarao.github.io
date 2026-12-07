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

/**
 * Email for the Contact section. Placeholder for now: set href to
 * "mailto:you@example.com" with the address you want public.
 */
export const emailLink = { href: "", label: "Email" };

/** Links in the menu under the name in the header. */
export const menuLinks = [...socialLinks, resumeLink];

/** Rows in the Contact section on /home, with the text shown for each. */
export const contactLinks = [
  { ...emailLink, display: "" },
  { ...socialLinks[0], display: "github.com/pranandarao" },
  { ...socialLinks[1], display: "linkedin.com/in/pranav-anandarao" },
  { ...resumeLink, display: "Download PDF" },
];
