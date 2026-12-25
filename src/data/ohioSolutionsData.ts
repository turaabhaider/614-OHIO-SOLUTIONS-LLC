export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  projectType: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category:
    | "Interior Remodeling"
    | "Kitchen Renovations"
    | "Bathroom Renovations"
    | "Exterior Improvements"
    | "Painting & Finishing"
    | "Flooring"
    | "Construction Projects";
  note: string;
  image: string;
}

export const CONTACT_INFO = {
  companyName: "614 OHIO SOLUTIONS LLC",
  phoneDisplay: "1 380-710-4315",
  phoneHref: "tel:13807104315",
  email: "ohiosolutionsllc@gmail.com",
  emailHref: "mailto:ohiosolutionsllc@gmail.com",
  address: "1671 Falling Leaf Ln, Galloway, OH 43119, United States",
  facebookLabel: "614 Ohio Solutions LLC",
  facebookUrl: "https://www.facebook.com/",
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=614+OHIO+SOLUTIONS+LLC+Galloway+OH",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Projects", href: "#projects" },
  { label: "Real Estate", href: "#real-estate" },
  { label: "Contact", href: "#contact" },
];

export const PROJECT_TYPES = [
  "Interior Remodeling",
  "Exterior Remodeling",
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Painting",
  "Drywall",
  "Flooring",
  "Construction / Home Addition",
  "Demolition",
  "Repairs & Maintenance",
  "Cleaning",
  "Real Estate Inquiry",
  "Other",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "interior-remodeling",
    title: "Interior Remodeling",
    description:
      "Transform interior spaces with renovation solutions designed to improve functionality and appearance.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    projectType: "Interior Remodeling",
  },
  {
    id: "exterior-remodeling",
    title: "Exterior Remodeling",
    description:
      "Improve the appearance and functionality of residential exteriors through professional renovation and improvement work.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    projectType: "Exterior Remodeling",
  },
  {
    id: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    description:
      "Refresh kitchens with updated finishes, flooring, fixtures, and renovation solutions.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
    projectType: "Kitchen Remodeling",
  },
  {
    id: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    description:
      "Create attractive, functional bathrooms with tile work, fixture installation, and renovation services.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
    projectType: "Bathroom Remodeling",
  },
  {
    id: "painting",
    title: "Painting Services",
    description:
      "Interior and exterior painting to refresh and improve residential spaces.",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80",
    projectType: "Painting",
  },
  {
    id: "drywall",
    title: "Drywall Installation & Repair",
    description:
      "Drywall installation, repairs, and finishing for residential improvement projects.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
    projectType: "Drywall",
  },
  {
    id: "flooring",
    title: "Flooring Installation & Repair",
    description:
      "Improve interior spaces with flooring installation, replacement, and repair solutions.",
    image:
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=900&q=80",
    projectType: "Flooring",
  },
  {
    id: "construction-additions",
    title: "Construction & Additions",
    description:
      "Showcase construction services, home additions, accessory buildings, decks, patios, and custom building projects.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    projectType: "Construction / Home Addition",
  },
  {
    id: "demolition",
    title: "Demolition & Property Preparation",
    description:
      "Provide demolition and preparation services for renovation and construction projects.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
    projectType: "Demolition",
  },
  {
    id: "repairs-maintenance",
    title: "Repairs & Maintenance",
    description:
      "Highlight general home repairs, fixture installation, roof repairs, gutter cleaning, and other property maintenance services.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80",
    projectType: "Repairs & Maintenance",
  },
  {
    id: "cleaning-improvements",
    title: "Cleaning & Property Improvements",
    description:
      "Include cleaning and finishing services as part of the company's broader property solutions.",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80",
    projectType: "Cleaning",
  },
];

export const COMMITMENT_POINTS = [
  {
    title: "Attention to Detail",
    description: "Clean lines, level finishes, and careful execution across every trade.",
  },
  {
    title: "Professional Communication",
    description: "Clear updates, transparent scopes, and responsive coordination.",
  },
  {
    title: "Residential Renovation Solutions",
    description: "Practical upgrades tailored to everyday living and long-term durability.",
  },
  {
    title: "Versatile Construction Services",
    description: "From targeted repairs and drywall to additions, kitchens, and baths.",
  },
  {
    title: "Timely Project Completion",
    description: "Organized scheduling and disciplined site preparation.",
  },
  {
    title: "Customer-Focused Approach",
    description: "Solutions aligned with your property goals, timeline, and budget.",
  },
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Interior Remodeling",
  "Kitchen Renovations",
  "Bathroom Renovations",
  "Exterior Improvements",
  "Painting & Finishing",
  "Flooring",
  "Construction Projects",
] as const;

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "p1",
    title: "Open-Concept Living & Trim Refresh",
    category: "Interior Remodeling",
    note: "Representative architectural placeholder",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p2",
    title: "Modern Cabinetry & Stone Prep",
    category: "Kitchen Renovations",
    note: "Representative architectural placeholder",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p3",
    title: "Tile & Fixture Bath Upgrade",
    category: "Bathroom Renovations",
    note: "Representative architectural placeholder",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p4",
    title: "Facade & Entryway Elevation",
    category: "Exterior Improvements",
    note: "Representative architectural placeholder",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p5",
    title: "Crisp Wall & Millwork Coatings",
    category: "Painting & Finishing",
    note: "Representative architectural placeholder",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p6",
    title: "Hardwood Plank Installation",
    category: "Flooring",
    note: "Representative architectural placeholder",
    image:
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p7",
    title: "Structural Expansion & Framing",
    category: "Construction Projects",
    note: "Representative architectural placeholder",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
  },
];