import { useState } from "react";

export default function NavBar() {
    const [oscuro, setOscuro] = useState(false)

    function toggleTema(){
        document.documentElement.classList.toggle('dark')
        setOscuro(!oscuro)
    }

    return (
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-asfalto/90">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                {/* Logo y las franjas M */}
                <a
                href="#"
                className="flex items-center gap-3 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-m-azul rounded-sm"
                >
                <span className="flex gap-0.5" aria-hidden="true">
                    <span className="h-5 w-1.5 -skew-x-12 bg-m-celeste" />
                    <span className="h-5 w-1.5 -skew-x-12 bg-m-azul" />
                    <span className="h-5 w-1.5 -skew-x-12 bg-m-rojo" />
                </span>
                <span className="font-display text-lg font-bold italic tracking-tight uppercase">
                    M · F-Series
                </span>
                </a>

                {/* Enlaces ocultos en móvil, visibles a partir de md (768px) */}
                <ul className="hidden items-center gap-6 text-sm font-semibold md:flex">
                <li>
                    <a
                    href="#modelos"
                    className="text-slate-700 transition hover:text-m-azul dark:text-slate-300 dark:hover:text-m-celeste"
                    >
                    Modelos
                    </a>
                </li>
                <li>
                    <a
                    href="#motor"
                    className="text-slate-700 transition hover:text-m-azul dark:text-slate-300 dark:hover:text-m-celeste"
                    >
                    Motor S55
                    </a>
                </li>
                <li>
                    <a
                    href="#legado"
                    className="text-slate-700 transition hover:text-m-azul dark:text-slate-300 dark:hover:text-m-celeste"
                    >
                    Legado
                    </a>
                </li>
                </ul>

                {/* Botón de modo oscuro */}
                <button
                type="button"
                onClick={toggleTema}
                aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-m-azul active:scale-95 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-carbono"
                >
                <span>{oscuro ? 'Claro' : 'Oscuro'}</span>
                </button>
            </nav>
        </header>
    )
}