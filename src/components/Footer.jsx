export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:px-6 dark:text-slate-300">
      <div className="flex items-center gap-3">
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="h-4 w-1 -skew-x-12 bg-m-celeste" />
          <span className="h-4 w-1 -skew-x-12 bg-m-azul" />
          <span className="h-4 w-1 -skew-x-12 bg-m-rojo" />
        </span>
        <span className="font-display font-bold uppercase text-asfalto dark:text-slate-100">
          M · F-Series
        </span>
      </div>

      <p>Tailwind</p>
    </footer>
  )
}