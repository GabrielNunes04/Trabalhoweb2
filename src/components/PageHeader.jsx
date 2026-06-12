// Cabeçalho padrão das páginas: título, subtítulo e uma área de ação à direita.
export default function PageHeader({ titulo, subtitulo, acao }) {
  return (
    <header className="page-header">
      <div>
        <h1 className="page-title">{titulo}</h1>
        {subtitulo && <p className="page-sub">{subtitulo}</p>}
      </div>
      {acao && <div className="page-action">{acao}</div>}
    </header>
  )
}
