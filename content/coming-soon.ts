export const comingSoonPages = {
  nursery: {
    path: "/learning/nursery/",
    eyebrow: "Learning",
    title: "Nursery",
    description:
      "Information about the nursery section, including early learning, classroom routines, play, and child development.",
    parentLabel: "Learning",
    parentHref: "/school-values",
    preview: [
      "Early learning",
      "Classroom routines",
      "Play and social skills",
      "Parent preparation",
    ],
  },
  primary: {
    path: "/learning/primary/",
    eyebrow: "Learning",
    title: "Primary",
    description:
      "Information about the primary section, including core subjects, study habits, class progression, and pupil support.",
    parentLabel: "Learning",
    parentHref: "/school-values",
    preview: [
      "Core subjects",
      "Study habits",
      "Daily routines",
      "Growth milestones",
    ],
  },
  creativeLearning: {
    path: "/learning/creative-learning/",
    eyebrow: "Learning",
    title: "Creative Learning",
    description:
      "Information about creative and practical activities that help pupils participate, express ideas, and develop talents.",
    parentLabel: "Learning",
    parentHref: "/school-values",
    preview: [
      "Art and expression",
      "Practical activities",
      "Student work",
      "Talent development",
    ],
  },
  parents: {
    path: "/community/parents/",
    eyebrow: "Community",
    title: "Parents",
    description:
      "Information for parents and guardians, including school communication, term updates, meetings, and family reminders.",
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
      "Information about the teaching staff, classroom support, learning guidance, and pupil care at school.",
    parentLabel: "Community",
    parentHref: "/donation",
    preview: [
      "Teacher information",
      "Classroom care",
      "Learning guidance",
      "Staff highlights",
    ],
  },
} as const;

export type ComingSoonPage = (typeof comingSoonPages)[keyof typeof comingSoonPages];
