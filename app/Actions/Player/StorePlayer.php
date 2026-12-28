<?php

use App\Models\Player;

class StorePlayer {
    public function handle(): Player {
        return Player::create();
    }
}
