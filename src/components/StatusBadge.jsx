import { rotuloStatus } from '../utils/format'

// Selo visual do status. A classe define a cor (ver styles.css):
// .badge--ativa / .badge--pausada / .badge--encerrada
export default function StatusBadge({ status }) {
  return (
    <span className={`badge badge--${status}`}>
      <span className="badge-dot" aria-hidden="true" />
      {rotuloStatus(status)}
    </span>
  )
}
