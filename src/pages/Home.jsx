import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar.jsx'
import './Home.css'

import heroCurveLeft from '../assets/figma/hero-curve-left.svg'
import heroHillLeft from '../assets/figma/hero-character-left.svg'
import heroFaceLeft from '../assets/figma/hero-face-left.svg'
import heroEyeLeft from '../assets/figma/hero-eye-left.svg'
import heroMouthLeft from '../assets/figma/hero-mouth-left.svg'
import heroCurveRight from '../assets/figma/hero-curve-right.svg'
import heroHillRight from '../assets/figma/hero-character-right.svg'
import heroFaceRight from '../assets/figma/hero-face-right.svg'
import heroEyeRight from '../assets/figma/hero-eye-right.svg'
import heroMouthRight from '../assets/figma/hero-mouth-right.svg'
import heroWave from '../assets/figma/hero-wave.svg'
import introBackground from '../assets/figma/intro-background.svg'
import scaleBase from '../assets/figma/scale-base.svg'
import scaleBeam from '../assets/figma/scale-beam.svg'
import scaleLeftPan from '../assets/figma/scale-left-pan.svg'
import scaleOneBadge from '../assets/figma/scale-zero.svg'
import scaleDot from '../assets/figma/scale-right-pan.svg'
import footerBackground from '../assets/figma/footer-background.svg'
import { items } from '../data/items.js'
import LogicGateIcon from '../components/LogicGateIcon.jsx'

const gateFamilies = [
  {
    kind: 'basic',
    label: 'Basic',
    title: 'AND, OR, NOT',
    description: 'The three starter building blocks.',
  },
  {
    kind: 'universal',
    label: 'Universal',
    title: 'NAND, NOR',
    description: 'Gates that can build any other gate.',
  },
  {
    kind: 'special',
    label: 'Special',
    title: 'XOR, XNOR',
    description: 'Clever gates that spot matches.',
  },
]

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <img className="hero-art__piece hero-art__curve-left" src={heroCurveLeft} alt="" />
      <img className="hero-art__piece hero-art__hill-left" src={heroHillLeft} alt="" />

      <img className="hero-art__piece hero-art__face-left" src={heroFaceLeft} alt="" />
      <img className="hero-art__piece hero-art__eye-left-one" src={heroEyeLeft} alt="" />
      <img className="hero-art__piece hero-art__eye-left-two" src={heroEyeLeft} alt="" />
      <img className="hero-art__piece hero-art__mouth-left" src={heroMouthLeft} alt="" />

      <img className="hero-art__piece hero-art__curve-right" src={heroCurveRight} alt="" />
      <img className="hero-art__piece hero-art__hill-right" src={heroHillRight} alt="" />
      <img className="hero-art__piece hero-art__face-right" src={heroFaceRight} alt="" />
      <img className="hero-art__piece hero-art__eye-right-one" src={heroEyeRight} alt="" />
      <img className="hero-art__piece hero-art__eye-right-two" src={heroEyeRight} alt="" />
      <img className="hero-art__piece hero-art__mouth-right" src={heroMouthRight} alt="" />

      <img className="hero-art__piece hero-art__wave" src={heroWave} alt="" />
    </div>
  )
}

function BalanceScale() {
  return (
    <div className="balance-scale" aria-label="A balance scale showing zero and one">
      <img className="balance-scale__beam" src={scaleBeam} alt="" />
      <img className="balance-scale__pan" src={scaleLeftPan} alt="" />
      <span className="balance-scale__zero">0</span>
      <img className="balance-scale__one" src={scaleOneBadge} alt="" />
      <span className="balance-scale__one-label">1</span>
      <img className="balance-scale__dot" src={scaleDot} alt="" />
      <img className="balance-scale__base" src={scaleBase} alt="" />
    </div>
  )
}

function Home() {
  return (
    <main className="gatey-home" id="home">
      <section className="hero">
        <NavBar />

        <div className="hero-copy">
          <h1>Learn logic gates by playing</h1>
          <p>
            Welcome! Explore {items.length} logic gates and see how
            <br className="desktop-break" /> 0s and 1s make decisions.
          </p>
          <a className="pill-button pill-button--lavender hero-copy__button" href="#gate-families">
            Meet the gates
          </a>
        </div>

        <HeroArtwork />
      </section>

      <section className="intro" style={{ '--intro-background': `url(${introBackground})` }}>
        <div className="content-width intro__inner">
          <div className="intro__copy">
            <span className="intro__accent" aria-hidden="true" />
            <h2>Tiny switches, big ideas.</h2>
          </div>
          <BalanceScale />
        </div>
      </section>

      <section className="families content-width" id="gate-families">
        <h2>Three gate families</h2>

        <div className="family-grid">
          {gateFamilies.map((family) => (
            <article className={`family-card family-card--${family.kind}`} key={family.kind}>
              <div className="family-card__art">
                <LogicGateIcon
                  compact
                  kind={family.kind === 'basic' ? 'and' : family.kind === 'universal' ? 'nand' : 'xor'}
                  label={family.title}
                />
              </div>
              <span className="family-card__badge">{family.label}</span>
              <h3>{family.title}</h3>
              <p>{family.description}</p>
              <Link className="family-card__button" to="/items">
                Explore
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        className="about-band"
        id="about"
        style={{ '--footer-background': `url(${footerBackground})` }}
      >
        <div className="about-card">
          <p>
            “Every computer game, robot, and rocket starts with simple 0 and 1 gates
            <br className="desktop-break" /> working together.”
          </p>
          <Link className="pill-button pill-button--lavender" to="/items">
            Browse all {items.length} gates
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home
