export const home = {
  hero: {
    eyebrow: "Oleander Nursery and Primary School",
    title: "Where curiosity grows.",
    body: "A warm school for confident, joyful learners in Kigali.",
    primaryCta: "Begin Admission",
    secondaryCta: "Life at Oleander",
    image: {
      src: "/images/student-life/student-life-01.jpg",
      alt: "Oleander pupils learning together in a classroom in Kigali",
    },
  },
  rhythm: {
    eyebrow: "Life at Oleander",
    title: "Learning should feel alive.",
    body: "Children grow best in places where care, discipline, imagination, and daily encouragement meet.",
  },
  intro: {
    eyebrow: "A warm place to grow",
    title: "Children are known, encouraged, and guided to grow with confidence.",
    body: "Since 2015, Oleander has grown from a small beginning into a nursery and primary school serving more than 500 learners in Gitaraga - Masaka, Kicukiro, Kigali.",
  },
  stats: [
    { value: "2015", label: "Founded" },
    { value: "500+", label: "Students" },
    { value: "N1-P6", label: "Nursery and primary" },
    { value: "Kigali", label: "Gitaraga - Masaka" },
  ],
  dayAtOleander: {
    eyebrow: "A day at Oleander",
    title: "A day at Oleander begins with belonging.",
    body: "From the first greeting to the first question, children step into a school day shaped by warmth, attention, and possibility.",
    statement: {
      title: "Children learn best when the day feels safe, joyful, and alive.",
      body: "That feeling is not accidental. It is built through small routines, attentive teachers, shared questions, and room for every child to grow.",
    },
    moments: [
      {
        title: "Morning welcome",
        body: "The day begins with familiar faces, gentle structure, and a sense that every child belongs.",
        image: {
          src: "/images/student-life/student-life-02.jpg",
          alt: "Oleander pupils settling into classroom learning",
        },
      },
      {
        title: "Classroom curiosity",
        body: "Inside the classroom, questions become habits and confidence grows through steady practice.",
        image: {
          src: "/images/student-life/student-life-03.jpg",
          alt: "Oleander pupils writing and learning together in class",
        },
      },
      {
        title: "Play and confidence",
        body: "Outside, movement, teamwork, and joy help children discover courage in another form.",
        image: {
          src: "/images/student-life/student-life-04.jpg",
          alt: "Oleander pupils playing outdoors with a teacher",
        },
      },
    ],
    closingLine:
      "From the first greeting to the final lesson, every moment is part of how children grow.",
    image: {
      src: "/images/student-life/student-life-02.jpg",
      alt: "Oleander pupils sharing a learning moment during the school day",
    },
  },
  pillars: {
    eyebrow: "Why families choose Oleander",
    title: "A school day shaped around care, curiosity, and confidence.",
    items: [
      {
        title: "Care",
        body: "Children are supported by teachers who notice them, encourage them, and help them feel safe enough to participate.",
      },
      {
        title: "Curiosity",
        body: "Learning invites pupils to ask questions, explore ideas, develop talents, and build strong academic habits.",
      },
      {
        title: "Confidence",
        body: "From nursery to primary, pupils are guided to speak, create, collaborate, and grow with purpose.",
      },
    ],
  },
  nturiWenyine: {
    eyebrow: "Nturi Wenyine",
    title: "You are not alone.",
    body: "Oleander's support program helps vulnerable children stay in school through scholarships, counseling, study materials, and sponsor-family communication.",
    cta: "Support the Program",
    support: [
      "Education scholarships",
      "Counseling services",
      "Study materials",
      "Sponsor communication",
    ],
  },
  callout: {
    title: "Ready to learn more about Oleander?",
    body: "Contact the school or begin the admission process to learn how your child can join the Oleander community.",
  },
} as const;
