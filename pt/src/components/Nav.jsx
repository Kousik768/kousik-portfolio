import { useState } from 'react'
const links = [['home','Home'],['about','About'],['experience','Experience'],['skills','Skills'],['projects','Projects'],['education','Education'],['certifications','Certifications'],['contact','Contact']]
export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>KS</a>
        <button className="menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav aria-label="Main"><ul id="nav-links" className={open ? 'open' : ''}>
          {links.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{l}</a></li>)}
        </ul></nav>
      </div>
    </header>
  )
}
