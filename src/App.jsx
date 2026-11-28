import NavBar from "./components/NavBar"
import PaginaPrincipal from "./components/PaginaPrincipal"

export default function App() {
  return(
    <div className="min-h-screen bg-slate-50 text-asfalto transition-colors dark:bg-asfalto dark:text-slate-100">
      <NavBar />
      <main>
        <PaginaPrincipal />
      </main>
    </div>
  )
}