type Disciplina = {
    id: number
    nome:string
    cargaHoraria: number
    status: 'cursando' | 'aprovado' | 'pendente' // união de literais
}

const disciplinas: Disciplina[] = [
    {id: 1, nome: 'Interfaces Web', cargaHoraria: 80, status: 'cursando' },
    {id: 2, nome: 'Banco de Dados', cargaHoraria: 80, status: 'aprovado' },
    {id: 3, nome: 'Eng. de Software', cargaHoraria: 60, status: 'pendente'},
]

export function ListaDisciplinas() {
    return (
        <ul className="space-y-2">
            {disciplinas.map((d) => (
                <li key={d.id} className="flex justify-between rounded-lg bg-slate-100 p-3">
                    <span>
                        {d.nome} ({d.cargaHoraria} h)
                    </span>
                    {d.status === 'aprovado' && (
                        <span className="font-bold text-emerald-600">✓ aprovado</span>
                    )}
                </li>
            ))}
        </ul>
    )
}