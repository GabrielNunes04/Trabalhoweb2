import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { PLATAFORMAS, STATUS } from '../utils/format'

// Monta o estado inicial do formulário a partir de uma campanha existente
// (na edição) ou com valores padrão (no cadastro). Tudo vira string porque
// são inputs controlados.
function estadoInicial(valores = {}) {
  return {
    nome: valores.nome ?? '',
    cliente: valores.cliente ?? '',
    plataforma: valores.plataforma ?? '',
    orcamentoDiario: valores.orcamentoDiario?.toString() ?? '',
    dataInicio: valores.dataInicio ?? '',
    status: valores.status ?? 'ativa',
    valorGasto: valores.valorGasto?.toString() ?? '0',
    leadsGerados: valores.leadsGerados?.toString() ?? '0',
  }
}

/**
 * Formulário de campanha reutilizado no Cadastro e na Edição.
 * @param {object}   valoresIniciais - dados para preencher (vazio = cadastro novo)
 * @param {function} aoSalvar        - callback async que recebe os dados já normalizados
 * @param {boolean}  salvando        - desabilita o botão enquanto salva
 * @param {string}   erroApi         - mensagem de erro vinda da API
 * @param {string}   textoBotao      - rótulo do botão de envio
 * @param {ReactNode} acaoSecundaria - botão/link de cancelar
 */
export default function CampanhaForm({
  valoresIniciais,
  aoSalvar,
  salvando = false,
  erroApi = '',
  textoBotao = 'Salvar campanha',
  acaoSecundaria,
}) {
  const [form, setForm] = useState(() => estadoInicial(valoresIniciais))
  const [erros, setErros] = useState({})

  // Quando os valores iniciais chegam (edição busca a campanha de forma assíncrona),
  // repovoa o formulário.
  useEffect(() => {
    if (valoresIniciais) setForm(estadoInicial(valoresIniciais))
  }, [valoresIniciais])

  function aoMudar(e) {
    const { name, value } = e.target
    setForm((atual) => ({ ...atual, [name]: value }))
    setErros((atual) => ({ ...atual, [name]: undefined }))
  }

  function validar() {
    const novos = {}
    if (!form.nome.trim()) novos.nome = 'Informe o nome da campanha.'
    if (!form.cliente.trim()) novos.cliente = 'Informe o cliente.'
    if (!form.plataforma) novos.plataforma = 'Selecione a plataforma.'
    if (!form.dataInicio) novos.dataInicio = 'Informe a data de início.'
    if (form.orcamentoDiario === '' || Number(form.orcamentoDiario) <= 0) {
      novos.orcamentoDiario = 'O orçamento deve ser maior que zero.'
    }
    if (Number(form.valorGasto) < 0) {
      novos.valorGasto = 'O valor gasto não pode ser negativo.'
    }
    if (Number(form.leadsGerados) < 0) {
      novos.leadsGerados = 'Os leads não podem ser negativos.'
    }
    setErros(novos)
    return Object.keys(novos).length === 0
  }

  function aoEnviar(e) {
    e.preventDefault()
    if (!validar()) return
    // Normaliza os tipos antes de mandar para a API.
    aoSalvar({
      nome: form.nome.trim(),
      cliente: form.cliente.trim(),
      plataforma: form.plataforma,
      orcamentoDiario: Number(form.orcamentoDiario),
      dataInicio: form.dataInicio,
      status: form.status,
      valorGasto: Number(form.valorGasto) || 0,
      leadsGerados: parseInt(form.leadsGerados, 10) || 0,
    })
  }

  return (
    <form className="card form" onSubmit={aoEnviar} noValidate>
      {/* ---- Dados da campanha ---- */}
      <p className="form-secao-titulo">Dados da campanha</p>
      <div className="form-grid">
        <div className="campo campo--full">
          <label htmlFor="nome">Nome da campanha</label>
          <input
            id="nome"
            name="nome"
            type="text"
            placeholder="Ex.: Aula Experimental - Pilates"
            value={form.nome}
            onChange={aoMudar}
            className={erros.nome ? 'erro' : ''}
          />
          {erros.nome && <span className="campo-erro">{erros.nome}</span>}
        </div>

        <div className="campo">
          <label htmlFor="cliente">Cliente</label>
          <input
            id="cliente"
            name="cliente"
            type="text"
            placeholder="Ex.: Rebellion Academia"
            value={form.cliente}
            onChange={aoMudar}
            className={erros.cliente ? 'erro' : ''}
          />
          {erros.cliente && <span className="campo-erro">{erros.cliente}</span>}
        </div>

        <div className="campo">
          <label htmlFor="plataforma">Plataforma</label>
          <select
            id="plataforma"
            name="plataforma"
            value={form.plataforma}
            onChange={aoMudar}
            className={erros.plataforma ? 'erro' : ''}
          >
            <option value="">Selecione…</option>
            {PLATAFORMAS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {erros.plataforma && (
            <span className="campo-erro">{erros.plataforma}</span>
          )}
        </div>

        <div className="campo">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={aoMudar}>
            {STATUS.map((s) => (
              <option key={s.valor} value={s.valor}>
                {s.rotulo}
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="dataInicio">Data de início</label>
          <input
            id="dataInicio"
            name="dataInicio"
            type="date"
            value={form.dataInicio}
            onChange={aoMudar}
            className={erros.dataInicio ? 'erro' : ''}
          />
          {erros.dataInicio && (
            <span className="campo-erro">{erros.dataInicio}</span>
          )}
        </div>
      </div>

      {/* ---- Orçamento e performance ---- */}
      <p className="form-secao-titulo">Orçamento e performance</p>
      <div className="form-grid-3">
        <div className="campo">
          <label htmlFor="orcamentoDiario">Orçamento diário (R$)</label>
          <input
            id="orcamentoDiario"
            name="orcamentoDiario"
            type="number"
            min="0"
            step="0.01"
            placeholder="Ex.: 120"
            value={form.orcamentoDiario}
            onChange={aoMudar}
            className={erros.orcamentoDiario ? 'erro' : ''}
          />
          {erros.orcamentoDiario && (
            <span className="campo-erro">{erros.orcamentoDiario}</span>
          )}
        </div>

        <div className="campo">
          <label htmlFor="valorGasto">Valor gasto (R$)</label>
          <input
            id="valorGasto"
            name="valorGasto"
            type="number"
            min="0"
            step="0.01"
            placeholder="0"
            value={form.valorGasto}
            onChange={aoMudar}
            className={erros.valorGasto ? 'erro' : ''}
          />
          {erros.valorGasto && (
            <span className="campo-erro">{erros.valorGasto}</span>
          )}
        </div>

        <div className="campo">
          <label htmlFor="leadsGerados">Leads gerados</label>
          <input
            id="leadsGerados"
            name="leadsGerados"
            type="number"
            min="0"
            step="1"
            placeholder="0"
            value={form.leadsGerados}
            onChange={aoMudar}
            className={erros.leadsGerados ? 'erro' : ''}
          />
          {erros.leadsGerados && (
            <span className="campo-erro">{erros.leadsGerados}</span>
          )}
        </div>
      </div>

      {erroApi && <p className="alerta-api">{erroApi}</p>}

      <div className="form-acoes">
        <button type="submit" className="btn btn--primary" disabled={salvando}>
          <Save size={18} />
          {salvando ? 'Salvando…' : textoBotao}
        </button>
        {acaoSecundaria}
      </div>
    </form>
  )
}
