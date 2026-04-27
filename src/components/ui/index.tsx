// Badge de estado de tarea
export function Badge({ estado }: { estado: string }) {
  const styles: Record<string, string> = {
    PENDIENTE: 'bg-yellow-100 text-yellow-800',
    EN_PROGRESO: 'bg-blue-100 text-blue-800',
    COMPLETADA: 'bg-green-100 text-green-800',
  }
  const labels: Record<string, string> = {
    PENDIENTE: 'Pendiente',
    EN_PROGRESO: 'En progreso',
    COMPLETADA: 'Completada',
  }
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[estado] || 'bg-gray-100 text-gray-700'}`}>
      {labels[estado] || estado}
    </span>
  )
}

// Empty state
export function EmptyState({ mensaje }: { mensaje: string }) {
  return (
    <div className="text-center py-16 text-gray-400">
      <p className="text-4xl mb-2">📭</p>
      <p className="text-sm">{mensaje}</p>
    </div>
  )
}

// Loading spinner
export function Loading() {
  return (
    <div className="flex justify-center py-12">
      <div className="w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

// Error message
export function ErrorMsg({ msg }: { msg: string }) {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
      ⚠️ {msg}
    </div>
  )
}

// Modal wrapper
export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-bold text-gray-800 text-lg">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-2xl leading-none">&times;</button>
        </div>
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  )
}

// Confirm dialog
export function Confirm({ mensaje, onConfirm, onCancel }: { mensaje: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
        <p className="text-2xl mb-3">⚠️</p>
        <p className="text-gray-700 mb-6">{mensaje}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={onCancel} className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50">Cancelar</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">Eliminar</button>
        </div>
      </div>
    </div>
  )
}
