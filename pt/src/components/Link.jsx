import { isLink } from '../data/data'
// Real link when a URL exists, otherwise a clearly marked disabled placeholder.
export default function Link({ href, children, className = 'btn ghost' }) {
  if (isLink(href) || href?.startsWith('mailto:') || href?.startsWith('/') || href?.startsWith('#'))
    return <a className={className} href={href} {...(isLink(href) ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</a>
  return <span className={`${className} pending`} title={href} aria-disabled="true">{children} <small>{href}</small></span>
}
