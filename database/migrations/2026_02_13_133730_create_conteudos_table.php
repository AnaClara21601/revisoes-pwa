<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('conteudos', function (Blueprint $table) {
        $table->id();
        $table->foreignId('materia_id')->constrained()->onDelete('cascade');
        $table->string('titulo'); // Ex: Derivadas, Artigo 5º
        
        // Lógica de Revisão
        $table->integer('nivel_revisao')->default(0); 
        $table->date('ultima_revisao_em')->nullable();
        $table->date('proxima_revisao_em')->default(now()); // Já nasce disponível para o 1º estudo
        $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('conteudos');
    }
};
