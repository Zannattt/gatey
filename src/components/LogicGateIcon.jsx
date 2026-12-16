function LogicGateIcon({ kind, label, compact = false }) {
  const family = ['and', 'or', 'not'].includes(kind)
    ? 'basic'
    : ['nand', 'nor'].includes(kind)
      ? 'universal'
      : 'special'

  return (
    <span className={`logic-icon logic-icon--${kind} logic-icon--${family}${compact ? ' logic-icon--compact' : ''}`} role="img" aria-label={`${label} logic gate`}>
      <span className="logic-icon__body">
        <span className="logic-icon__face">
          <i />
          <i />
          <b />
        </span>
      </span>
      {['not', 'nand', 'nor', 'xnor'].includes(kind) && (
        <span className="logic-icon__bubble" />
      )}
      {['xor', 'xnor'].includes(kind) && <span className="logic-icon__extra" />}
    </span>
  )
}

export default LogicGateIcon
