export const navigation = {
  main: [
    {
      label: "Oleander",
      href: "/",
      description: "The school story, atmosphere, and foundation.",
      children: [
        {
          label: "Our Story",
          href: "/",
          description: "A first impression of Oleander's warmth and purpose.",
        },
        {
          label: "Why Oleander",
          href: "/#why-oleander",
          description: "The promise behind the school experience.",
          comingSoon: true,
        },
        {
          label: "Campus & Environment",
          href: "/#campus",
          description: "The spaces where children learn, play, and grow.",
          comingSoon: true,
        },
        {
          label: "Leadership",
          href: "/#leadership",
          description: "The people guiding the school's next chapter.",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Life at Oleander",
      href: "/student-life",
      description: "Daily rhythms, events, and the child's lived experience.",
      children: [
        {
          label: "A Day at Oleander",
          href: "/student-life#a-day-at-oleander",
          description: "Morning, classroom, play, and community moments.",
        },
        {
          label: "Student Life",
          href: "/student-life",
          description: "The main editorial experience of growing up here.",
        },
        {
          label: "Events & Celebrations",
          href: "/student-life#events",
          description: "School gatherings, milestones, and shared memories.",
        },
        {
          label: "Gallery",
          href: "/student-life#gallery",
          description: "A visual archive of school life.",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Learning",
      href: "/school-values",
      description: "The learning philosophy behind confidence and character.",
      children: [
        {
          label: "Nursery",
          href: "/learning/nursery",
          description: "Early years learning built around care and discovery.",
          comingSoon: true,
        },
        {
          label: "Primary",
          href: "/learning/primary",
          description: "Strong foundations for curious, capable learners.",
          comingSoon: true,
        },
        {
          label: "Creative Learning",
          href: "/learning/creative-learning",
          description: "Art, expression, confidence, and practical curiosity.",
          comingSoon: true,
        },
        {
          label: "Values in Practice",
          href: "/school-values",
          description: "The value families shaping learning and behavior.",
        },
      ],
    },
    {
      label: "Nturi Wenyine",
      href: "/programs",
      description: "The signature story of care, support, and belonging.",
      children: [
        {
          label: "Program Story",
          href: "/programs",
          description: "How Nturi Wenyine carries children forward.",
        },
        {
          label: "Who It Supports",
          href: "/programs#who-it-supports",
          description: "The needs and children the program is built around.",
          comingSoon: true,
        },
        {
          label: "Ways to Help",
          href: "/programs#ways-to-help",
          description: "Practical paths for sponsorship and support.",
        },
        {
          label: "Impact Reports",
          href: "/programs#impact-reports",
          description: "Progress, transparency, and stories from the program.",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Admissions",
      href: "/admission-process",
      description: "A clear, warmer path for families ready to inquire.",
      children: [
        {
          label: "Admission Process",
          href: "/admission-process",
          description: "The steps from first contact to enrollment.",
        },
        {
          label: "What to Prepare",
          href: "/admission-process#prepare",
          description: "Helpful details before the school follows up.",
        },
        {
          label: "Fees & Requirements",
          href: "/admission-process#fees",
          description: "Practical information for planning ahead.",
          comingSoon: true,
        },
        {
          label: "Visit the School",
          href: "/admission-process#visit",
          description: "A future visit flow for families and guardians.",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Community",
      href: "/donation",
      description: "Parents, teachers, values, and ways to support the school.",
      children: [
        {
          label: "Values",
          href: "/school-values",
          description: "The families of character Oleander is building.",
        },
        {
          label: "Parents",
          href: "/community/parents",
          description: "Resources and updates for Oleander families.",
          comingSoon: true,
        },
        {
          label: "Teachers",
          href: "/community/teachers",
          description: "The adults shaping the school day with care.",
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
