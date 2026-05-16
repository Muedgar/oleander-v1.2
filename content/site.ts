export const site = {
  name: "Oleander Nursery and Primary School",
  shortName: "ONPS",
  tagline: "Wisdom - Knowledge - Integrity",
  description:
    "A nursery and primary school located in Gitaraga - Masaka, Kicukiro - Kigali, Rwanda.",
  seoDescription:
    "Oleander Nursery and Primary School is a nursery and primary school in Gitaraga - Masaka, Kicukiro, Kigali, Rwanda, serving learners with wisdom, knowledge, and integrity.",
  foundedYear: 2015,
  studentCountLabel: "500+",
  location: {
    label: "Gitaraga - Masaka, Kicukiro - Kigali, Rwanda",
    city: "Kigali",
    country: "Rwanda",
  },
  contacts: {
    phones: ["+250783382679", "+250785303654"],
    emails: ["olns2015@gmail.com"],
  },
  openingHours: [
    { day: "Monday", hours: "08:00 - 17:00" },
    { day: "Tuesday", hours: "08:00 - 17:00" },
    { day: "Wednesday", hours: "08:00 - 17:00" },
    { day: "Thursday", hours: "08:00 - 17:00" },
    { day: "Friday", hours: "08:00 - 17:00" },
    { day: "Saturday", hours: "08:00 - 13:00" },
    { day: "Sunday", hours: "Closed" },
  ],
  brand: {
    primary: "#74bc41",
    dark: "#232936",
  },
  logo: {
    src: "/images/brand/logo.png",
    alt: "Oleander Nursery and Primary School logo",
  },
} as const;
