export const navigation = {
  main: [
    {
      label: "Oleander",
      href: "/",
      description: "General information about the school.",
      children: [
        {
          label: "Our Story",
          href: "/",
          description: "General information about Oleander Nursery and Primary School.",
        },
        {
          label: "Why Oleander",
          href: "/#why-oleander",
          description: "Reasons families may choose Oleander.",
          comingSoon: true,
        },
        {
          label: "Campus & Environment",
          href: "/#campus",
          description: "Information about classrooms and the school environment.",
          comingSoon: true,
        },
        {
          label: "Leadership",
          href: "/#leadership",
          description: "Information about school leadership.",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Life at Oleander",
      href: "/student-life",
      description: "Daily school life, activities, and events.",
      children: [
        {
          label: "A Day at Oleander",
          href: "/student-life#a-day-at-oleander",
          description: "Classroom lessons, play time, and daily routines.",
        },
        {
          label: "Student Life",
          href: "/student-life",
          description: "General information about daily school life.",
        },
        {
          label: "Events & Celebrations",
          href: "/student-life#events",
          description: "School events, ceremonies, and pupil activities.",
        },
        {
          label: "Gallery",
          href: "/student-life#gallery",
          description: "Photos and school life images.",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Learning",
      href: "/school-values",
      description: "Nursery, primary, and school values.",
      children: [
        {
          label: "Nursery",
          href: "/learning/nursery",
          description: "Early childhood learning and classroom routines.",
          comingSoon: true,
        },
        {
          label: "Primary",
          href: "/learning/primary",
          description: "Primary school subjects, study habits, and pupil support.",
          comingSoon: true,
        },
        {
          label: "Creative Learning",
          href: "/learning/creative-learning",
          description: "Creative, practical, and talent-building activities.",
          comingSoon: true,
        },
        {
          label: "Values in Practice",
          href: "/school-values",
          description: "School values and daily expectations.",
        },
      ],
    },
    {
      label: "Nturi Wenyine",
      href: "/programs",
      description: "Student support and sponsorship information.",
      children: [
        {
          label: "Program Story",
          href: "/programs",
          description: "General information about the support program.",
        },
        {
          label: "Who It Supports",
          href: "/programs#who-it-supports",
          description: "Learners and education needs supported by the program.",
          comingSoon: true,
        },
        {
          label: "Ways to Help",
          href: "/programs#ways-to-help",
          description: "Ways to support learners through the program.",
        },
        {
          label: "Impact Reports",
          href: "/programs#impact-reports",
          description: "Program updates and support information.",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Admissions",
      href: "/admission-process",
      description: "Admission steps and parent information.",
      children: [
        {
          label: "Admission Process",
          href: "/admission-process",
          description: "How parents and guardians can begin admission.",
        },
        {
          label: "What to Prepare",
          href: "/admission-process#prepare",
          description: "Information and documents to prepare.",
        },
        {
          label: "Fees & Requirements",
          href: "/admission-process#fees",
          description: "School fees and admission requirements.",
          comingSoon: true,
        },
        {
          label: "Visit the School",
          href: "/admission-process#visit",
          description: "Information about visiting the school.",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Community",
      href: "/donation",
      description: "Parents, teachers, values, and support.",
      children: [
        {
          label: "Values",
          href: "/school-values",
          description: "Values taught and encouraged at school.",
        },
        {
          label: "Parents",
          href: "/community/parents",
          description: "Information and updates for parents and guardians.",
          comingSoon: true,
        },
        {
          label: "Teachers",
          href: "/community/teachers",
          description: "Information about teachers and classroom support.",
          comingSoon: true,
        },
        {
          label: "Donation",
          href: "/donation",
          description: "Support the school and Nturi Wenyine program.",
        },
      ],
    },
  ],
  homeSections: [
    { label: "Who we are", href: "/#who-we-are" },
    { label: "Classes We Teach", href: "/#classes-we-teach" },
    { label: "School Photos", href: "/#gallery" },
    { label: "Our Teachers", href: "/#teachers" },
  ],
  footer: [
    {
      title: "Experience",
      links: [
        { label: "Oleander Story", href: "/" },
        { label: "Life at Oleander", href: "/student-life" },
        { label: "Student Events", href: "/student-life" },
        { label: "School Values", href: "/school-values" },
      ],
    },
    {
      title: "Learning",
      links: [
        { label: "Nursery", href: "/learning/nursery" },
        { label: "Primary", href: "/learning/primary" },
        { label: "Creative Learning", href: "/learning/creative-learning" },
        { label: "Values in Practice", href: "/school-values" },
      ],
    },
    {
      title: "Journey",
      links: [
        { label: "Admissions", href: "/admission-process" },
        { label: "Prepare for Admission", href: "/admission-process" },
        { label: "Nturi Wenyine", href: "/programs" },
        { label: "Donate", href: "/donation" },
      ],
    },
  ],
  legacyRoutes: [
    { from: "/admissionprocess", to: "/admission-process" },
    { from: "/schoolvalue", to: "/school-values" },
    { from: "/studentlife", to: "/student-life" },
  ],
} as const;

export type NavItem = (typeof navigation.main)[number];
export type NavChildItem = NavItem["children"][number];
