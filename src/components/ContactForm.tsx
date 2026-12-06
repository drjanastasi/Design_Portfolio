import { useActionState, useEffect, useRef, type MouseEvent } from 'react';
import { actions } from 'astro:actions';
import Field from './form/Field';
import styles from './ContactForm.module.css';
import {
  FIELD_NAMES,
  TRAP_FIELD,
  copy,
  emptyValues,
  readValues,
  validate,
  type ContactState,
} from '../lib/contact';

const initial: ContactState = { status: 'idle', values: emptyValues, errors: {} };

export default function ContactForm() {
  const summary = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  const [state, formAction, pending] = useActionState(
    async (previous: ContactState, formData: FormData): Promise<ContactState> => {
      // A second press while the first is still going does nothing.
      if (sending.current) return previous;
      sending.current = true;
      try {
        const values = readValues(formData);
        const errors = validate(values);
        // The server repeats the same checks; this only saves a round trip.
        if (Object.keys(errors).length > 0) return { status: 'invalid', values, errors };

        const { data } = await actions.contact(formData);
        return data ?? { status: 'failed', values, errors: {} };
      } catch {
        return { status: 'failed', values: readValues(formData), errors: {} };
      } finally {
        sending.current = false;
      }
    },
    initial,
  );

  const showSummary = state.status === 'invalid' || state.status === 'failed';
  useEffect(() => {
    if (showSummary) summary.current?.focus();
  }, [state, showSummary]);

  const failedFields = FIELD_NAMES.filter((field) => state.errors[field]);

  function jumpToField(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    document.getElementById(id)?.focus();
  }

  return (
    <div className={styles.panel}>
      {state.status !== 'sent' && (
        <form action={formAction} noValidate className={styles.form}>
          {showSummary && (
            <div
              ref={summary}
              tabIndex={-1}
              className={styles.summary}
              aria-labelledby="contact-summary-title"
            >
              <h3 id="contact-summary-title" className={styles.summaryTitle}>
                {state.status === 'failed' ? copy.failedTitle : copy.summaryTitle}
              </h3>
              {state.status === 'failed' ? (
                <p>{copy.failedText}</p>
              ) : (
                <ul className={styles.summaryList}>
                  {failedFields.map((field) => (
                    <li key={field}>
                      <a href={`#contact-${field}`} onClick={(e) => jumpToField(e, `contact-${field}`)}>
                        {state.errors[field]}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <Field
            id="contact-name"
            name="name"
            label={copy.fields.name}
            placeholder={copy.placeholders.name}
            autoComplete="name"
            defaultValue={state.values.name}
            error={state.errors.name}
          />
          <Field
            id="contact-email"
            name="email"
            type="email"
            label={copy.fields.email}
            placeholder={copy.placeholders.email}
            autoComplete="email"
            defaultValue={state.values.email}
            error={state.errors.email}
          />
          <Field
            id="contact-message"
            name="message"
            label={copy.fields.message}
            placeholder={copy.placeholders.message}
            multiline
            defaultValue={state.values.message}
            hint={copy.messageHint}
            error={state.errors.message}
          />

          {/* Bait for bots: off screen, skipped by Tab and by screen readers. */}
          <div className={styles.trap} aria-hidden="true">
            <label htmlFor="contact-extra">{copy.trapLabel}</label>
            <input id="contact-extra" name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button type="submit" className={styles.submit} disabled={pending}>
            {pending ? copy.submitting : copy.submit}
          </button>
        </form>
      )}

      {/* Always on the page, so the text is announced when it appears. */}
      <div role="status" className={styles.status}>
        {state.status === 'sent' && <p>{copy.success}</p>}
      </div>
    </div>
  );
}
