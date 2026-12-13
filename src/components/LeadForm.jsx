import { useState } from 'react'
import styles from './LeadForm.module.css'

export default function LeadForm({ fields = [], submitText = 'Schedule Now!' }) {
  const [values, setValues] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }))
  }

  const toggleCheckbox = (name, opt) => {
    setValues((prev) => {
      const cur = Array.isArray(prev[name]) ? prev[name] : []
      const next = cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt]
      return { ...prev, [name]: next }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={styles.success} role="status" data-testid="lead-form-success">
        <h3>Request Received</h3>
        <p>
          Thank you for reaching out to Laurel Dental Clinic. For immediate assistance, call us at{' '}
          <a href="tel:3604529744">(360) 452-9744</a>.
        </p>
        <button type="button" className="btn btn-teal" onClick={() => setSubmitted(false)}>
          Send Another Request
        </button>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} data-testid="lead-form">
      {fields.map((field, idx) => {
        const key = field.name || `field_${idx}`
        const labelText = field.label || field.placeholder || 'Field'

        if (field.type === 'select') {
          const options = field.options?.length ? field.options : ['New Patient', 'Current Patient']
          return (
            <div key={key} className={styles.field}>
              <label htmlFor={key} className={styles.label}>
                {labelText}
                {field.required && <span className={styles.req}> *</span>}
              </label>
              <select
                id={key}
                name={key}
                required={field.required}
                className={styles.input}
                value={values[key] || ''}
                onChange={(e) => handleChange(key, e.target.value)}
              >
                <option value="">Please Select</option>
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )
        }

        if (field.type === 'checkbox') {
          const options = field.options?.length ? field.options : ['Tuesday', 'Wednesday', 'Thursday', 'Friday']
          const selected = Array.isArray(values[key]) ? values[key] : []
          return (
            <fieldset key={key} className={styles.fieldset}>
              <legend className={styles.label}>{labelText}</legend>
              <div className={styles.checkboxRow}>
                {options.map((opt) => (
                  <label key={opt} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      name={key}
                      value={opt}
                      checked={selected.includes(opt)}
                      onChange={() => toggleCheckbox(key, opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )
        }

        if (field.type === 'textarea') {
          return (
            <div key={key} className={styles.field}>
              <label htmlFor={key} className={styles.label}>
                {labelText}
                {field.required && <span className={styles.req}> *</span>}
              </label>
              <textarea
                id={key}
                name={key}
                rows={4}
                required={field.required}
                placeholder={field.placeholder || ''}
                className={styles.input}
                value={values[key] || ''}
                onChange={(e) => handleChange(key, e.target.value)}
              />
            </div>
          )
        }

        return (
          <div key={key} className={styles.field}>
            <label htmlFor={key} className={styles.label}>
              {labelText}
              {field.required && <span className={styles.req}> *</span>}
            </label>
            <input
              id={key}
              name={key}
              type={field.type || 'text'}
              required={field.required}
              placeholder={field.placeholder || ''}
              className={styles.input}
              value={values[key] || ''}
              onChange={(e) => handleChange(key, e.target.value)}
            />
          </div>
        )
      })}
      <div>
        <button type="submit" className="btn btn-teal">
          {submitText || 'Schedule Now!'}
        </button>
      </div>
    </form>
  )
}
