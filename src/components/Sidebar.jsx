import { NavLink } from 'react-router-dom'
import { LayoutDashboard, List, PlusCircle, Radio } from 'lucide-react'

// Barra lateral de navegação. Usa NavLink para destacar a rota ativa.
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">
          <Radio size={18} strokeWidth={2.5} />
        </span>
        <span className="brand-text">
          Campanhas<span className="brand-dot">.</span>
        </span>
      </div>

      <nav className="nav">
        <p className="nav-label">Navegação</p>
        <NavLink to="/" end className="nav-link">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/campanhas" className="nav-link">
          <List size={18} />
          <span>Campanhas</span>
        </NavLink>
        <NavLink to="/nova" className="nav-link">
          <PlusCircle size={18} />
          <span>Nova campanha</span>
        </NavLink>
      </nav>

      <div className="sidebar-foot">
        <p className="foot-title">Painel de tráfego</p>
        <p className="foot-sub">Dados via API REST (json-server)</p>
      </div>
    </aside>
  )
}
