// Cartão de métrica usado no dashboard.
// `accent` controla a cor da linha superior e do ícone: indigo | emerald | amber | slate
export default function StatCard({ icone: Icone, rotulo, valor, detalhe, accent = 'indigo' }) {
  return (
    <article className={`stat-card stat-card--${accent}`}>
      <div className="stat-top">
        <span className="stat-label">{rotulo}</span>
        {Icone && (
          <span className="stat-icon">
            <Icone size={18} />
          </span>
        )}
      </div>
      <p className="stat-value">{valor}</p>
      {detalhe && <p className="stat-detail">{detalhe}</p>}
    </article>
  )
}
