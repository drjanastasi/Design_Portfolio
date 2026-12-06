import { defineAction } from 'astro:actions';
import { Resend } from 'resend';
import {
  CONTACT_EMAIL,
  TRAP_FIELD,
  readValues,
  validate,
  type ContactState,
  type Values,
} from '../lib/contact';

/** Sends the application by email. Throws when it can't. */
async function sendApplication({ name, email, message }: Values) {
  // Vercel provides process.env; in dev Astro puts .env.local into import.meta.env.
  const apiKey = process.env.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is not set');

  // Created here, not at file level, so a missing key fails only this call.
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: 'Портфоліо <onboarding@resend.dev>',
    to: CONTACT_EMAIL,
    replyTo: email,
    subject: `Заявка з сайту від ${name.replace(/[\r\n]+/g, ' ')}`,
    text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
  });
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}

export const server = {
  contact: defineAction({
    accept: 'form',
    handler: async (formData): Promise<ContactState> => {
      const values = readValues(formData);

      // A filled bait field means a bot: answer as on success, do nothing.
      if (String(formData.get(TRAP_FIELD) ?? '') !== '') {
        return { status: 'sent', values, errors: {} };
      }

      const errors = validate(values);
      if (Object.keys(errors).length > 0) {
        return { status: 'invalid', values, errors };
      }

      try {
        await sendApplication(values);
      } catch (error) {
        // Never log the key; the message above doesn't contain it.
        console.error('Contact form: sending failed.', error);
        return { status: 'failed', values, errors: {} };
      }
      return { status: 'sent', values, errors: {} };
    },
  }),
};
