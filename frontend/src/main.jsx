import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Carga from './componentes/carga/carga.jsx'
import Dashboard from './paginas/dashboard/dashboard.jsx'
import Menu from './paginas/principal/Menu.jsx'
import './estilos/base.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <Carga />
    </BrowserRouter>
  </StrictMode>,
)
