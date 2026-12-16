import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar.jsx'
import './ItemsPage.css'

function NotFound() {
  return (
    <main className="gates-page">
      <NavBar />
      <section className="gate-detail-page">
        <article className="gate-detail-card">
          <h1>Page not found</h1>
          <p>That page isn’t here. Head back to the collection and keep exploring.</p>
          <Link className="gate-details-button" to="/">Go home</Link>
        </article>
      </section>
    </main>
  )
}

export default NotFound
