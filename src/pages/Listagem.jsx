import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Pause, Play, Trash2, PlusCircle } from 'lucide-react'
import { listarCampanhas, editarCampanha, removerCampanha } from '../services/api'
import { formatarMoeda, formatarData, calcularCPL } from '../utils/format'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'
import FilterBar from '../components/FilterBar'
import { Carregando, Erro, Vazio } from '../components/Estados'

export default function Listagem() {
  const [campanhas, setCampanhas] = useState([])
  const [busca, setBusca] = useState('') // busca por cliente (client-side)
  const [filtroStatus, setFiltroStatus] = useState('') // filtro por status (API)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [processandoId, setProcessandoId] = useState(null)

  // Busca a lista na API; o status é filtrado no servidor via query param.
  async function carregar() {
    try {
      setCarregando(true)
      setErro(false)
      const dados = await listarCampanhas({ status: filtroStatus })
      setCampanhas(dados)
    } catch {
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }

  // Recarrega sempre que o filtro de status muda.
  useEffect(() => {
    carregar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroStatus])

  // Busca por cliente aplicada no front, em tempo real (sem nova requisição).
  const campanhasFiltradas = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return campanhas
    return campanhas.filter((c) => c.cliente.toLowerCase().includes(termo))
  }, [campanhas, busca])

  function limparFiltros() {
    setBusca('')
    setFiltroStatus('')
  }

  // Alterna o status via PUT (envia o recurso completo com o novo status).
  async function alternarStatus(campanha) {
    const novoStatus = campanha.status === 'ativa' ? 'pausada' : 'ativa'
    try {
      setProcessandoId(campanha.id)
      await editarCampanha(campanha.id, { ...campanha, status: novoStatus })
      await carregar()
    } catch {
      alert('Não foi possível atualizar o status da campanha.')
    } finally {
      setProcessandoId(null)
    }
  }

  async function excluir(campanha) {
    const ok = window.confirm(`Excluir a campanha "${campanha.nome}"?`)
    if (!ok) return
    try {
      setProcessandoId(campanha.id)
      await removerCampanha(campanha.id)
      await carregar()
    } catch {
      alert('Não foi possível excluir a campanha.')
    } finally {
      setProcessandoId(null)
    }
  }

  const temFiltro = busca || filtroStatus

  // Soma do orçamento diário dos itens exibidos (rodapé da tabela).
  const totalExibido = useMemo(
    () =>
      campanhasFiltradas.reduce((s, c) => s + (Number(c.orcamentoDiario) || 0), 0),
    [campanhasFiltradas],
  )

  return (
    <>
      <PageHeader
        titulo="Campanhas"
        subtitulo="Cadastro e gestão de todas as campanhas."
        acao={
          <Link to="/nova" className="btn btn--primary">
            <PlusCircle size={18} />
            Nova campanha
          </Link>
        }
      />

      <FilterBar
        busca={busca}
        aoBuscar={setBusca}
        status={filtroStatus}
        aoFiltrarStatus={setFiltroStatus}
        aoLimpar={limparFiltros}
      />

      {carregando ? (
        <Carregando texto="Carregando campanhas…" />
      ) : erro ? (
        <Erro onTentar={carregar} />
      ) : campanhasFiltradas.length === 0 ? (
        <Vazio
          texto={
            temFiltro
              ? 'Nenhuma campanha encontrada para esses filtros.'
              : 'Você ainda não cadastrou campanhas.'
          }
        >
          {temFiltro ? (
            <button className="btn btn--ghost" onClick={limparFiltros}>
              Limpar filtros
            </button>
          ) : (
            <Link to="/nova" className="btn btn--primary">
              <PlusCircle size={18} />
              Cadastrar a primeira
            </Link>
          )}
        </Vazio>
      ) : (
        <section className="card card--flush">
          <div className="tabela-info">
            <span className="mono">{campanhasFiltradas.length}</span> campanha(s) ·
            orçamento diário somado{' '}
            <span className="mono">{formatarMoeda(totalExibido)}</span>
          </div>

          <div className="tabela-scroll">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Campanha</th>
                  <th>Cliente</th>
                  <th>Plataforma</th>
                  <th className="th-num">Orçamento/dia</th>
                  <th className="th-num">Gasto</th>
                  <th className="th-num">Leads</th>
                  <th className="th-num">CPL</th>
                  <th>Início</th>
                  <th>Status</th>
                  <th className="th-acoes">Ações</th>
                </tr>
              </thead>
              <tbody>
                {campanhasFiltradas.map((c) => (
                  <tr key={c.id}>
                    <td className="td-nome">{c.nome}</td>
                    <td>{c.cliente}</td>
                    <td>
                      <span className="tag-plataforma">{c.plataforma}</span>
                    </td>
                    <td className="td-num mono">
                      {formatarMoeda(c.orcamentoDiario)}
                    </td>
                    <td className="td-num mono">{formatarMoeda(c.valorGasto)}</td>
                    <td className="td-num mono">{c.leadsGerados}</td>
                    <td className="td-num mono td-cpl">
                      {calcularCPL(c.valorGasto, c.leadsGerados)}
                    </td>
                    <td className="mono">{formatarData(c.dataInicio)}</td>
                    <td>
                      <StatusBadge status={c.status} />
                    </td>
                    <td>
                      <div className="acoes">
                        <Link
                          to={`/editar/${c.id}`}
                          className="btn-icone"
                          title="Editar"
                        >
                          <Pencil size={16} />
                        </Link>
                        <button
                          className="btn-icone"
                          title={c.status === 'ativa' ? 'Pausar' : 'Ativar'}
                          disabled={processandoId === c.id}
                          onClick={() => alternarStatus(c)}
                        >
                          {c.status === 'ativa' ? (
                            <Pause size={16} />
                          ) : (
                            <Play size={16} />
                          )}
                        </button>
                        <button
                          className="btn-icone btn-icone--perigo"
                          title="Excluir"
                          disabled={processandoId === c.id}
                          onClick={() => excluir(c)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  )
}
