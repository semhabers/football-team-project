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
        Schema::table('players', function (Blueprint $table) {
            $table->foreignId('team_id')->constrained('teams', 'id');
        });

        Schema::table('teams', function (Blueprint $table) {
            $table->foreignId('club_id')->constrained('clubs', 'id');
        });

        Schema::table('games', function (Blueprint $table) {
            $table->foreignId('league_id')->constrained('leagues', 'id');
            $table->foreignId('home_team_id')->constrained('teams', 'id');
            $table->foreignId('away_team_id')->constrained('teams', 'id');
        });

        Schema::table('events', function (Blueprint $table) {
            $table->foreignId('game_id')->constrained('games', 'id');
            $table->foreignId('player_id')->constrained('players', 'id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
