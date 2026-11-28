export default function Boton({
  children,
  variante = 'primario',
  className = '',
  ...props
}) {
  const base =
    'inline-flex h-11 cursor-pointer items-center justify-center rounded-lg px-5 text-sm font-semibold transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-m-azul active:scale-95 disabled:cursor-not-allowed disabled:opacity-50'

  const variantes = {
    primario: 'bg-m-azul text-white shadow-sm hover:bg-m-azul/90',
    secundario:
      'border border-slate-300 bg-white text-asfalto hover:bg-slate-100 dark:border-slate-700 dark:bg-carbono dark:text-slate-100 dark:hover:bg-slate-800',
  }

  return (
    <button
      type="button"
      className={`${base} ${variantes[variante]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}