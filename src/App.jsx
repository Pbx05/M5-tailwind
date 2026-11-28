export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-asfalto dark:bg-asfalto dark:text-slate-100 flex items-center justify-center p-6">
      <div className="motion-safe:animate-entrada text-center space-y-3">
        <div className="flex justify-center gap-1">
          <span className="h-1.5 w-10 bg-m-celeste" />
          <span className="h-1.5 w-10 bg-m-azul" />
          <span className="h-1.5 w-10 bg-m-rojo" />
        </div>
        <h1 className="font-display text-4xl font-bold italic uppercase">
          BMW M · Era F
        </h1>
      </div>
    </main>
  )
}