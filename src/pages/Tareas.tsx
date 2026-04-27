import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Tarea, Proyecto, Usuario } from '../interfaces'
import { getTareas, createTarea, updateTareaEstado, deleteTarea, getProyectos, getUsuarios } from '../services'
import { Badge, EmptyState, Loading, ErrorMsg, Modal, Confirm } from '../components/ui'

type FormData = { titulo: string; descripcion: string; proyectoId: number; usuarioId?: number }

export default function Tareas() {
  const [tareas, setTareas] = useState<Tarea[]>([])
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
      const [t, p, u] = await Promise.all([getTareas(), getProyectos(), getUsuarios()])
      setTareas(t); setProyectos(p); setUsuarios(u)
    } catch (e: any) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const onSubmit = async (data: FormData) => {
    try {
      setSaving(true); setError('')
      await createTarea({
        ...data,
        proyectoId: Number(data.proyectoId),
        usuarioId: data.usuarioId ? Number(data.usuarioId) : null
      })
      reset(); setShowModal(false); load()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleEstado = async (id: number, estado: string) => {
    try { await updateTareaEstado(id, estado); load() }
    catch (e: any) { setError(e.message) }
  }

  const handleDelete = async () => {
    if (!confirmId) return
    try { await deleteTarea(confirmId); setConfirmId(null); load() }
    catch (e: any) { setError(e.message) }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">✅ Tareas</h1>
        <button onClick={() => setShowModal(true)}
          className="bg-violet-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-violet-700 transition">
          + Nueva tarea
        </button>
      </div>

      {error && <ErrorMsg msg={error} />}
      {loading ? <Loading /> : tareas.length === 0 ? <EmptyState mensaje="No hay tareas registradas." /> : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                {['ID', 'Título', 'Estado', 'Proyecto', 'Asignado a', 'Fecha', 'Acciones'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tareas.map(t => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-400">#{t.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{t.titulo}</td>
                  <td className="px-4 py-3">
                    <select value={t.estado} onChange={e => handleEstado(t.id, e.target.value)}
                      className="border border-gray-200 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-violet-400">
                      <option value="PENDIENTE">Pendiente</option>
                      <option value="EN_PROGRESO">En progreso</option>
                      <option value="COMPLETADA">Completada</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{t.proyecto?.nombre || '-'}</td>
                  <td className="px-4 py-3 text-gray-600">{t.usuario?.nombre || <span className="text-gray-300">Sin asignar</span>}</td>
                  <td className="px-4 py-3 text-gray-500">{new Date(t.creadoEn).toLocaleDateString('es')}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setConfirmId(t.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-semibold">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title="Nueva Tarea" onClose={() => { setShowModal(false); reset(); setError('') }}>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Título</label>
              <input {...register('titulo', { required: 'Requerido', minLength: { value: 3, message: 'Mínimo 3 caracteres' } })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" placeholder="Título de la tarea" />
              {errors.titulo && <p className="text-red-500 text-xs mt-1">{errors.titulo.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Descripción</label>
              <textarea {...register('descripcion', { required: 'Requerido' })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none" rows={3} placeholder="Descripción breve de la tarea..." />
              {errors.descripcion && <p className="text-red-500 text-xs mt-1">{errors.descripcion.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Proyecto <span className="text-red-400">*</span></label>
              <select {...register('proyectoId', { required: 'Selecciona un proyecto' })}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400">
                <option value="">-- Selecciona un proyecto --</option>
                {proyectos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
              </select>
              {errors.proyectoId && <p className="text-red-500 text-xs mt-1">{errors.proyectoId.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Asignar a <span className="text-gray-400 text-xs">(opcional)</span></label>
              <select {...register('usuarioId')}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400">
                <option value="">-- Sin asignar --</option>
                {usuarios.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
              </select>
            </div>
            {error && <ErrorMsg msg={error} />}
            <button type="submit" disabled={saving}
              className="bg-violet-600 text-white py-2 rounded-xl font-semibold hover:bg-violet-700 disabled:opacity-50 transition">
              {saving ? 'Guardando...' : 'Crear tarea'}
            </button>
          </form>
        </Modal>
      )}

      {confirmId && (
        <Confirm
          mensaje="¿Eliminar esta tarea? Esta acción no se puede deshacer."
          onConfirm={handleDelete}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  )
}
