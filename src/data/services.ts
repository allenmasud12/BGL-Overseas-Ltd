export const coreServices = [
  "Outsourcing Solutions",
  "Manpower & Business Operation",
  "Domestic Manpower Supply",
  "Overseas Workforce Deployment",
  "Direct Hire Recruitment",
  "Employee Verification Services",
  "Work Permit Visa Processing",
  "Staffing & Workforce Solutions",
  "Education Consultancy — Study Abroad",
  "Right Talent for the Right Job",
  "Skilled & Unskilled Manpower Supply",
  "Industrial Staffing Solutions",
];

export const industries = [
  "Construction",
  "Engineering",
  "Oil and Gas",
  "Manufacturing",
  "Agriculture",
  "Mining",
  "Retail",
  "Hospitality",
  "Healthcare",
];

export const jobCategories = [
  {
    title: "General Worker",
    image: "/images/categories/general-worker.jpg",
    items: [
      "Cleaner",
      "Load/Unload Worker",
      "AAC Block Specialist",
      "Factory Worker",
      "Warehouse Worker",
      "Machine Operator",
      "Agricultural Labor",
      "Road Maintenance",
    ],
  },
  {
    title: "Mason & Labor",
    image: "/images/categories/general-worker.jpg",
    items: [
      "Mason Worker",
      "Wall Plaster",
      "Tile Layer",
      "Painter",
      "Plumber / Pipe Fitter",
      "Electrician / Wireman",
      "Steel Fixer",
    ],
  },
  {
    title: "Hypermarkets",
    image: "/images/categories/hypermarkets.jpg",
    items: [
      "Salesmen / Salesgirl",
      "Trolley Boy",
      "Bakery Helper",
      "Butcher",
      "Office Boy",
      "Mall Cleaner",
      "Forklift Operator",
      "Security Guard",
      "Heavy Driver (Truck / Crane)",
    ],
  },
  {
    title: "Skilled Trades",
    image: "/images/categories/hypermarkets.jpg",
    items: [
      "Welder (Gas / Arc)",
      "Carpenter",
      "Plumber",
      "Electrician (Wiring / DB Board)",
      "Concrete Foreman",
      "Piling Worker",
      "Gypsum Board Worker",
      "Aluminium Fabricator",
      "Door-Window Fitter",
    ],
  },
  {
    title: "Hospitality",
    image: "/images/categories/hospitality.jpg",
    items: [
      "Waiter / Waitress",
      "Housekeeping",
      "Receptionist",
      "Bell Boy",
      "Room Attendant",
      "Barista",
      "Cook / Chef",
      "Cashier",
      "Nurse / Caregiver",
      "Duty Manager",
    ],
  },
];

export const clients = [
  { name: "Client 1", logo: "/images/clients/client-01.jpg" },
  { name: "Client 2", logo: "/images/clients/client-02.jpg" },
  { name: "Client 3", logo: "/images/clients/client-03.jpg" },
  { name: "Client 4", logo: "/images/clients/client-04.jpg" },
  { name: "Client 5", logo: "/images/clients/client-05.jpg" },
  { name: "Client 6", logo: "/images/clients/client-06.jpg" },
  { name: "Client 7", logo: "/images/clients/client-07.jpg" },
  { name: "Client 8", logo: "/images/clients/client-08.jpg" },
  { name: "Client 9", logo: "/images/clients/client-09.jpg" },
  { name: "Client 10", logo: "/images/clients/client-10.jpg" },
  { name: "Client 11", logo: "/images/clients/client-11.jpg" },
  { name: "Client 12", logo: "/images/clients/client-12.jpg" },
  { name: "Client 13", logo: "/images/clients/client-13.jpg" },
  { name: "Client 14", logo: "/images/clients/client-14.jpg" },
];

export const galleryImages = Array.from({ length: 37 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return `/images/gallery/success-${n}.jpg`;
});

export const ksaImages = [
  "/images/ksa/site-1.jpg",
  "/images/ksa/site-2.jpg",
  "/images/ksa/site-3.jpg",
];

export const teamImages = [
  "/images/team/team-photo.jpg",
  "/images/team/training-1.jpg",
  "/images/team/training-2.jpg",
  "/images/team/training-3.jpg",
];
