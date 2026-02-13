<?php
namespace App\Http\Controllers;

use App\Models\Materia;
use App\Models\Conteudo;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Carbon; // Importante!

class ConteudoController extends Controller
{
    public function create()
    {
        return Inertia::render('Conteudo/Create', [
            'materias' => Materia::all()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'titulo' => 'required|string|max:255',
            'materia_id' => 'required|exists:materias,id',
        ]);

        Conteudo::create([
            'titulo' => $request->titulo,
            'materia_id' => $request->materia_id,
            'nivel_revisao' => 0,
            'proxima_revisao_em' => Carbon::now()->format('Y-m-d'), // Carbon aqui
        ]);

        return redirect()->route('dashboard');
    }

    public function revisar(Conteudo $conteudo)
    {
        $conteudo->registrarRevisao();
        return redirect()->route('dashboard');
    }
}
