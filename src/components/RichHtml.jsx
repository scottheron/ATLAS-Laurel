import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { withBase, stripBase } from '../lib/url'

function prefixHtmlUrls(html) {
  if (!html) return ''
  return html.replace(
    /\b(src|href)=(["'])(\/(?:images|docs)\/[^"']*)\2/gi,
    (_, attr, quote, path) => `${attr}=${quote}${withBase(path)}${quote}`,
  )
}

export default function RichHtml({ html, className }) {
  const navigate = useNavigate()
  const processed = useMemo(() => prefixHtmlUrls(html), [html])

  const handleClick = (e) => {
    const a = e.target.closest('a')
    if (!a) return
    const href = a.getAttribute('href')
    if (!href) return
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.endsWith('.pdf')
    ) {
      return
    }
    if (href.startsWith('/')) {
      e.preventDefault()
      navigate(stripBase(href))
    }
  }

  return (
    <div
      className={className}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: processed }}
    />
  )
}
