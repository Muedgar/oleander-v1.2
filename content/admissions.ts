export const admissionsPage = {
  eyebrow: "Admissions",
  title: "Admission Process",
  intro:
    "Begin your child's admission process by preparing student, parent, guardian, health, and supporting document information.",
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
        placeholder: "e.g. Mugabo Greg",
        required: true,
      },
      {
        name: "previousYearOfStudy",
        label: "Previous Year of Study",
        type: "text",
        placeholder: "e.g. P3 or Primary 3",
      },
      {
        name: "currentYearOfStudy",
        label: "Current or Next Year of Study",
        type: "text",
        placeholder: "e.g. P4 or Primary 4",
        required: true,
      },
      {
        name: "previousSchool",
        label: "Previous School",
        type: "text",
        placeholder: "e.g. X Primary School",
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
        placeholder: "e.g. Kacyiru, Kigali - Rwanda",
      },
      {
        name: "studentAddress",
        label: "Student Address",
        type: "text",
        placeholder: "e.g. Kimironko, Gasabo",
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
        placeholder: "e.g. parent@example.com",
      },
      {
        name: "studentHealth",
        label: "Student Health Notes",
        type: "textarea",
        placeholder: "Mention any health situation that needs extra care.",
      },
      {
        name: "supportingDocuments",
        label: "Supporting Documents Notes",
        type: "textarea",
        placeholder:
          "Mention available report cards or documents. Attach files in your email client after submitting.",
      },
    ],
  },
} as const;
