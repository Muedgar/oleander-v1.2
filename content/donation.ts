export const donationPage = {
  eyebrow: "Support students",
  title: "Donation and Sponsorship",
  intro:
    "Support vulnerable children through the Nturi Wenyine program by helping with school fees, learning materials, and other education needs.",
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
        placeholder: "e.g. Mugabo Greg",
        required: true,
      },
      {
        name: "address",
        label: "Address",
        type: "text",
        placeholder: "e.g. Kigali - Rwanda",
      },
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "e.g. example@email.com",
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
        placeholder: "e.g. Sponsor a student, school fees, materials",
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
    "Thank you for your interest in supporting Oleander students. Please copy the message below and send it to the Oleander school email so the school can contact you with the next steps.",
} as const;
