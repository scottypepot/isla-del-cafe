// Content for the Franchise page (/franchise).
//
// DRAFT / PLACEHOLDER CONTENT. Nothing here has been confirmed by the owner:
// no franchise fees, investment figures, requirements, timelines or support
// promises. When the owner supplies the real information, edit this one file.
//
//   - Items whose text/value is `null` are placeholders. They are shown with a
//     dashed "Owner to provide" note while SHOW_PLACEHOLDER_NOTES (in
//     storyData.js, the one switch for the whole site) is true, and are hidden
//     entirely when it is false, so an unfinished item never reaches visitors.
//   - The four "Why franchise" statements were carried over unchanged from the
//     original page. They are claims about the business, so the owner needs to
//     confirm each one is accurate before launch.

export const franchiseIntro = {
  eyebrow: "Franchise Opportunity",
  title: "Bring the Isla Del Café Experience to Your Community",
  text: "Interested in opening your own Isla Del Café? Tell us a bit about yourself and we'll take it from there. This introduction is a placeholder for the owner's own words about the opportunity and who it is for.",
  cta: "START YOUR INQUIRY",
  note: "Owner to provide: a short pitch (two or three sentences) for prospective franchise partners.",
};

export const franchiseBenefits = {
  eyebrow: "Why Isla",
  title: "Why Franchise With Us",
  note: "Draft wording carried over from the original page. Owner to confirm each statement is accurate, and edit or remove any that is not.",
  items: [
    {
      id: "concept",
      title: "The Concept",
      text: "Proven café concept with a growing local following",
    },
    {
      id: "training",
      title: "Training",
      text: "Full training, recipes, and operations playbook provided",
    },
    {
      id: "support",
      title: "Brand Support",
      text: "Ongoing marketing and brand support from the team",
    },
    {
      id: "sites",
      title: "Site Selection",
      text: "Site selection guidance based on our own store data",
    },
  ],
};

export const franchiseSteps = {
  eyebrow: "How It Works",
  title: "The Franchise Process",
  note: "Owner to provide: the real process, step by step. Step 1 is the form on this page and step 2 is generic; the rest are placeholders.",
  items: [
    {
      id: "inquire",
      title: "Send Your Inquiry",
      text: "Tell us about yourself and your plans using the form on this page.",
    },
    {
      id: "review",
      title: "We Get in Touch",
      text: "Our team reviews your inquiry and contacts you.",
    },
    { id: "learn", title: "Learn More", text: null },
    { id: "next", title: "Next Steps", text: null },
  ],
};

export const franchiseRequirements = {
  eyebrow: "What to Expect",
  title: "Investment & Requirements",
  note: "Owner to provide: the real figures and requirements. Items stay hidden from visitors until they have a value.",
  items: [
    { id: "fee", label: "Franchise Fee", value: null },
    { id: "investment", label: "Total Investment", value: null },
    { id: "space", label: "Space Needed", value: null },
    { id: "experience", label: "Experience", value: null },
  ],
};

export const franchiseFaqs = {
  eyebrow: "Questions",
  title: "Frequently Asked Questions",
  note: "Owner to provide: an answer for each question (add or remove questions as needed). Questions without an answer stay hidden from visitors.",
  items: [
    {
      id: "cost",
      question: "How much does it cost to open an Isla Del Café?",
      answer: null,
    },
    {
      id: "space",
      question: "What kind of space do I need?",
      answer: null,
    },
    {
      id: "experience",
      question: "Do I need café or business experience?",
      answer: null,
    },
    {
      id: "timeline",
      question: "How long does the process take?",
      answer: null,
    },
    {
      id: "support",
      question: "What support will I receive?",
      answer: null,
    },
  ],
};

// ---- Inquiry form -----------------------------------------------------------

// Budget ranges come from the original form. Owner to adjust them so they
// match the real franchise investment.
export const budgetOptions = [
  "Under ₱500,000",
  "₱500,000 – ₱1,000,000",
  "₱1,000,000 – ₱3,000,000",
  "₱3,000,000+",
  "Not sure yet",
];

export const timelineOptions = [
  "Within 3 months",
  "3 – 6 months",
  "6 – 12 months",
  "More than 12 months",
  "Just exploring",
];

export const spaceOptions = [
  "I already have a location in mind",
  "I'm still looking for a location",
  "Not sure yet",
];

export const experienceOptions = [
  "No experience yet",
  "Some café or food business experience",
  "I currently own or run a food business",
];

export const sourceOptions = [
  "Facebook",
  "Instagram",
  "Friend or family",
  "Visited an Isla branch",
  "Other",
];

// Shown in the form's sidebar. These are placeholders, not real details.
export const franchiseContact = {
  email: "cebu@isladelcafé.com",
  phone: "+63 912 345 6789",
  responseTime: "We typically respond within 2–3 business days.",
  note: "Owner to provide: the real contact email and phone number, and confirm the response time.",
};
