import { Link } from 'react-router-dom'
import { withBase } from '../lib/url'
import RichHtml from './RichHtml'
import TestimonialCarousel from './TestimonialCarousel'
import Accordion from './Accordion'
import LeadForm from './LeadForm'
import styles from './SectionRenderer.module.css'

function SmartLink({ href, className, children }) {
  if (!href) return <span className={className}>{children}</span>
  const isExternal =
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('tel:') ||
    href.startsWith('mailto:') ||
    href.endsWith('.pdf')

  if (isExternal) {
    const resolved = href.startsWith('/') ? withBase(href) : href
    const newTab = href.startsWith('http') || href.endsWith('.pdf')
    return (
      <a
        href={resolved}
        className={className}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  )
}

function renderBlock(block, key) {
  switch (block.type) {
    case 'anchor':
      return <div key={key} id={block.id} />
    case 'divider':
      return <hr key={key} className={styles.divider} />
    case 'heading': {
      const Tag = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(block.level) ? block.level : 'h2'
      return (
        <Tag key={key}>
          {block.href ? <SmartLink href={block.href}>{block.text}</SmartLink> : block.text}
        </Tag>
      )
    }
    case 'html':
      return <RichHtml key={key} html={block.html} className={styles.richText} />
    case 'image': {
      const img = <img src={withBase(block.src)} alt={block.alt || ''} className={styles.image} loading="lazy" />
      return block.href ? (
        <SmartLink key={key} href={block.href} className={styles.imageWrap}>
          {img}
        </SmartLink>
      ) : (
        <div key={key} className={styles.imageWrap}>
          {img}
        </div>
      )
    }
    case 'button':
      return (
        <div key={key}>
          <SmartLink href={block.href} className="btn btn-green">
            {block.text}
          </SmartLink>
        </div>
      )
    case 'cta-card':
      return (
        <div key={key} className={styles.ctaCard}>
          {block.image && (
            <img src={withBase(block.image)} alt={block.title || ''} className={styles.ctaImg} loading="lazy" />
          )}
          <div className={styles.ctaBody}>
            {block.title && <h3 className={styles.ctaTitle}>{block.title}</h3>}
            {block.text && <p className={styles.ctaText}>{block.text}</p>}
            {block.href && (
              <div>
                <SmartLink href={block.href} className="btn btn-green">
                  {block.buttonText || 'Learn More'}
                </SmartLink>
              </div>
            )}
          </div>
        </div>
      )
    case 'icon-box':
      return (
        <div key={key} className={styles.iconBox}>
          {block.title && (
            <h4 className={styles.iconBoxTitle}>
              {block.href ? <SmartLink href={block.href}>{block.title}</SmartLink> : block.title}
            </h4>
          )}
          {block.text && <p style={{ margin: 0 }}>{block.text}</p>}
        </div>
      )
    case 'list':
      return (
        <ul key={key} className={styles.iconList}>
          {block.items.map((item, i) => (
            <li key={i} className={styles.iconListItem}>
              <span className={styles.iconListBullet} aria-hidden="true">
                ▸
              </span>
              {item.href ? <SmartLink href={item.href}>{item.text}</SmartLink> : <span>{item.text}</span>}
            </li>
          ))}
        </ul>
      )
    case 'testimonials':
      return <TestimonialCarousel key={key} items={block.items} />
    case 'accordion':
      return <Accordion key={key} items={block.items} />
    case 'form':
      return <LeadForm key={key} fields={block.fields} submitText={block.submitText} />
    case 'map':
      return (
        <iframe
          key={key}
          src={block.src}
          title="Laurel Dental Clinic Location Map"
          className={styles.mapFrame}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )
    default:
      return null
  }
}

export default function SectionRenderer({ section, variant = 'white' }) {
  const cols = section.columns || []
  if (!cols.length) return null

  const colClass =
    cols.length === 1
      ? styles.cols1
      : cols.length === 2
        ? styles.cols2
        : cols.length === 3
          ? styles.cols3
          : styles.cols4

  const variantClass =
    variant === 'tint'
      ? styles.sectionTint
      : variant === 'blue'
        ? styles.sectionBlue
        : variant === 'teal'
          ? styles.sectionTeal
          : ''

  return (
    <section className={`${styles.section} ${variantClass}`}>
      <div className="container">
        <div className={`${styles.grid} ${colClass}`}>
          {cols.map((blocks, cIdx) => (
            <div key={cIdx} className={styles.column}>
              {blocks.map((block, bIdx) => renderBlock(block, `${cIdx}-${bIdx}`))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
