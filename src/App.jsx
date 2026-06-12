import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Listagem from './pages/Listagem'
import Cadastro from './pages/Cadastro'
import Editar from './pages/Editar'

// Estrutura geral: sidebar fixa + área de conteúdo com as rotas.
export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="conteudo">
        <div className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/campanhas" element={<Listagem />} />
            <Route path="/nova" element={<Cadastro />} />
            <Route path="/editar/:id" element={<Editar />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
