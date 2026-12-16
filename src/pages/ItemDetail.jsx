import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import NavBar from '../components/NavBar.jsx'
import LogicGateIcon from '../components/LogicGateIcon.jsx'
import { gates } from '../data/items.js'
import './ItemsPage.css'

function ConfusedGate() {
  return (
    <span className="confused-gate" aria-hidden="true">
      <span className="confused-gate__sun" />
      <span className="confused-gate__spark" />
      <span className="confused-gate__body">
        <i />
        <i />
        <b />
      </span>
      <span className="confused-gate__question">?</span>
      <span className="confused-gate__dot" />
    </span>
  )
}

function getGateOutput(kind, inputA, inputB) {
  switch (kind) {
    case 'and': return inputA && inputB
    case 'or': return inputA || inputB
    case 'not': return !inputA
    case 'nand': return !(inputA && inputB)
    case 'nor': return !(inputA || inputB)
    case 'xor': return inputA !== inputB
    case 'xnor': return inputA === inputB
    default: return false
  }
}

function InteractiveGateDiagram({ gate }) {
  const [inputA, setInputA] = useState(false)
  const [inputB, setInputB] = useState(false)
  const output = getGateOutput(gate.kind, inputA, inputB)
  const singleInput = gate.kind === 'not'

  return (
    <section className="gate-diagram" aria-label={`${gate.name} gate simulator`}>
      <div className="gate-diagram__inputs">
        <div className="gate-diagram__control">
          <span className="gate-diagram__tag gate-diagram__tag--a">A</span>
          <button
            className="gate-diagram__toggle"
            type="button"
            role="switch"
            aria-label="Input A"
            aria-checked={inputA}
            onClick={() => setInputA((value) => !value)}
          >
            <span />
          </button>
          <span className="gate-diagram__value">{Number(inputA)}</span>
        </div>

        {!singleInput && (
          <div className="gate-diagram__control">
            <span className="gate-diagram__tag gate-diagram__tag--b">B</span>
            <button
              className="gate-diagram__toggle"
              type="button"
              role="switch"
              aria-label="Input B"
              aria-checked={inputB}
              onClick={() => setInputB((value) => !value)}
            >
              <span />
            </button>
            <span className="gate-diagram__value">{Number(inputB)}</span>
          </div>
        )}
      </div>

      <div className={`gate-diagram__wiring${singleInput ? ' gate-diagram__wiring--single' : ''}`} aria-hidden="true">
        <span className={`gate-diagram__wire gate-diagram__wire--a${inputA ? ' is-on' : ''}`}>
          <i>A</i>
        </span>
        {!singleInput && (
          <span className={`gate-diagram__wire gate-diagram__wire--b${inputB ? ' is-on' : ''}`}>
            <i>B</i>
          </span>
        )}
        <div className="gate-diagram__gate">
          <LogicGateIcon kind={gate.kind} label={gate.name} />
        </div>
        <span className={`gate-diagram__wire gate-diagram__wire--q${output ? ' is-on' : ''}`}>
          <i>Q</i>
        </span>
      </div>

      <div className="gate-diagram__output" aria-live="polite">
        <span className="gate-diagram__tag gate-diagram__tag--q">Q</span>
        <span className={`gate-diagram__output-indicator${output ? ' is-on' : ''}`} />
        <span className="gate-diagram__value">{Number(output)}</span>
      </div>
    </section>
  )
}

function ItemDetail() {
  const { gateId } = useParams()
  const { pathname } = useLocation()
  const gate = gates.find((item) => item.id === gateId || item.number === gateId)

  return (
    <main className={`gate-detail-screen${gate ? '' : ' gate-detail-screen--missing'}`}>
      <NavBar />
      <div className="gate-detail-page">
        {gate ? (
          <>
            <article className="gate-detail-card">
              <header className="gate-detail-card__header">
                <div className="gate-detail-card__title">
                  <span className={`gate-family-badge gate-family-badge--${gate.family.toLowerCase()}`}>
                    {gate.family}
                  </span>
                  <h1>{gate.name} gate</h1>
                </div>
                <div className="gate-detail-card__art">
                  <LogicGateIcon kind={gate.kind} label={gate.name} />
                </div>
              </header>

              <InteractiveGateDiagram gate={gate} />

              <dl className="gate-facts">
                <div className="gate-fact gate-fact--first">
                  <dt>ID</dt>
                  <dd>{gate.number}</dd>
                </div>
                <div className="gate-fact">
                  <dt>Rule</dt>
                  <dd>{gate.description}</dd>
                </div>
                <div className="gate-fact">
                  <dt>Example</dt>
                  <dd>{gate.example}</dd>
                </div>
              </dl>
            </article>

            <Link className="detail-back-button" to="/items">Back to the list</Link>
          </>
        ) : (
          <>
            <div className="not-found-decor" aria-hidden="true">
              <span className="not-found-decor__wave" />
              <span className="not-found-decor__sun" />
              <span className="not-found-decor__spark" />
            </div>
            <article className="gate-not-found-card">
              <div className="gate-not-found-card__copy">
                <span className="gate-not-found-card__path">{pathname}</span>
                <div className="gate-not-found-card__title">
                  <span className="gate-not-found-card__accent" aria-hidden="true" />
                  <h1>Gate not found</h1>
                </div>
                <p>There is no gate with id {gateId}.</p>
              </div>
              <ConfusedGate />
            </article>
            <Link className="detail-back-button" to="/items">Back to the list</Link>
          </>
        )}
      </div>
    </main>
  )
}

export default ItemDetail
