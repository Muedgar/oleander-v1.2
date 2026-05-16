export const navigation = {
  primary: [
    { label: "Home", href: "/" },
    { label: "Our Programs", href: "/programs" },
    { label: "Admission Process", href: "/admission-process" },
    { label: "School Values", href: "/school-values" },
    { label: "Student Life", href: "/student-life" },
    { label: "Donation", href: "/donation" },
  ],
  homeSections: [
    { label: "Who we are", href: "/#who-we-are" },
    { label: "Classes We Teach", href: "/#classes-we-teach" },
    { label: "School Photos", href: "/#gallery" },
    { label: "Our Teachers", href: "/#teachers" },
  ],
  legacyRoutes: [
    { from: "/admissionprocess", to: "/admission-process" },
    { from: "/schoolvalue", to: "/school-values" },
    { from: "/studentlife", to: "/student-life" },
  ],
} as const;
