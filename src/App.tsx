import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Usuarios from './pages/Usuarios'
import Proyectos from './pages/Proyectos'
import Tareas from './pages/Tareas'

function NotFound() {
  return (
    <div className="text-center py-24">
      <p className="text-6xl mb-4">404</p>
      <p className="text-gray-500 text-lg">Página no encontrada</p>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="usuarios" element={<Usuarios />} />
        <Route path="proyectos" element={<Proyectos />} />
        <Route path="tareas" element={<Tareas />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
