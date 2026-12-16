import NavBar from '../components/NavBar.jsx'
import LogicGateIcon from '../components/LogicGateIcon.jsx'
import './AboutPage.css'

const projectDetails = [
  { label: 'Name', value: 'Sumaiya Zannat' },
  { label: 'ID', value: 'c253228', mono: true },
]

function AboutPage() {
  return (
    <main className="about-page">
      <NavBar />
      <div className="about-content">
        <div className="about-decor" aria-hidden="true">
          <span className="about-decor__wave" />
          <span className="about-decor__coral-oval" />
          <span className="about-decor__sage-circle" />
          <span className="about-decor__lavender-triangle" />
        </div>

        <header className="about-heading">
          <span className="about-heading__accent" aria-hidden="true" />
          <h1>About</h1>
        </header>

        <article className="about-info-card">
          <div className="about-info-card__strip">
            <div className="about-gate-squad" aria-label="Logic gate illustrations">
              <LogicGateIcon compact kind="and" label="AND" />
              <LogicGateIcon compact kind="not" label="NOT" />
              <LogicGateIcon compact kind="or" label="OR" />
            </div>
          </div>

          <dl className="about-facts">
            {projectDetails.map((detail, index) => (
              <div
                className={`about-fact${index === 0 ? ' about-fact--first' : ''}`}
                key={detail.label}
              >
                <dt>{detail.label}</dt>
                <dd className={detail.mono ? 'about-fact__mono' : ''}>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </main>
  )
}

export default AboutPage
