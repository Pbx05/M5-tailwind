const CLAVES = [
    {
    titulo: 'Bloque cerrado S55B30',
    texto:
      'Seis cilindros en línea de 3.0 litros con dos turbos mono-scroll, cigüeñal forjado y corte a 7.600 rpm.',
  },
  {
    titulo: 'Techo y cardán en CFRP',
    texto:
      'Plástico reforzado con fibra de carbono para reducir peso en las zonas altas y mejorar la agilidad en curva.',
  },
  {
    titulo: 'Cambio manual o DKG',
    texto:
      'Disponible con caja manual de 6 velocidades o doble embrague M-DKG de 7 marchas con ajustes de rapidez.',
  },
  {
    titulo: 'Diferencial activo M',
    texto:
      'Reparto variable de par entre las ruedas traseras en milisegundos para maximizar la tracción al salir de curva.',
  },
]

export default function Tecnica() {
  return (
    <section
      id="motor"
      className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-carbono"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-seccion">
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-m-azul dark:text-m-celeste">
            Ingeniería Motorsport
          </p>
          <h2 className="font-display text-3xl font-bold italic uppercase sm:text-4xl">
            Por qué sigue siendo referencia
          </h2>
        </div>

        {/* Grid 1 columna en móvil y 2 en tablet/escritorio */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CLAVES.map((item) => (
            <div
              key={item.titulo}
              className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-asfalto"
            >
              <h3 className="mb-2 font-display text-xl font-bold uppercase">
                {item.titulo}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.texto}
              </p>
            </div>
          ))}
        </div>

        {/* Bloque final #legado */}
        <div
          id="legado"
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl bg-asfalto p-8 text-slate-100 md:flex-row md:items-center dark:border dark:border-slate-800"
        >
          <div className="max-w-xl space-y-2">
            <h3 className="font-display text-2xl font-bold italic uppercase">
              El legado de la generación F
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Antes de las parrillas gigantes y la tracción total M xDrive, los
              F80, F82 y F87 cerraron una etapa irrepetible en la historia de
              BMW M.
            </p>
          </div>
          <a
            href="#modelos"
            className="inline-flex h-11 shrink-0 items-center rounded-lg bg-m-rojo px-6 text-sm font-semibold text-white transition hover:bg-m-rojo/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white active:scale-95"
          >
            Volver a modelos
          </a>
        </div>
      </div>
    </section>
  )
}