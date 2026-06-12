import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { obterCampanha, editarCampanha } from '../services/api'
import PageHeader from '../components/PageHeader'
import CampanhaForm from '../components/CampanhaForm'
import { Carregando, Erro } from '../components/Estados'

export default function Editar() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [campanha, setCampanha] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erroCarregar, setErroCarregar] = useState(false)

  const [salvando, setSalvando] = useState(false)
  const [erroApi, setErroApi] = useState('')
  const [sucesso, setSucesso] = useState(false)

  // Busca os dados atuais da campanha para preencher o formulário.
  async function carregar() {
    try {
      setCarregando(true)
      setErroCarregar(false)
      const dados = await obterCampanha(id)
      setCampanha(dados)
    } catch {
      setErroCarregar(true)
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  // Salva as alterações substituindo o recurso (PUT).
  async function salvar(dados) {
    setErroApi('')
    try {
      setSalvando(true)
      await editarCampanha(id, dados)
      setSucesso(true)
      setTimeout(() => navigate('/campanhas'), 900)
    } catch {
      setErroApi(
        'Não foi possível salvar. Verifique se a API está rodando em http://localhost:3001.',
      )
    } finally {
      setSalvando(false)
    }
  }

  if (carregando) return <Carregando texto="Carregando campanha…" />
  if (erroCarregar)
    return <Erro texto="Campanha não encontrada." onTentar={carregar} />

  if (sucesso) {
    return (
      <div className="estado estado--ok">
        <CheckCircle2 size={32} />
        <p>Alterações salvas com sucesso!</p>
        <p className="muted">Redirecionando para a listagem…</p>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        titulo="Editar campanha"
        subtitulo={campanha?.nome}
        acao={
          <Link to="/campanhas" className="btn btn--ghost">
            <ArrowLeft size={18} />
            Voltar
          </Link>
        }
      />

      <CampanhaForm
        valoresIniciais={campanha}
        aoSalvar={salvar}
        salvando={salvando}
        erroApi={erroApi}
        textoBotao="Salvar alterações"
        acaoSecundaria={
          <Link to="/campanhas" className="btn btn--ghost">
            Cancelar
          </Link>
        }
      />
    </>
  )
}
