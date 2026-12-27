<?php

namespace App\Actions\Club;

use App\Http\Requests\StoreClubRequest;
use App\Models\Club;

class StoreClub
{
    public function handle(StoreClubRequest $request): Club
    {
        $data = $request->validated();

        return Club::create($data);
    }
}
