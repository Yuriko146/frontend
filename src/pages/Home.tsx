import { Link } from 'react-router-dom'

const modulos = [
  { to: '/usuarios', icon: '👤', title: 'Usuarios', desc: 'Gestiona los miembros del equipo.' },
  { to: '/proyectos', icon: '📁', title: 'Proyectos', desc: 'Organiza y administra proyectos.' },
  { to: '/tareas', icon: '✅', title: 'Tareas', desc: 'Crea y actualiza el estado de tareas.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-3xl p-10 text-white mb-10 text-center">
        <h1 className="text-4xl font-bold mb-3">⚡ TaskFlow</h1>
        <p className="text-violet-100 text-lg max-w-xl mx-auto">
          Plataforma web de gestión de proyectos. Organiza usuarios, proyectos y tareas en un solo lugar.
        </p>
        <div className="flex gap-3 justify-center mt-6">
          <Link to="/proyectos" className="bg-white text-violet-700 px-5 py-2 rounded-full font-semibold hover:bg-violet-50 transition">
            Ver Proyectos
          </Link>
          <Link to="/tareas" className="border border-white text-white px-5 py-2 rounded-full font-semibold hover:bg-white/10 transition">
            Ver Tareas
          </Link>
        </div>
      </div>

      {/* Módulos */}
      <h2 className="text-xl font-bold text-gray-700 mb-4">Acceso rápido</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {modulos.map(m => (
          <Link key={m.to} to={m.to}
            className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-violet-400 hover:shadow-md transition group">
            <div className="text-3xl mb-3">{m.icon}</div>
            <h3 className="font-bold text-gray-800 group-hover:text-violet-600">{m.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{m.desc}</p>
          </Link>
        ))}
      </div>

      {/* Características */}
      <h2 className="text-xl font-bold text-gray-700 mb-4">Características</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { icon: '🔗', t: 'Relaciones en cascada', d: 'Al eliminar un usuario se eliminan sus proyectos y tareas automáticamente.' },
          { icon: '🎨', t: 'Badges de estado', d: 'Pendiente (ámbar), En Progreso (azul), Completada (verde).' },
          { icon: '✅', t: 'Validaciones en tiempo real', d: 'Formularios validados con React Hook Form.' },
          { icon: '📄', t: 'API documentada', d: 'Swagger UI disponible en el backend para probar endpoints.' },
        ].map(f => (
          <div key={f.t} className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4">
            <span className="text-2xl">{f.icon}</span>
            <div>
              <h4 className="font-semibold text-gray-800">{f.t}</h4>
              <p className="text-sm text-gray-500 mt-1">{f.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
