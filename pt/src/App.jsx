import Nav from './components/Nav'
import { Hero, About, Experience, Skills, Projects, Education, Certifications, Contact, Footer } from './sections'
export default function App() {
  return (<>
    <a className="skip" href="#about">Skip to content</a>
    <Nav />
    <main><Hero /><About /><Experience /><Skills /><Projects /><Education /><Certifications /><Contact /></main>
    <Footer />
  </>)
}
