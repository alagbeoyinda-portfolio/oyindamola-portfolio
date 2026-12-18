export const publicNavigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Experience",
    href: "/experience",
  },
  {
    label: "Contact",
    href: "/contact",
  },
] as const;

export const adminNavigation = [
  {
    label: "Overview",
    href: "/admin",
    icon: "layout-dashboard",
  },
  {
    label: "Projects",
    href: "/admin/projects",
    icon: "briefcase-business",
  },
  {
    label: "Experience",
    href: "/admin/experiences",
    icon: "history",
  },
  {
    label: "Website Content",
    href: "/admin/content",
    icon: "panels-top-left",
  },
  {
    label: "Messages",
    href: "/admin/messages",
    icon: "mail",
  },
] as const;

export const portfolioSections = {
  home: "Home",
  about: "About",
  projects: "Selected Projects",
  experience: "Professional Experience",
  contact: "Get in Touch",
} as const;

export const projectManagementCategories = [
  "Project Delivery",
  "Strategic Planning",
  "Public-Private Partnerships",
  "Technology",
  "Operations",
] as const;
