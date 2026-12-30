import './stymenu.css'

const secciones = [
  { titulo: 'Menú', icono: 'menu'},
  { titulo: 'Reservas', icono: 'calendario', link: '/reservas' },
  { titulo: 'Mesas', icono: 'mesas', link: '/mesas' },
  { titulo: 'Cuentas', icono: 'pedidos', link: '/cuentas' },

]

function Icono({ nombre }) {
  const iconos = {
    menu: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    calendario: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18" /></>,
    mesas: <><path d="M4 8h16M7 8v12M17 8v12M4 5h16" /></>,
    pedidos: <><path d="M6 3h12v18l-6-4-6 4z" /><path d="M9 8h6M9 11h6" /></>,
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {iconos[nombre]}
    </svg>
  )
}

export default function Menu() {
  return (
    <main className="restau">
      <aside className="restau-sidebar">
        <a className="restau-logo" href="/" aria-label="Sekora, inicio">SEK<span>\</span>ORA</a>
        <nav className="restau-nav" aria-label="Navegación principal">
          {secciones.map(({ titulo, icono, activa }) => (
            <button className={`restau-nav-item${activa ? ' activa' : ''}`} key={titulo} type="button" aria-current={activa ? 'page' : undefined}>
              <Icono nombre={icono} />
              {titulo}
            </button>
          ))}
        </nav>
      </aside>
    </main>
  )
}

