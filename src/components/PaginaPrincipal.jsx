export default function PaginaPrincipal() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-seccion">
      <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
        {/* Columna izquierda con el texto principal */}
        <div className="motion-safe:animate-entrada max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700 dark:border-slate-700 dark:bg-carbono dark:text-slate-300">
            <span className="size-2 rounded-full bg-m-rojo" />
            Generación 2014 – 2020
          </div>

          <h1 className="font-display text-4xl leading-tight font-bold italic uppercase tracking-tight sm:text-5xl lg:text-6xl">
            La última era analógica del{' '}
            <span className="text-m-azul dark:text-m-celeste">
              seis en línea
            </span>
          </h1>

          <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            F80 M3, F82 M4 y F87 M2 Competition. Chasis ensanchados, tracción
            trasera pura y el bloque S55 biturbo que definió una generación
            entera de BMW M.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#modelos"
              className="inline-flex h-11 items-center rounded-lg bg-m-azul px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-m-azul/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-m-azul active:scale-95"
            >
              Explorar modelos
            </a>
            <a
              href="#motor"
              className="inline-flex h-11 items-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-asfalto transition hover:bg-slate-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-m-azul active:scale-95 dark:border-slate-700 dark:bg-carbono dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Ver motor S55
            </a>
          </div>
        </div>

        {/* Columna derecha con el panel de telemetría */}
        <aside className="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-md lg:max-w-sm dark:border-slate-800 dark:bg-carbono">
          <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
            <span className="font-display text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Ficha · Bloque S55B30
            </span>
            <span className="flex gap-0.5" aria-hidden="true">
              <span className="h-3 w-1 -skew-x-12 bg-m-celeste" />
              <span className="h-3 w-1 -skew-x-12 bg-m-azul" />
              <span className="h-3 w-1 -skew-x-12 bg-m-rojo" />
            </span>
          </div>

          <dl className="space-y-4">
            <div className="flex items-baseline justify-between">
              <dt className="text-sm text-slate-600 dark:text-slate-400">
                Arquitectura
              </dt>
              <dd className="font-display text-lg font-bold">
                3.0L I6 Biturbo
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-sm text-slate-600 dark:text-slate-400">
                Potencia
              </dt>
              <dd className="font-display text-lg font-bold text-m-rojo">
                410 – 450 CV
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-sm text-slate-600 dark:text-slate-400">
                0 a 100 km/h
              </dt>
              <dd className="font-display text-lg font-bold">4,0 s (DKG)</dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-sm text-slate-600 dark:text-slate-400">
                Tracción
              </dt>
              <dd className="font-display text-lg font-bold">Trasera (RWD)</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}