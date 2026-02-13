<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Inertia\Inertia;

class Conteudo extends Model
{
    protected $fillable = [
        'titulo',
        'materia_id',
        'nivel_revisao',
        'ultima_revisao_em',
        'proxima_revisao_em',
    ];

    // Define que esses campos devem ser tratados como datas automaticamente
    protected $casts = [
        'proxima_revisao_em' => 'date',
        'ultima_revisao_em' => 'date',
    ];

    public function index()
    {
        $hoje = Carbon::today();

        return Inertia::render('Dashboard', [
            // O que precisa ser feito AGORA
            'revisoesHoje' => Conteudo::with('materia')
                ->whereDate('proxima_revisao_em', '<=', $hoje)
                ->get(),

            // O que vem pela frente (próximos 30 dias)
            'agendaFutura' => Conteudo::with('materia')
                ->whereDate('proxima_revisao_em', '>', $hoje)
                ->orderBy('proxima_revisao_em', 'asc')
                ->get()
                ->groupBy(fn ($item) => $item->proxima_revisao_em->format('Y-m-d')),
        ]);
    }

    public function registrarRevisao()
    {
        
        $intervalos = [7, 15, 30, 60, 90, 180];

        // Pega o intervalo baseado no nível, se estourar o array, usa 180 dias
        $diasParaAdicionar = $intervalos[$this->nivel_revisao] ?? 180;

        $this->update([
            'ultima_revisao_em' => Carbon::now()->format('Y-m-d'),
            'proxima_revisao_em' => Carbon::now()->addDays($diasParaAdicionar)->format('Y-m-d'),
            'nivel_revisao' => $this->nivel_revisao + 1,
        ]);
    }

    public function materia()
    {
        return $this->belongsTo(Materia::class);
    }

    // Escopo para facilitar a busca do que revisar hoje no PWA
    public function scopeParaRevisarHoje($query)
    {
        return $query->whereDate('proxima_revisao_em', '<=', now());
    }
}
