import { defineAction } from 'astro:actions';
import { TRAP_FIELD, readValues, validate, type ContactState } from '../lib/contact';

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

      // No email is sent yet: this step only checks the fields.
      return { status: 'sent', values, errors: {} };
    },
  }),
};
