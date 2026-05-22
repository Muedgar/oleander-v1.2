export const comingSoonPages = {
  nursery: {
    path: "/learning/nursery/",
    eyebrow: "Learning",
    title: "Nursery",
    description:
      "A future page for Oleander's early years experience, shaped around care, play, confidence, and discovery.",
    parentLabel: "Learning",
    parentHref: "/school-values",
    preview: [
      "Early years rhythm",
      "Classroom atmosphere",
      "Care and discovery",
      "Family preparation",
    ],
  },
  primary: {
    path: "/learning/primary/",
    eyebrow: "Learning",
    title: "Primary",
    description:
      "A future page for the primary school journey, from strong academic foundations to confident, curious learners.",
    parentLabel: "Learning",
    parentHref: "/school-values",
    preview: [
      "Core subjects",
      "Learner confidence",
      "Daily routines",
      "Growth milestones",
    ],
  },
  creativeLearning: {
    path: "/learning/creative-learning/",
    eyebrow: "Learning",
    title: "Creative Learning",
    description:
      "A future page for art, expression, practical curiosity, and the moments where children learn by making.",
    parentLabel: "Learning",
    parentHref: "/school-values",
    preview: [
      "Art and expression",
      "Hands-on discovery",
      "Student work",
      "Creative confidence",
    ],
  },
  parents: {
    path: "/community/parents/",
    eyebrow: "Community",
    title: "Parents",
    description:
      "A future parent hub for updates, school communication, preparation notes, and family resources.",
    parentLabel: "Community",
    parentHref: "/donation",
    preview: [
      "Parent updates",
      "School communication",
      "Family resources",
      "Important dates",
    ],
  },
  teachers: {
    path: "/community/teachers/",
    eyebrow: "Community",
    title: "Teachers",
    description:
      "A future page introducing the people, care, and professional culture behind each Oleander school day.",
    parentLabel: "Community",
    parentHref: "/donation",
    preview: [
      "Teacher stories",
      "Classroom care",
      "Learning culture",
      "Staff highlights",
    ],
  },
} as const;

export type ComingSoonPage = (typeof comingSoonPages)[keyof typeof comingSoonPages];
