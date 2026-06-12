import { Loader2, AlertTriangle, Inbox } from 'lucide-react'

// Estado de carregamento (enquanto a API responde).
export function Carregando({ texto = 'Carregando…' }) {
  return (
    <div className="estado">
      <Loader2 className="spin" size={28} />
      <p>{texto}</p>
    </div>
  )
}

// Estado de erro, com botão opcional para tentar novamente.
export function Erro({ texto, onTentar }) {
  return (
    <div className="estado estado--erro">
      <AlertTriangle size={28} />
      <p>{texto || 'Não foi possível carregar os dados.'}</p>
      <p className="estado-dica">
        Verifique se a API está rodando em <code>http://localhost:3001</code>.
      </p>
      {onTentar && (
        <button className="btn btn--ghost" onClick={onTentar}>
          Tentar novamente
        </button>
      )}
    </div>
  )
}

// Estado vazio (nenhum registro encontrado).
export function Vazio({ texto = 'Nenhum registro encontrado.', children }) {
  return (
    <div className="estado">
      <Inbox size={28} />
      <p>{texto}</p>
      {children}
    </div>
  )
}
