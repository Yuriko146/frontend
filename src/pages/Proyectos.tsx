import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Proyecto, Usuario } from '../interfaces'
import { getProyectos, createProyecto, deleteProyecto, getUsuarios } from '../services'
import { EmptyState, Loading, ErrorMsg, Modal, Confirm } from '../components/ui'

type FormData = { nombre: string; descripcion: string; usuarioId: number }

export default function Proyectos() {
  const [proyectos, setProyectos] = useState<Proyecto[]>([])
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
      const [p, u] = await Promise.all([getProyectos(), getUsuarios()])
      setProyectos(p); setUsuarios(u)
    } catch (e: any) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const onSubmit = async (data: FormData) => {
    try {
      setSaving(true); setError('')
      await createProyecto({ ...data, usuarioId: Number(data.usuarioId) })
      reset(); setShowModal(false); load()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!confirmId) return
    try { await deleteProyecto(confirmId); setConfirmId(null); load() }
    catch (e: any) { setError(e.message) }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📁 Proyectos</h1>
        <button onClick={() => setShowModal(true)}
          className="bg-violet-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-violet-700 transition">
          + Nuevo proyecto
        </button>
      </div>

      {error && <ErrorMsg msg={error} />}
      {loading ? <Loading /> : proyectos.length === 0 ? <EmptyState mensaje="No hay proyectos registrados." /> : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                {['ID', 'Nombre', 'Descripción', 'Responsable', 'Fecha', 'Acciones'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {proyectos.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-400">#{p.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{p.nombre}</td>
                  <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{p.descripcion}</td>
                  <td className="px-4 py-3 text-gray-600">{p.usuario?.nombre || '-'}</td>
                  <td className="px-4 py-3 text-gray-500">{new Date(p.creadoEn).toLocaleDateString('es')}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setConfirmId(p.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-semibold">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title="Nuevo Proyecto" onClose={() => { setShowModal(false); reset(); setError('') }}>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Nombre</label>
              <input {...register('nombre', { required: 'Requerido', minLength: { value: 3, message: 'Mínimo 3 caracteres' } })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" placeholder="Nombre del proyecto" />
              {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Descripción</label>
              <textarea {...register('descripcion', { required: 'Requerido' })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none" rows={3} placeholder="Describe el proyecto..." />
              {errors.descripcion && <p className="text-red-500 text-xs mt-1">{errors.descripcion.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Responsable</label>
              <select {...register('usuarioId', { required: 'Selecciona un usuario' })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400">
                <option value="">-- Selecciona un usuario --</option>
                {usuarios.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
              </select>
              {errors.usuarioId && <p className="text-red-500 text-xs mt-1">{errors.usuarioId.message}</p>}
            </div>
            {error && <ErrorMsg msg={error} />}
            <button type="submit" disabled={saving}
              className="bg-violet-600 text-white py-2 rounded-xl font-semibold hover:bg-violet-700 disabled:opacity-50 transition">
              {saving ? 'Guardando...' : 'Crear proyecto'}
            </button>
          </form>
        </Modal>
      )}

      {confirmId && (
        <Confirm
          mensaje="¿Eliminar este proyecto? También se eliminarán todas sus tareas."
          onConfirm={handleDelete}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  )
}
