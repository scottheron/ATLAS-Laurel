import { useState } from 'react'
import { clinic } from '../data/clinic'
import styles from './LeadForm.module.css'

export default function LeadForm({ fields = [], submitText = 'Submit' }) {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className={styles.success} data-testid="lead-form-success">
        <strong>Thank you for reaching out!</strong> For the fastest scheduling, please call our Port Angeles office at{' '}
        <a href={clinic.phoneHref}>{clinic.phone}</a> or email{' '}
        <a href={clinic.emailHref}>{clinic.email}</a>.
      </div>
    )
  }

  return (
    <form
      className={styles.form}
      data-testid="lead-form"
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
    >
      {fields.map((f, i) =>
        f.type === 'textarea' ? (
          <textarea
            key={i}
            name={f.name || `field_${i}`}
            placeholder={f.placeholder || 'Message'}
            required={f.required}
            className={styles.textarea}
          />
        ) : (
          <input
            key={i}
            type={f.type || 'text'}
            name={f.name || `field_${i}`}
            placeholder={f.placeholder || 'Enter value'}
            required={f.required}
            className={styles.input}
          />
        ),
      )}
      <button type="submit" className="btn btn-green">
        {submitText}
      </button>
    </form>
  )
}
