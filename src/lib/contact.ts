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
