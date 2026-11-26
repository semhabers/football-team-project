<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Club extends Model
{
    protected $fillable = ['name', 'logo', 'address', 'ground_name'];

    /**
     * Get all of the comments for the Club
     *
     * @return HasMany<Team>
     */
    protected function teams(): HasMany
    {
        return $this->hasMany(Team::class);
    }
}
