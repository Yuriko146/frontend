import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Usuario } from '../interfaces'
import { getUsuarios, createUsuario, deleteUsuario } from '../services'
import { Badge as _B, EmptyState, Loading, ErrorMsg, Modal, Confirm } from '../components/ui'

type FormData = { nombre: string; email: string; password: string }

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [confirmId, setConfirmId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>()

  const load = async () => {
    try {
      setLoading(true); setError('')
      setUsuarios(await getUsuarios())
    } catch (e: any) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const onSubmit = async (data: FormData) => {
    try {
      setSaving(true); setError('')
      await createUsuario(data)
      reset(); setShowModal(false); load()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!confirmId) return
    try { await deleteUsuario(confirmId); setConfirmId(null); load() }
    catch (e: any) { setError(e.message) }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">👤 Usuarios</h1>
        <button onClick={() => setShowModal(true)}
          className="bg-violet-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-violet-700 transition">
          + Nuevo usuario
        </button>
      </div>

      {error && <ErrorMsg msg={error} />}
      {loading ? <Loading /> : usuarios.length === 0 ? <EmptyState mensaje="No hay usuarios registrados." /> : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                {['ID', 'Nombre', 'Email', 'Fecha de registro', 'Acciones'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {usuarios.map(u => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-400">#{u.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{u.nombre}</td>
                  <td className="px-4 py-3 text-gray-600">{u.email}</td>
                  <td className="px-4 py-3 text-gray-500">{new Date(u.creadoEn).toLocaleDateString('es')}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setConfirmId(u.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-semibold">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title="Nuevo Usuario" onClose={() => { setShowModal(false); reset(); setError('') }}>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Nombre</label>
              <input {...register('nombre', { required: 'Requerido', minLength: { value: 2, message: 'Mínimo 2 caracteres' } })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" placeholder="Nombre completo" />
              {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input {...register('email', { required: 'Requerido', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Email inválido' } })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" placeholder="correo@ejemplo.com" />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input type="password" {...register('password', { required: 'Requerido', minLength: { value: 6, message: 'Mínimo 6 caracteres' } })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" placeholder="••••••" />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>
            {error && <ErrorMsg msg={error} />}
            <button type="submit" disabled={saving}
              className="bg-violet-600 text-white py-2 rounded-xl font-semibold hover:bg-violet-700 disabled:opacity-50 transition">
              {saving ? 'Guardando...' : 'Crear usuario'}
            </button>
          </form>
        </Modal>
      )}

      {confirmId && (
        <Confirm
          mensaje="¿Eliminar este usuario? También se eliminarán sus proyectos y tareas."
          onConfirm={handleDelete}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  )
}
