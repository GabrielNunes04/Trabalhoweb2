import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Megaphone,
  Activity,
  PauseCircle,
  Wallet,
  TrendingUp,
  Users,
  Target,
  PlusCircle,
} from 'lucide-react'
import { listarCampanhas } from '../services/api'
import { formatarMoeda, formatarData, calcularCPL } from '../utils/format'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import { Carregando, Erro } from '../components/Estados'

export default function Dashboard() {
  const [campanhas, setCampanhas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  async function carregar() {
    try {
      setCarregando(true)
      setErro(false)
      const dados = await listarCampanhas()
      setCampanhas(dados)
    } catch {
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  // Calcula todos os indicadores a partir da lista (memoizado).
  const m = useMemo(() => {
    const ativas = campanhas.filter((c) => c.status === 'ativa')
    const pausadas = campanhas.filter((c) => c.status === 'pausada')
    const encerradas = campanhas.filter((c) => c.status === 'encerrada')

    const soma = (lista, campo) =>
      lista.reduce((t, c) => t + (Number(c[campo]) || 0), 0)

    // Distribuição por plataforma (contagem).
    const porPlataforma = {}
    campanhas.forEach((c) => {
      porPlataforma[c.plataforma] = (porPlataforma[c.plataforma] || 0) + 1
    })

    // Orçamento ativo por cliente.
    const porCliente = {}
    ativas.forEach((c) => {
      porCliente[c.cliente] =
        (porCliente[c.cliente] || 0) + (Number(c.orcamentoDiario) || 0)
    })

    const recentes = [...campanhas]
      .sort((a, b) => b.dataInicio.localeCompare(a.dataInicio))
      .slice(0, 5)

    return {
      total: campanhas.length,
      ativas: ativas.length,
      pausadas: pausadas.length,
      encerradas: encerradas.length,
      orcamentoTotal: soma(campanhas, 'orcamentoDiario'),
      orcamentoAtivo: soma(ativas, 'orcamentoDiario'),
      totalGasto: soma(campanhas, 'valorGasto'),
      totalLeads: soma(campanhas, 'leadsGerados'),
      porPlataforma: Object.entries(porPlataforma).sort((a, b) => b[1] - a[1]),
      porCliente: Object.entries(porCliente).sort((a, b) => b[1] - a[1]),
      recentes,
    }
  }, [campanhas])

  if (carregando) return <Carregando texto="Carregando dashboard…" />
  if (erro) return <Erro onTentar={carregar} />

  const maxPlataforma = Math.max(1, ...m.porPlataforma.map((p) => p[1]))
  const maxCliente = Math.max(1, ...m.porCliente.map((c) => c[1]))

  return (
    <>
      <PageHeader
        titulo="Dashboard"
        subtitulo="Visão geral das campanhas de tráfego pago."
        acao={
          <Link to="/nova" className="btn btn--primary">
            <PlusCircle size={18} />
            Nova campanha
          </Link>
        }
      />

      {/* Cartões principais (na ordem do AdManager) */}
      <section className="stat-grid">
        <StatCard
          icone={Megaphone}
          rotulo="Total de campanhas"
          valor={m.total}
          detalhe={`${m.porPlataforma.length} plataformas`}
          accent="slate"
        />
        <StatCard
          icone={Activity}
          rotulo="Campanhas ativas"
          valor={m.ativas}
          detalhe={`de ${m.total} no total`}
          accent="emerald"
        />
        <StatCard
          icone={PauseCircle}
          rotulo="Campanhas pausadas"
          valor={m.pausadas}
          detalhe={`${m.encerradas} encerradas`}
          accent="amber"
        />
        <StatCard
          icone={Wallet}
          rotulo="Orçamento total"
          valor={formatarMoeda(m.orcamentoTotal)}
          detalhe={`${formatarMoeda(m.orcamentoAtivo)} em ativas`}
          accent="indigo"
        />
      </section>

      {/* Performance (usa valor gasto e leads gerados) */}
      <section className="card">
        <h2 className="card-title">Performance geral</h2>
        <div className="perf-grid">
          <div className="perf-item">
            <span className="perf-icon">
              <TrendingUp size={18} />
            </span>
            <div>
              <p className="perf-label">Total investido</p>
              <p className="perf-valor mono">{formatarMoeda(m.totalGasto)}</p>
            </div>
          </div>
          <div className="perf-item">
            <span className="perf-icon">
              <Users size={18} />
            </span>
            <div>
              <p className="perf-label">Leads gerados</p>
              <p className="perf-valor mono">{m.totalLeads}</p>
            </div>
          </div>
          <div className="perf-item">
            <span className="perf-icon">
              <Target size={18} />
            </span>
            <div>
              <p className="perf-label">CPL geral</p>
              <p className="perf-valor mono">
                {calcularCPL(m.totalGasto, m.totalLeads)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Distribuições */}
      <div className="dash-cols">
        <section className="card">
          <h2 className="card-title">Campanhas por plataforma</h2>
          {m.porPlataforma.length === 0 ? (
            <p className="muted">Sem dados.</p>
          ) : (
            <ul className="bar-list">
              {m.porPlataforma.map(([plataforma, qtd]) => (
                <li key={plataforma}>
                  <div className="bar-head">
                    <span>{plataforma}</span>
                    <span className="mono">{qtd}</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${(qtd / maxPlataforma) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <h2 className="card-title">Orçamento ativo por cliente</h2>
          {m.porCliente.length === 0 ? (
            <p className="muted">Nenhuma campanha ativa no momento.</p>
          ) : (
            <ul className="bar-list">
              {m.porCliente.map(([cliente, valor]) => (
                <li key={cliente}>
                  <div className="bar-head">
                    <span>{cliente}</span>
                    <span className="mono">{formatarMoeda(valor)}</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill bar-fill--alt"
                      style={{ width: `${(valor / maxCliente) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Campanhas mais recentes */}
      <section className="card">
        <div className="card-head-row">
          <h2 className="card-title">Mais recentes</h2>
          <Link to="/campanhas" className="link-mais">
            Ver todas
          </Link>
        </div>
        <ul className="recentes">
          {m.recentes.map((c) => (
            <li key={c.id} className="recente-item">
              <div className="recente-info">
                <span className="recente-nome">{c.nome}</span>
                <span className="recente-meta">
                  {c.cliente} · {c.plataforma} · início {formatarData(c.dataInicio)}
                </span>
              </div>
              <div className="recente-dir">
                <span className="mono recente-valor">
                  {formatarMoeda(c.orcamentoDiario)}/dia
                </span>
                <StatusBadge status={c.status} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
