<?php

namespace App\Http\Controllers;

use App\Models\Conteudo;
use Carbon\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $hoje = Carbon::today();

        return Inertia::render('Dashboard', [
            // O ?? [] garante que se for nulo, vira array vazio
            'revisoesHoje' => Conteudo::with('materia')
                ->whereDate('proxima_revisao_em', '<=', $hoje)
                ->get() ?? [],

            // O groupBy transforma em Objeto. No JS, trataremos como Objeto.
            'agendaFutura' => Conteudo::with('materia')
                ->whereDate('proxima_revisao_em', '>', $hoje)
                ->orderBy('proxima_revisao_em', 'asc')
                ->get()
                ->groupBy(fn ($item) => $item->proxima_revisao_em->format('Y-m-d')) ?? (object) [],
        ]);
    }
}
