export interface Usuario {
  id: number
  nombre: string
  email: string
  creadoEn: string
}

export interface Proyecto {
  id: number
  nombre: string
  descripcion: string
  usuarioId: number
  creadoEn: string
  usuario?: Usuario
}

export type EstadoTarea = 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADA'

export interface Tarea {
  id: number
  titulo: string
  descripcion: string
  estado: EstadoTarea
  proyectoId: number
  usuarioId: number | null
  creadoEn: string
  proyecto?: { id: number; nombre: string }
  usuario?: { id: number; nombre: string } | null
}
