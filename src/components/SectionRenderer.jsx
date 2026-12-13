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

function isSmallIconSrc(src) {
  if (!src) return false
  return /150x150|-p553|icon/i.test(src)
}

function isButtonOnlyCol(col) {
  const blocks = Array.isArray(col) ? col : col?.blocks || []
  return blocks.length === 1 && blocks[0]?.type === 'button'
}

function isImageOnlyCol(col) {
  const blocks = Array.isArray(col) ? col : col?.blocks || []
  return blocks.length === 1 && blocks[0]?.type === 'image'
}

function isSmallIconCol(col) {
  const blocks = Array.isArray(col) ? col : col?.blocks || []
  return blocks.length === 1 && blocks[0]?.type === 'image' && isSmallIconSrc(blocks[0]?.src)
}

function colGridClass(len) {
  if (len <= 1) return styles.cols1
  if (len === 2) return styles.cols2
  if (len === 3) return styles.cols3
  return styles.cols4
}

function WaveIconSvg({ kind }) {
  if (kind === 'clock') {
    return (
      <svg className={styles.waveSvg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9.5" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    )
  }
  if (kind === 'monitor') {
    return (
      <svg className={styles.waveSvg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <line x1="8" y1="20" x2="16" y2="20" />
        <line x1="12" y1="16" x2="12" y2="20" />
      </svg>
    )
  }
  if (kind === 'check') {
    return (
      <svg className={styles.waveSvg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9.5" />
        <polyline points="8.5 12.5 11 15 16 9.5" />
      </svg>
    )
  }
  return null
}

function ListIcon({ text, href }) {
  const lower = `${text || ''} ${href || ''}`.toLowerCase()
  if (/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i.test(text || '')) {
    return (
      <svg className={styles.listSvg} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 11h-4v-2h2V7h2v6z" />
      </svg>
    )
  }
  if (lower.includes('tel:') || lower.includes('phone') || /\(\d{3}\)/.test(text || '')) {
    return (
      <svg className={styles.listSvg} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
      </svg>
    )
  }
  if (lower.includes('mailto:') || lower.includes('email') || lower.includes('@')) {
    return (
      <svg className={styles.listSvg} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    )
  }
  if (lower.includes('3rd st') || lower.includes('port angeles, wa') || lower.includes('maps')) {
    return (
      <svg className={styles.listSvg} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
      </svg>
    )
  }
  return (
    <span className={styles.iconListBullet} aria-hidden="true">
      ✓
    </span>
  )
}

function groupBlocks(blocks) {
  const out = []
  let i = 0
  while (i < blocks.length) {
    const b = blocks[i]
    if (['image', 'button', 'cta-card', 'list'].includes(b.type)) {
      let j = i + 1
      while (j < blocks.length && blocks[j].type === b.type) j++
      if (j - i >= 2) {
        out.push({ type: `${b.type}-group`, items: blocks.slice(i, j) })
        i = j
        continue
      }
    }
    out.push(b)
    i++
  }
  return out
}

function renderColumn(col, key, opts) {
  const blocks = Array.isArray(col) ? col : col.blocks || []
  const grouped = groupBlocks(blocks)
  return (
    <div key={key} className={`${styles.column} ${opts.teamGrid ? styles.teamCol : ''}`}>
      {grouped.map((block, bIdx) => renderBlock(block, `${key}-${bIdx}`, opts))}
    </div>
  )
}

function renderCtaCard(block, key, opts) {
  const hasBody = Boolean(block.title || block.text || block.href)
  if (opts.teamGrid) {
    return (
      <div key={key} className={styles.teamCard}>
        {block.image && (
          <img src={withBase(block.image)} alt={block.title || 'Laurel Dental Clinic team member'} className={styles.teamImg} />
        )}
        {block.title && <h3 className={styles.teamName}>{block.title}</h3>}
        {block.text && <p className={styles.teamRole}>{block.text}</p>}
      </div>
    )
  }
  return (
    <div key={key} className={styles.ctaCard}>
      {block.image && (
        <img src={withBase(block.image)} alt={block.title || ''} className={styles.ctaImg} />
      )}
      {hasBody && (
        <div className={styles.ctaBody}>
          {block.title && <h3 className={styles.ctaTitle}>{block.title}</h3>}
          {block.text && <p className={styles.ctaText}>{block.text}</p>}
          {block.href && (
            <div>
              <SmartLink href={block.href} className={opts.aquaButtons ? styles.aquaBtn : 'btn btn-teal'}>
                {block.buttonText || 'Learn More'}
              </SmartLink>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function getCtaBtnClass(text, idx, total, opts) {
  if (opts.isHero) return styles.heroOutlineBtn
  if (opts.blueButtons) return `${styles.ctaBarBtn} ${styles.ctaBarBlue}`
  if (opts.aquaButtons) return `${styles.ctaBarBtn} ${styles.ctaBarAqua}`
  const isGreen =
    (total === 3 && idx === 1 && /new patient/i.test(text || '')) ||
    /^call today/i.test((text || '').trim())
  return `${styles.ctaBarBtn} ${isGreen ? styles.ctaBarGreen : ''}`
}

function renderBlock(block, key, opts) {
  switch (block.type) {
    case 'row': {
      const cols = block.columns || []
      if (!cols.length) return null
      const allButtons = cols.length >= 2 && cols.every(isButtonOnlyCol)
      if (allButtons) {
        return (
          <div key={key} className={`${styles.ctaBarRow} ${colGridClass(cols.length)}`}>
            {cols.map((c, idx) => {
              const btn = (Array.isArray(c) ? c : c.blocks)[0]
              return (
                <SmartLink
                  key={`${key}-b${idx}`}
                  href={btn.href}
                  className={getCtaBtnClass(btn.text, idx, cols.length, opts)}
                >
                  {btn.text}
                </SmartLink>
              )
            })}
          </div>
        )
      }

      let rowCls = colGridClass(cols.length)
      if (cols.length === 2) {
        const leftImg = isImageOnlyCol(cols[0])
        const rightImg = isImageOnlyCol(cols[1])
        if (opts.roundPhotos && leftImg) {
          rowCls = opts.compact ? styles.roundCompactLeft : styles.roundFullLeft
        } else if (opts.roundPhotos && rightImg) {
          rowCls = opts.compact ? styles.roundCompactRight : styles.roundFullRight
        } else if ((opts.iconRow || isSmallIconCol(cols[1])) && rightImg) {
          rowCls = styles.iconRowRight
        } else if ((opts.iconRow || isSmallIconCol(cols[0])) && leftImg) {
          rowCls = styles.iconRowLeft
        } else if (opts.compact && rightImg) {
          rowCls = styles.compactPhotoRight
        } else if (opts.compact && leftImg) {
          rowCls = styles.compactPhotoLeft
        }
      }

      return (
        <div key={key} className={`${styles.innerRow} ${rowCls}`}>
          {cols.map((c, idx) => renderColumn(c, `${key}-c${idx}`, opts))}
        </div>
      )
    }
    case 'image-group':
      return (
        <div key={key} className={opts.verticalLogos ? styles.logoCol : styles.logoRow}>
          {block.items.map((item, idx) => {
            const img = <img src={withBase(item.src)} alt={item.alt || ''} className={styles.logoImg} />
            return item.href ? (
              <SmartLink key={idx} href={item.href} className={styles.logoLink}>
                {img}
              </SmartLink>
            ) : (
              <span key={idx} className={styles.logoLink}>
                {img}
              </span>
            )
          })}
        </div>
      )
    case 'button-group':
      return (
        <div key={key} className={`${styles.ctaBarRow} ${colGridClass(Math.min(block.items.length, 3))}`}>
          {block.items.map((item, idx) => (
            <SmartLink
              key={idx}
              href={item.href}
              className={getCtaBtnClass(item.text, idx, block.items.length, opts)}
            >
              {item.text}
            </SmartLink>
          ))}
        </div>
      )
    case 'cta-card-group':
      return (
        <div key={key} className={`${styles.ctaGrid} ${colGridClass(Math.min(block.items.length, 3))}`}>
          {block.items.map((item, idx) => renderCtaCard(item, `${key}-cta${idx}`, opts))}
        </div>
      )
    case 'list-group':
      return (
        <div key={key} className={`${styles.listGrid} ${colGridClass(Math.min(block.items.length, 3))}`}>
          {block.items.map((listBlock, idx) => (
            <ul key={idx} className={styles.iconList}>
              {listBlock.items.map((item, i) => (
                <li key={i} className={styles.iconListItem}>
                  <ListIcon text={item.text} href={item.href} />
                  {item.href ? <SmartLink href={item.href}>{item.text}</SmartLink> : <span>{item.text}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      )
    case 'anchor':
      return <div key={key} id={block.id} />
    case 'divider':
      return <hr key={key} className={styles.divider} />
    case 'heading': {
      const Tag = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(block.level) ? block.level : 'h2'
      const text = (block.text || '').replace(/IN AN Dental EMERGENCY/i, 'IN A DENTAL EMERGENCY')
      const hClass =
        opts.isHero
          ? Tag === 'h1' || Tag === 'h2'
            ? styles.heroHeading
            : styles.heroSubheading
          : opts.aquaHeadings && Tag === 'h2'
            ? styles.aquaHeading
            : opts.centeredHeader && (Tag === 'h2' || Tag === 'h3' || Tag === 'h4')
              ? Tag === 'h4'
                ? styles.centerAquaSub
                : styles.centerHeading
              : ''
      return (
        <Tag key={key} className={hClass}>
          {block.href ? <SmartLink href={block.href}>{text}</SmartLink> : text}
        </Tag>
      )
    }
    case 'html':
      return <RichHtml key={key} html={block.html} className={styles.richText} />
    case 'image': {
      const imgClass = opts.roundPhotos
        ? opts.compact
          ? styles.roundImgCompact
          : styles.roundImgFull
        : opts.iconRow || isSmallIconSrc(block.src)
          ? styles.smallIcon
          : opts.compact
            ? styles.compactImg
            : styles.image
      const img = <img src={withBase(block.src)} alt={block.alt || ''} className={imgClass} />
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
          <SmartLink
            href={block.href}
            className={
              opts.isHero
                ? styles.heroOutlineBtn
                : opts.aquaButtons
                  ? styles.aquaBtn
                  : opts.blueButtons
                    ? `${styles.ctaBarBtn} ${styles.ctaBarBlue}`
                    : 'btn btn-teal'
            }
          >
            {block.text}
          </SmartLink>
        </div>
      )
    case 'cta-card':
      return renderCtaCard(block, key, opts)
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
              <ListIcon text={item.text} href={item.href} />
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

export default function SectionRenderer({
  section,
  variant = 'white',
  teamGrid = false,
  roundPhotos = false,
  iconRow = false,
  aquaHeadings = false,
  centeredHeader = false,
  compact = false,
  verticalLogos = false,
  blueButtons = false,
  aquaButtons = false,
  waveIcon = '',
}) {
  const cols = section.columns || []
  if (!cols.length) return null

  const firstBlocks = Array.isArray(cols[0]) ? cols[0] : cols[0]?.blocks || []
  if (cols.length === 1 && firstBlocks.length === 1 && firstBlocks[0]?.type === 'testimonials') {
    return <TestimonialCarousel items={firstBlocks[0].items} fullBleed={!compact} />
  }

  const isHero = variant === 'hero'
  const opts = {
    teamGrid,
    roundPhotos,
    iconRow,
    aquaHeadings,
    centeredHeader,
    compact,
    verticalLogos,
    blueButtons,
    aquaButtons,
    isHero,
  }

  const variantClass =
    variant === 'hero'
      ? compact
        ? styles.sectionHeroCompact
        : styles.sectionHero
      : variant === 'tint'
        ? styles.sectionTint
        : variant === 'blue'
          ? styles.sectionBlue
          : variant === 'teal'
            ? styles.sectionTeal
            : variant === 'wave'
              ? styles.sectionWave
              : ''

  const sectionStyle =
    variant === 'tint'
      ? { backgroundImage: `url(${withBase('/images/ballard-light-pattern2.png')})` }
      : variant === 'wave'
        ? { backgroundImage: `url(${withBase('/images/ballard-dark-pattern.jpg')})` }
        : undefined

  return (
    <section
      className={`${compact ? styles.sectionCompact : styles.section} ${variantClass}`}
      style={sectionStyle}
    >
      <div className={compact ? '' : 'container'}>
        <div className={`${styles.grid} ${waveIcon ? styles.waveIconGrid : colGridClass(cols.length)}`}>
          {waveIcon ? (
            <>
              {renderColumn(cols[0], 'col-0', opts)}
              <div className={styles.waveIconWrap}>
                <WaveIconSvg kind={waveIcon} />
              </div>
            </>
          ) : (
            cols.map((col, idx) => renderColumn(col, `col-${idx}`, opts))
          )}
        </div>
      </div>
    </section>
  )
}
