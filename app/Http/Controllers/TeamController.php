<?php

namespace App\Http\Controllers;

use App\Actions\Club\StoreClub;
use App\Actions\Team\StoreTeam;
use App\Http\Requests\StoreClubRequest;
use App\Http\Requests\StoreTeamRequest;
use App\Models\Club;
use App\Models\Team;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TeamController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Club $club)
    {
        return Inertia::render('dashboard/clubs/teams/create', ['club' => $club]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTeamRequest $request, Club $club)
    {
        (new StoreTeam)->handle($request, $club);

        return to_route('clubs.show', $club);
    }

    /**
     * Display the specified resource.
     */
    public function show(Club $club, Team $team)
    {
        $team = $team->with(['players', 'club']);
        return Inertia::render('dashboard/clubs/teams/show', ['team' => $team]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
