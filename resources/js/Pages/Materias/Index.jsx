import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Index({ auth, materias }) {
    const { data, setData, post, delete: destroy, processing, reset, errors } = useForm({
        nome: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('materias.store'), { onSuccess: () => reset() });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Gerenciar Matérias" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    {/* Formulário de Cadastro Rápido */}
                    <div className="bg-white p-6 rounded-lg shadow mb-6">
                        <form onSubmit={submit} className="flex gap-4 items-end">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700">Nova Matéria</label>
                                <input
                                    type="text"
                                    value={data.nome}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                    onChange={e => setData('nome', e.target.value)}
                                    placeholder="Ex: Direito Civil"
                                />
                                {errors.nome && <div className="text-red-500 text-xs mt-1">{errors.nome}</div>}
                            </div>
                            <button
                                disabled={processing}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition"
                            >
                                Adicionar
                            </button>
                        </form>
                    </div>

                    {/* Tabela de Matérias */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {materias.map((materia) => (
                                    <tr key={materia.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{materia.nome}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => confirm('Excluir?') && destroy(route('materias.destroy', materia.id))}
                                                className="text-red-600 hover:text-red-900 ml-4"
                                            >
                                                Excluir
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
