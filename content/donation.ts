export const donationPage = {
  eyebrow: "Support students",
  title: "Donation and Sponsorship",
  intro:
    "Families, friends, and partners can support learners through school fees, learning materials, or other education-related needs.",
  waysToGive: [
    "Sponsor a student.",
    "Support school fees.",
    "Contribute learning materials.",
    "Contact the school for donation and sponsorship forms.",
  ],
  sponsorFields: ["Names", "Address", "Email", "Phone Number"],
  form: {
    subject: "Oleander Donation and Sponsorship Interest",
    submitLabel: "Email Sponsorship Interest",
    fields: [
      {
        name: "names",
        label: "Names",
        type: "text",
        placeholder: "e.g. Full name",
        required: true,
      },
      {
        name: "address",
        label: "Address",
        type: "text",
        placeholder: "e.g. Address",
      },
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "e.g. name@email.com",
        required: true,
      },
      {
        name: "phone",
        label: "Phone Number",
        type: "tel",
        placeholder: "e.g. +250 7xx xxx xxx",
      },
      {
        name: "supportType",
        label: "Type of Support",
        type: "text",
        placeholder: "e.g. School fees, materials, or sponsorship",
      },
      {
        name: "message",
        label: "Message",
        type: "textarea",
        placeholder: "Share any notes for the school.",
      },
    ],
  },
  note:
    "Thank you for your interest in supporting learners. Please copy the message below and send it to the school email so the school can contact you with the next steps.",
} as const;
