<?php 
namespace App\Http\Controllers;

use App\Models\Materia;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MateriaController extends Controller
{
    public function index()
    {
        return Inertia::render('Materias/Index', [
            'materias' => Materia::all()
        ]);
    }
    public function destroy(Materia $materia){
        $materia->delete();
        return back();
    }

    public function store(Request $request)
    {
        $request->validate([
            'nome' => 'required|string|unique:materias|max:255',
        ]);

        Materia::create($request->only('nome'));

        return back(); // Recarrega a página com a nova matéria na lista
    }
}
