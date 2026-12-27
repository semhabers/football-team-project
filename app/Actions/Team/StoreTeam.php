<?php

namespace App\Actions\Team;

use App\Http\Requests\StoreTeamRequest;
use App\Models\Club;
use App\Models\Team;

class StoreTeam
{
    public function handle(StoreTeamRequest $request, Club $club): Team
    {
        $data = $request->validated();

        $data['club_id'] = $club->id;

        return Team::create($data);
    }
}
