type CartaoPerfilProps = {
    nome: string
    curso: string
    periodo: number
    avatarUrl?: string // ? significa opcional
}

export function CartaoPerfil({ nome, curso, periodo, avatarUrl } : CartaoPerfilProps ) {
    return (
        <div className="flex items-center gap-4 rounded-x1  bg-white p-4 shadow">
            <img
                src={avatarUrl ?? 'https://placehold.co/64'}
                alt={ `Foto de {$nome}`}
                className="size-16 rounded-full"
            />
            <div>
                <h2 className="text-lg font-bold">
                    {nome}
                </h2>
                <p className="text-sm text-slate-600">
                    {curso} · {periodo} º período
                </p>
            </div>
        </div>
    )
}