'use client'

export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <section role="alert" className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="font-semibold">No se pudo mostrar esta pantalla</h2>
      <p className="my-3 text-sm">Si acabas de registrar una operación, verifica su estado antes de repetirla.</p>
      <button className="rounded bg-navy-500 px-4 py-2 text-white" onClick={reset}>Reintentar</button>
    </section>
  )
}
