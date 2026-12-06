import styles from './Field.module.css';
import { copy } from '../../lib/contact';

interface Props {
  id: string;
  name: string;
  label: string;
  type?: 'text' | 'email';
  autoComplete?: string;
  /** Several lines instead of one. */
  multiline?: boolean;
  rows?: number;
  defaultValue?: string;
  /** Helper text under the field; replaced by the error while there is one. */
  hint?: string;
  placeholder?: string;
  error?: string;
}

/** Form field with a label, an optional hint and an error state. */
export default function Field({
  id,
  name,
  label,
  type = 'text',
  autoComplete,
  multiline = false,
  rows = 6,
  defaultValue,
  hint,
  placeholder,
  error,
}: Props) {
  const messageId = `${id}-message`;
  const hasMessage = Boolean(error || hint);
  const shared = {
    id,
    name,
    autoComplete,
    placeholder,
    defaultValue,
    className: styles.control,
    'aria-invalid': error ? ('true' as const) : undefined,
    'aria-describedby': hasMessage ? messageId : undefined,
  };

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {multiline ? <textarea {...shared} rows={rows} /> : <input {...shared} type={type} />}
      {hasMessage && (
        <p id={messageId} className={error ? styles.error : styles.hint}>
          {error && <span className={styles.hidden}>{copy.errorPrefix} </span>}
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
