import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/usuarios', label: 'Usuarios' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/tareas', label: 'Tareas' },
]

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-bold text-violet-600 text-xl">⚡ TaskFlow</span>
          <nav className="flex gap-1">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-violet-100 text-violet-700' : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-white border-t py-4 text-center text-sm text-gray-400">
        <span className="font-semibold text-violet-500">TaskFlow</span> — Stack: React · TypeScript · Node.js · PostgreSQL
      </footer>
    </div>
  )
}
