import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Create({ auth, materias }) {
    const { data, setData, post, processing, errors } = useForm({
        titulo: '',
        materia_id: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('conteudos.store'));
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Novo Conteúdo" />
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow">
                <form onSubmit={submit}>
                    <div className="mb-4">
                        <label className="block text-gray-700">Matéria</label>
                        <select 
                            className="w-full mt-1 border-gray-300 rounded-md shadow-sm"
                            value={data.materia_id}
                            onChange={e => setData('materia_id', e.target.value)}
                        >
                            <option value="">Selecione...</option>
                            {materias.map(m => <option key={m.id} value={m.id}>{m.nome}</option>)}
                        </select>
                        {errors.materia_id && <div className="text-red-500 text-xs mt-1">{errors.materia_id}</div>}
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700">Título do Conteúdo</label>
                        <input 
                            type="text"
                            className="w-full mt-1 border-gray-300 rounded-md shadow-sm"
                            value={data.titulo}
                            onChange={e => setData('titulo', e.target.value)}
                        />
                        {errors.titulo && <div className="text-red-500 text-xs mt-1">{errors.titulo}</div>}
                    </div>

                    <button 
                        disabled={processing}
                        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold"
                    >
                        Salvar e Iniciar Ciclo
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
