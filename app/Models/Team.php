<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Team extends Model
{
    protected $fillable = ['name', 'formation', 'club_id'];

    /** @return BelongsTo<Club, $this> */
    public function club(): BelongsTo
    {
        return $this->belongsTo(Club::class);
    }

    /** @return HasMany<Game, $this> */
    public function homeGames(): HasMany
    {
        return $this->hasMany(Game::class, 'id', 'home_team_id');
    }

    /** @return HasMany<Game, $this> */
    public function awayGames(): HasMany
    {
        return $this->hasMany(Game::class, 'id', 'away_team_id');
    }

    /** @return HasMany<Player, $this> */
    public function players(): HasMany
    {
        return $this->hasMany(Player::class);
    }
}
