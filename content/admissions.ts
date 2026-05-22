export const admissionsPage = {
  eyebrow: "Admissions",
  title: "Admissions at Oleander Nursery and Primary School",
  intro:
    "Parents and guardians can contact the school to ask about available places, required documents, class placement, and the next steps.",
  journey: {
    eyebrow: "How it works",
    title: "A clear process for parents and guardians.",
    body: "The school uses the information shared to understand the learner's class level, previous school, parent contacts, health notes, and available documents.",
  },
  steps: [
    {
      title: "Student Information",
      body: "Share the student's name, study level, previous school, date of birth, place of birth, and address.",
    },
    {
      title: "Parent or Guardian Information",
      body: "Provide parent and guardian names and phone numbers so the school can follow up.",
    },
    {
      title: "Student Health",
      body: "Tell the school if the child has a health situation that needs extra care.",
    },
    {
      title: "Supporting Documents",
      body: "Prepare the student's recent report card or term document.",
    },
  ],
  requirements: [
    "Student names",
    "Previous and next year of study",
    "Previous school",
    "Date and place of birth",
    "Student address",
    "Parent or guardian contacts",
    "Health notes, if applicable",
    "Recent school report card",
  ],
  form: {
    subject: "Oleander Admission Inquiry",
    submitLabel: "Email Admission Inquiry",
    fields: [
      {
        name: "studentNames",
        label: "Student Names",
        type: "text",
        placeholder: "e.g. Student full name",
        required: true,
      },
      {
        name: "previousYearOfStudy",
        label: "Previous Year of Study",
        type: "text",
        placeholder: "e.g. Nursery 2 or Primary 3",
      },
      {
        name: "currentYearOfStudy",
        label: "Current or Next Year of Study",
        type: "text",
        placeholder: "e.g. Nursery 3 or Primary 4",
        required: true,
      },
      {
        name: "previousSchool",
        label: "Previous School",
        type: "text",
        placeholder: "e.g. Previous school name",
      },
      {
        name: "dateOfBirth",
        label: "Date of Birth",
        type: "date",
      },
      {
        name: "placeOfBirth",
        label: "Place of Birth",
        type: "text",
        placeholder: "e.g. Place of birth",
      },
      {
        name: "studentAddress",
        label: "Student Address",
        type: "text",
        placeholder: "e.g. Current home address",
      },
      {
        name: "fatherNames",
        label: "Father's Names",
        type: "text",
      },
      {
        name: "motherNames",
        label: "Mother's Names",
        type: "text",
      },
      {
        name: "guardianNames",
        label: "Guardian's Names",
        type: "text",
      },
      {
        name: "primaryPhone",
        label: "Primary Phone Number",
        type: "tel",
        placeholder: "e.g. +250 7xx xxx xxx",
        required: true,
      },
      {
        name: "email",
        label: "Email Address",
        type: "email",
        placeholder: "e.g. parent@email.com",
      },
      {
        name: "studentHealth",
        label: "Student Health Notes",
        type: "textarea",
        placeholder:
          "Mention any health situation where your child may need extra care.",
      },
      {
        name: "supportingDocuments",
        label: "Supporting Documents Notes",
        type: "textarea",
        placeholder:
          "Mention available report cards or documents. You can attach files in your email client after submitting.",
      },
    ],
  },
} as const;
