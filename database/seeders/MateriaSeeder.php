<?php

namespace Database\Seeders;

use App\Models\Conteudo;
use App\Models\Materia;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MateriaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void{
    $materia = Materia::create(['nome' => 'Física']);

    Conteudo::create([
            'materia_id' => $materia->id,
            'titulo' => 'Cinemática',
            'proxima_revisao_em' => now(), // Aparece hoje
            'nivel_revisao' => 0
        ]);
    }
}
