// Funções utilitárias de formatação usadas em toda a aplicação.

// Formata um número como moeda brasileira (R$ 1.234,56).
export function formatarMoeda(valor) {
  const numero = Number(valor) || 0
  return numero.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

// Converte uma data no formato "YYYY-MM-DD" para "DD/MM/AAAA".
// Fazemos o split manual para evitar problemas de fuso horário
// (que ocorrem ao passar a string direto para new Date()).
export function formatarData(dataISO) {
  if (!dataISO) return '—'
  const [ano, mes, dia] = dataISO.split('-')
  if (!ano || !mes || !dia) return dataISO
  return `${dia}/${mes}/${ano}`
}

// Status possíveis de uma campanha (fonte única da verdade).
export const STATUS = [
  { valor: 'ativa', rotulo: 'Ativa' },
  { valor: 'pausada', rotulo: 'Pausada' },
  { valor: 'encerrada', rotulo: 'Encerrada' },
]

// Plataformas de mídia disponíveis no cadastro.
export const PLATAFORMAS = ['Meta Ads', 'Google Ads', 'LinkedIn Ads', 'TikTok Ads']

// Retorna o rótulo amigável de um status.
export function rotuloStatus(valor) {
  return STATUS.find((s) => s.valor === valor)?.rotulo ?? valor
}

// Calcula o CPL (Custo Por Lead) = Valor Gasto / Leads Gerados.
// Regra do trabalho: se não houver leads (0), exibe "-".
// Por padrão devolve já formatado em moeda; passe { formatado: false }
// para obter o número puro (usado em somatórios/cálculos).
export function calcularCPL(valorGasto, leadsGerados, { formatado = true } = {}) {
  const leads = Number(leadsGerados) || 0
  if (leads <= 0) return formatado ? '-' : null
  const cpl = (Number(valorGasto) || 0) / leads
  return formatado ? formatarMoeda(cpl) : cpl
}
