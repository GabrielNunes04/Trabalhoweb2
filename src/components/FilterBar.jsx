import { Search, Filter, X } from 'lucide-react'
import { STATUS } from '../utils/format'

/**
 * Barra de filtros da listagem.
 * @param {string}   busca           - termo digitado para buscar por cliente
 * @param {function} aoBuscar        - atualiza o termo de busca
 * @param {string}   status          - status selecionado ('' = todos)
 * @param {function} aoFiltrarStatus - atualiza o status
 * @param {function} aoLimpar        - limpa todos os filtros
 */
export default function FilterBar({
  busca,
  aoBuscar,
  status,
  aoFiltrarStatus,
  aoLimpar,
}) {
  const temFiltro = busca || status

  return (
    <section className="filtros">
      {/* Busca por cliente (campo de texto, filtra em tempo real) */}
      <div className="campo campo--inline campo--busca">
        <label htmlFor="busca">Buscar por cliente</label>
        <div className="busca-wrap">
          <Search size={16} className="busca-icone" />
          <input
            id="busca"
            type="text"
            placeholder="Digite o nome do cliente…"
            value={busca}
            onChange={(e) => aoBuscar(e.target.value)}
          />
        </div>
      </div>

      {/* Filtro por status (select, filtra na API) */}
      <div className="campo campo--inline">
        <label htmlFor="f-status">
          <Filter size={13} /> Status
        </label>
        <select
          id="f-status"
          value={status}
          onChange={(e) => aoFiltrarStatus(e.target.value)}
        >
          <option value="">Todos os status</option>
          {STATUS.map((s) => (
            <option key={s.valor} value={s.valor}>
              {s.rotulo}
            </option>
          ))}
        </select>
      </div>

      {temFiltro && (
        <button className="btn btn--ghost btn--sm" onClick={aoLimpar}>
          <X size={15} />
          Limpar
        </button>
      )}
    </section>
  )
}
