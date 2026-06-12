import axios from 'axios'

// Instância central do axios apontando para a API REST mock (json-server).
// Trocar a baseURL aqui caso a API rode em outra porta/endereço.
const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
})

/**
 * Lista campanhas da API.
 * O filtro de status é enviado como query param, então o próprio json-server
 * faz a filtragem no servidor (ex.: GET /campanhas?status=ativa).
 * A busca por cliente é feita no front, em tempo real (ver Listagem.jsx).
 *
 * @param {{ status?: string }} filtros
 * @returns {Promise<Array>} lista de campanhas
 */
export async function listarCampanhas(filtros = {}) {
  const params = {}
  if (filtros.status) params.status = filtros.status

  const { data } = await api.get('/campanhas', { params })
  return data
}

// Busca uma única campanha pelo id (GET /campanhas/:id). Usado na edição.
export async function obterCampanha(id) {
  const { data } = await api.get(`/campanhas/${id}`)
  return data
}

// Cria uma nova campanha (POST /campanhas).
export async function criarCampanha(campanha) {
  const { data } = await api.post('/campanhas', campanha)
  return data
}

// Atualiza uma campanha por completo (PUT /campanhas/:id).
// Usado tanto na tela de edição quanto para alternar o status na listagem.
export async function editarCampanha(id, campanha) {
  const { data } = await api.put(`/campanhas/${id}`, campanha)
  return data
}

// Remove uma campanha (DELETE /campanhas/:id).
export async function removerCampanha(id) {
  await api.delete(`/campanhas/${id}`)
}

export default api
