import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Dashboard({ auth, revisoesHoje = [], agendaFutura = {} }) {
    const { patch } = useForm();

    const handleRevisar = (id) => {
        patch(route('conteudos.revisar', id), { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Revisões" />
            
            <div className="py-8 max-w-2xl mx-auto px-6">
                {/* Header Clean */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Hoje</h1>
                        <p className="text-slate-500 text-sm font-medium">
                            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </p>
                    </div>
                    <Link 
                        href={route('conteudos.create')} 
                        className="h-10 w-10 flex items-center justify-center bg-indigo-600 text-white rounded-full hover:bg-indigo-400 transition-colors"
                    >
                        <span className="text-2xl leading-none">+</span>
                    </Link>
                </div>

                {/* Seção Hoje */}
                <div className="mb-12">
                    {revisoesHoje.length === 0 ? (
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center">
                            <p className="text-slate-400 font-medium italic">Nenhuma revisão pendente para agora. ✨</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {revisoesHoje.map(item => (
                                <div key={item.id} className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
                                    <button 
                                        onClick={() => handleRevisar(item.id)}
                                        className="h-7 w-7 rounded-full border-2 border-slate-200 flex items-center justify-center text-transparent group-hover:border-green-500 group-hover:text-green-500 transition-all hover:bg-green-50"
                                    >
                                        ✓
                                    </button>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">
                                                {item.materia?.nome}
                                            </span>
                                            <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                                            <span className="text-[10px] font-medium text-slate-400">Nível {item.nivel_revisao}</span>
                                        </div>
                                        <h3 className="text-slate-800 font-semibold">{item.titulo}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Agenda Futura */}
                <div>
                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Cronograma</h2>
                    <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-100">
                        {Object.entries(agendaFutura).map(([data, itens]) => (
                            <div key={data} className="relative pl-9">
                                {/* Marcador na linha do tempo */}
                                <div className="absolute left-0 top-1.5 h-[24px] w-[24px] bg-white border-2 border-slate-200 rounded-full flex items-center justify-center z-10">
                                    <div className="h-1.5 w-1.5 bg-slate-300 rounded-full"></div>
                                </div>
                                
                                <h3 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-wide">
                                    {new Date(data + "T12:00:00").toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                                </h3>

                                <div className="grid gap-2">
                                    {itens.map(item => (
                                        <div key={item.id} className="bg-slate-50/50 border border-slate-100/50 p-3 rounded-xl flex justify-between items-center">
                                            <span className="text-sm text-slate-700 font-medium">{item.titulo}</span>
                                            <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 bg-white rounded-md border border-slate-100">
                                                {item.materia?.nome}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
