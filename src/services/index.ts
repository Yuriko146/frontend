import api from '../api/axios'
import { Usuario, Proyecto, Tarea } from '../interfaces'

// --- USUARIOS ---
export const getUsuarios = () => api.get<Usuario[]>('/usuarios').then(r => r.data)
export const createUsuario = (data: Omit<Usuario, 'id' | 'creadoEn'> & { password: string }) =>
  api.post<Usuario>('/usuarios', data).then(r => r.data)
export const deleteUsuario = (id: number) => api.delete(`/usuarios/${id}`)

// --- PROYECTOS ---
export const getProyectos = () => api.get<Proyecto[]>('/proyectos').then(r => r.data)
export const createProyecto = (data: { nombre: string; descripcion: string; usuarioId: number }) =>
  api.post<Proyecto>('/proyectos', data).then(r => r.data)
export const deleteProyecto = (id: number) => api.delete(`/proyectos/${id}`)

// --- TAREAS ---
export const getTareas = (params?: { proyectoId?: number; estado?: string }) =>
  api.get<Tarea[]>('/tareas', { params }).then(r => r.data)
export const createTarea = (data: {
  titulo: string; descripcion: string; proyectoId: number; usuarioId?: number | null; estado?: string
}) => api.post<Tarea>('/tareas', data).then(r => r.data)
export const updateTareaEstado = (id: number, estado: string) =>
  api.put<Tarea>(`/tareas/${id}`, { estado }).then(r => r.data)
export const deleteTarea = (id: number) => api.delete(`/tareas/${id}`)
