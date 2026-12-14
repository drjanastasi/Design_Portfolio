// Contact form: texts and checks shared by the browser and the server action.

export const MESSAGE_MAX = 1000;

/** Bait field for bots. Neutral name so browsers don't autofill it. */
export const TRAP_FIELD = 'extra_ref';

/** Where applications go; also shown to visitors when sending fails. */
export const CONTACT_EMAIL = 'anastasiy280805@gmail.com';

export const copy = {
  eyebrow: 'Contact',
  title: 'CONTACT',
  lead: 'Looking for a product designer? Get in touch.',
  fields: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
  },
  placeholders: {
    name: 'Enter your name',
    email: 'name@example.com',
    message: 'Tell me about your project',
  },
  messageHint: `Up to ${MESSAGE_MAX} characters`,
  trapLabel: 'Do not fill in this field',
  errorPrefix: 'Error:',
  summaryTitle: 'Please fix the errors in the form',
  failedTitle: 'Could not send',
  failedText: `Your message was not sent. Try again or write to me at ${CONTACT_EMAIL}.`,
  submit: 'Send message',
  submitting: 'Sending…',
  success: 'Thank you! Your message has been received.',
  errors: {
    nameEmpty: 'Enter your name',
    emailEmpty: 'Enter your email',
    emailFormat: 'Email must look like name@example.com',
    messageEmpty: 'Write a message',
    messageLong: `Message is longer than ${MESSAGE_MAX} characters`,
  },
} as const;

export const FIELD_NAMES = ['name', 'email', 'message'] as const;
export type FieldName = (typeof FIELD_NAMES)[number];
export type Values = Record<FieldName, string>;
export type Errors = Partial<Record<FieldName, string>>;

export type ContactState = {
  status: 'idle' | 'invalid' | 'failed' | 'sent';
  values: Values;
  errors: Errors;
};

export const emptyValues: Values = { name: '', email: '', message: '' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Reads the three fields; spaces at the start and end are ignored. */
export function readValues(formData: FormData): Values {
  const get = (key: FieldName) => String(formData.get(key) ?? '').trim();
  return { name: get('name'), email: get('email'), message: get('message') };
}

export function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name) errors.name = copy.errors.nameEmpty;
  if (!values.email) errors.email = copy.errors.emailEmpty;
  else if (!EMAIL.test(values.email)) errors.email = copy.errors.emailFormat;
  if (!values.message) errors.message = copy.errors.messageEmpty;
  else if (values.message.length > MESSAGE_MAX) errors.message = copy.errors.messageLong;
  return errors;
}

/** Texts of the /contact page that are not part of the form. */
export const contactPage = {
  eyebrow: 'Contact',
  title: 'CONTACT',
  lead: 'Tell me about your task or just say hello.',
  note: 'In your first message, tell me about the product and what you want to improve. A finished brief is not needed.',
  response: {
    label: 'Reply time',
    value: '1 working day',
    text: 'By email and through the form. Other channels may take longer.',
  },
  rows: {
    email: 'Email',
    linkedin: 'LinkedIn',
    behance: 'Behance',
    telegram: 'Telegram',
  },
  copy: 'Copy email',
  copied: 'Copied',
  soon: 'Link coming soon',
  steps: {
    eyebrow: 'How it works',
    title: 'AFTER YOUR MESSAGE',
    items: [
      {
        title: 'You write',
        text: 'By email, through the form or on LinkedIn. Tell me about the product and what you want to improve.',
      },
      { title: 'I reply', text: 'Within one working day, to your email.' },
      {
        title: 'We talk',
        text: 'We agree on the next step: an intro call, a test task or an interview.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'COMMON QUESTIONS',
    lead: "What recruiters usually ask before a first call. Can't find yours? Write to me directly.",
    button: 'Ask a question',
    items: [
      {
        question: 'Are you open to a full-time role?',
        answer:
          'Yes. I am looking for a full-time job in a team: remote across Ukraine and Europe, or hybrid in Poland (Kielce, Kraków, Warsaw).',
      },
      {
        question: 'How much experience do you have?',
        answer:
          'About one year: certified courses, practice next to developers, and freelance work. Three case studies are on the site.',
      },
      {
        question: 'Are your case studies real client work?',
        answer:
          'No, they are learning projects from courses, with no release. Each case ends with how I would test the solution and which metrics I would track.',
      },
      {
        question: 'Which tools do you use?',
        answer: 'Figma, Adobe Photoshop and Adobe Illustrator.',
      },
      {
        question: 'Do you work with developers?',
        answer:
          'Yes. I did my practice next to developers, so I understand the basics of their side and can talk to them easily.',
      },
      {
        question: 'What kind of companies are you looking at?',
        answer: 'International, Polish and Ukrainian companies, both agencies and product teams.',
      },
    ],
  },
  form: {
    eyebrow: 'Form',
    title: 'OR WRITE HERE',
  },
} as const;
