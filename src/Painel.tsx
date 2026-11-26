import type { ReactNode } from 'react'

type PainelProps = {
    titulo: string
    children: ReactNode
}

export function Painel({ titulo, children }: PainelProps) {
    return (
        <section className="rounded-x1 border border-slate-200 p-4">
            <h2 className="mb-2 font-semibold text-emerald-700">
                {titulo}
            </h2>
            {children}
        </section>
    )
}

// uso:
// <Painel titulo="Avisos">
//   <p>Prova na próxima semana.</p>
// </Painel>