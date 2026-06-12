import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { criarCampanha } from '../services/api'
import PageHeader from '../components/PageHeader'
import CampanhaForm from '../components/CampanhaForm'

export default function Cadastro() {
  const navigate = useNavigate()
  const [salvando, setSalvando] = useState(false)
  const [sucesso, setSucesso] = useState(false)
  const [erroApi, setErroApi] = useState('')

  // Recebe os dados já validados/normalizados do formulário e cria via POST.
  async function salvar(dados) {
    setErroApi('')
    try {
      setSalvando(true)
      await criarCampanha(dados)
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

  if (sucesso) {
    return (
      <div className="estado estado--ok">
        <CheckCircle2 size={32} />
        <p>Campanha cadastrada com sucesso!</p>
        <p className="muted">Redirecionando para a listagem…</p>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        titulo="Nova campanha"
        subtitulo="Preencha os dados para cadastrar uma campanha."
        acao={
          <Link to="/campanhas" className="btn btn--ghost">
            <ArrowLeft size={18} />
            Voltar
          </Link>
        }
      />

      <CampanhaForm
        aoSalvar={salvar}
        salvando={salvando}
        erroApi={erroApi}
        textoBotao="Salvar campanha"
        acaoSecundaria={
          <Link to="/campanhas" className="btn btn--ghost">
            Cancelar
          </Link>
        }
      />
    </>
  )
}
