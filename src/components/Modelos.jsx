import { useState } from 'react'
import Boton from './Boton'

const MODELOS = [
  {
    codigo: 'F80',
    nombre: 'BMW M3',
    carroceria: 'Berlina · 4 puertas',
    potencia: '431 CV',
    anios: '2014 – 2018',
    resumen:
      'Aletas traseras ensanchadas exclusivas, techo de fibra de carbono y el equilibrio perfecto entre circuito y uso diario.',
  },
  {
    codigo: 'F82',
    nombre: 'BMW M4',
    carroceria: 'Coupé · 2 puertas',
    potencia: '431 – 450 CV',
    anios: '2014 – 2020',
    resumen:
      'El primer M4 de la historia. Más ligero, con centro de gravedad bajo y versiones icónicas como el Competition y el CS.',
  },
  {
    codigo: 'F87',
    nombre: 'BMW M2 Competition',
    carroceria: 'Coupé compacto',
    potencia: '410 CV',
    anios: '2018 – 2021',
    resumen:
      'Batalla corta y el mismo bloque S55 de sus hermanos mayores. Considerado por muchos el heredero espiritual del E46 M3.',
  },
]

export default function Modelos() {
  const [favorito, setFavorito] = useState('F82')

  return (
    <section
      id="modelos"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-seccion"
    >
      <div className="mb-10 max-w-2xl space-y-2">
        <p className="font-display text-sm font-bold uppercase tracking-wide text-m-rojo dark:text-red-400">
          La trilogía F-Series
        </p>
        <h2 className="font-display text-3xl font-bold italic uppercase sm:text-4xl">
          Tres chasis, un mismo carácter
        </h2>
        {/* Renderizados con CSS Grid responsivo: 1 columna en móvil, 2 en tablet
        y 3 en escritorio. */}
      </div>

      {/* Grid responsivo de tarjetas */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MODELOS.map((modelo) => {
          const esFavorito = favorito === modelo.codigo

          return (
            <article
              key={modelo.codigo}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-carbono"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-asfalto dark:bg-asfalto dark:text-m-celeste">
                    {modelo.codigo}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {modelo.anios}
                  </span>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 font-display text-2xl font-bold uppercase transition group-hover:text-m-azul dark:group-hover:text-m-celeste">
                    {modelo.nombre}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </h3>
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    {modelo.carroceria} ·{' '}
                    <span className="text-m-rojo dark:text-red-400">
                      {modelo.potencia}
                    </span>
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {modelo.resumen}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                <Boton
                  variante={esFavorito ? 'primario' : 'secundario'}
                  onClick={() => setFavorito(modelo.codigo)}
                  className="w-full"
                >
                  {esFavorito ? 'Modelo seleccionado' : 'Elegir favorito'}
                </Boton>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}