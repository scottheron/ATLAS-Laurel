import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { withBase, stripBase } from '../lib/url'

export default function RichHtml({ html, className = '' }) {
  const navigate = useNavigate()

  const processed = useMemo(() => {
    if (!html) return ''
    let out = html
    // Prefix internal /images/ and /docs/ paths
    out = out.replace(/(src|href)=(["'])(\/(?:images|docs)\/[^"']+)\2/gi, (_, attr, q, path) => {
      return `${attr}=${q}${withBase(path)}${q}`
    })
    // Prefix internal page links href="/..." (excluding // protocol-relative and already-prefixed)
    out = out.replace(/href=(["'])(\/(?!\/)[^"']*)\1/gi, (_, q, path) => {
      if (path.startsWith(withBase('/')) && withBase('/') !== '/') return `href=${q}${path}${q}`
      return `href=${q}${withBase(path)}${q}`
    })
    return out
  }, [html])

  const handleClick = (e) => {
    const a = e.target.closest('a')
    if (!a) return
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return
    const rawHref = a.getAttribute('href') || ''
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('tel:') || rawHref.startsWith('mailto:') || rawHref.endsWith('.pdf')) return
    if (/^https?:\/\//i.test(rawHref)) return
    const internal = stripBase(rawHref)
    if (internal.startsWith('/')) {
      e.preventDefault()
      navigate(internal)
    }
  }

  return (
    <div
      className={`rich-content ${className}`.trim()}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: processed }}
    />
  )
}
