import { useState } from 'react'
import Section from '../components/Section'
import Link from '../components/Link'
import { profile, about, skills, work, internship, projectGroups, education, certifications } from '../data/data'

const Tags = ({ items }) => <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>

export const Hero = () => (
  <section id="home" className="hero" aria-labelledby="hero-h">
    <div className="wrap">
      <p className="hello">Hi, I'm</p>
      <h1 id="hero-h">{profile.name}</h1>
      <p className="role">{profile.title}</p>
      <p className="lead">{profile.tagline}</p>
      <div className="actions">
        <a className="btn primary" href="#projects">View Projects</a>
        <a className="btn" href={profile.resume} download>Download Resume</a>
        <Link href={profile.github}>GitHub</Link>
        <Link href={profile.linkedin}>LinkedIn</Link>
        <a className="btn ghost" href="#contact">Contact Me</a>
      </div>
    </div>
  </section>
)

export const About = () => (
  <Section id="about" title="About Me">{about.map((p) => <p className="prose" key={p}>{p}</p>)}</Section>
)

export const Skills = () => (
  <Section id="skills" title="Skills">
    <div className="grid g4">{skills.map((s) => (
      <div className="card" key={s.group} tabIndex={0}><h3>{s.group}</h3><Tags items={s.items} /></div>
    ))}</div>
  </Section>
)

export const Experience = () => (
  <>
    <Section id="experience" title="Work Experience">
      <article className="tl work">
        <h3>{work.role}</h3>
        <p className="meta">{work.company} · {work.period}</p>
        <ul className="list">{work.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <h4>Tools</h4><Tags items={work.tools} />
        <h4>What this experience shows</h4><Tags items={work.strengths} />
      </article>
    </Section>
    <Section id="internship" title="Internship">
      <article className="tl intern">
        <span className="badge">Internship</span>
        <h3>{internship.role}</h3>
        <p className="meta">{internship.company}</p>
        <ul className="list">{internship.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </article>
    </Section>
  </>
)

export const Projects = () => (
  <Section id="projects" title="Projects">
    {projectGroups.map((g) => (
      <div key={g.group} className="pgroup">
        <h3 className="gtitle">{g.group}</h3>
        <div className="grid g3">{g.projects.map((p) => (
          <article className="card project" key={p.name}>
            <h4>{p.name}</h4>
            <p>{p.summary}</p>
            <Tags items={p.tech} />
            <h5>Main functionality</h5>
            <ul className="list">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="contrib"><strong>My contribution:</strong> {p.contribution}</p>
            <div className="actions"><Link href={p.github}>GitHub</Link>{p.demo && <Link href={p.demo}>Live Demo</Link>}</div>
          </article>
        ))}</div>
      </div>
    ))}
  </Section>
)

export const Education = () => (
  <Section id="education" title="Education">
    <ol className="edu">{education.map((e) => (
      <li key={e.degree}><h3>{e.degree}</h3><p className="meta">{e.school} · {e.period}</p><p>{e.score}</p></li>
    ))}</ol>
  </Section>
)

export const Certifications = () => (
  <Section id="certifications" title="Certifications">
    <ul className="grid g2 plain">{certifications.map((c) => (
      <li className="card" key={c.name}><h3>{c.name}</h3><p className="meta">{c.issuer}</p><Link href="[ADD LINK]">Certificate</Link></li>
    ))}</ul>
  </Section>
)

export const Contact = () => {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  // No backend: submitting opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault()
    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
  }
  return (
    <Section id="contact" title="Contact">
      <div className="grid g2">
        <address className="card">
          <h3>{profile.name}</h3>
          <p>{profile.location}</p>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></p>
          <div className="actions"><Link href={profile.linkedin}>LinkedIn</Link><Link href={profile.github}>GitHub</Link></div>
          <h4>Resume</h4>
          <a className="btn primary" href={profile.resume} download>Download Resume</a>
        </address>
        <form className="card" onSubmit={submit}>
          <label>Name<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
          <label>Email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
          <label>Message<textarea required rows="5" value={f.message} onChange={set('message')} /></label>
          <button className="btn primary" type="submit">Open in email app</button>
          <p className="note">This form has no server. It opens your email app with the message ready to send.</p>
        </form>
      </div>
    </Section>
  )
}

export const Footer = () => (
  <footer className="footer"><div className="wrap">
    <p>© {new Date().getFullYear()} {profile.name}</p>
    <p>Full Stack Development | Automation | AI</p>
    <div className="actions"><Link href={profile.github} className="flink">GitHub</Link><Link href={profile.linkedin} className="flink">LinkedIn</Link><Link href={`mailto:${profile.email}`} className="flink">Email</Link></div>
  </div></footer>
)
