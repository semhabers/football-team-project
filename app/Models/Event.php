<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Event extends Model
{
    protected $fillable = ['game_id', 'event_type', 'player_id', 'minute'];

    /** @return BelongsTo<Game, $this> */
    public function games(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }
}
