<?php

namespace App\Http\Controllers;

use App\Actions\Club\StoreClub;
use App\Http\Requests\StoreClubRequest;
use App\Models\Club;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClubController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $clubs = Club::with('teams')->paginate(30);

        return Inertia::render('dashboard/clubs/index', ['clubs' => Inertia::scroll($clubs)]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('dashboard/clubs/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreClubRequest $request)
    {
        // dd($request);
        (new StoreClub)->handle($request);

        // return response(200);
        return to_route('clubs.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Club $club)
    {
        $club = $club->with('teams')->firstOrFail();

        return Inertia::render('dashboard/clubs/show', ['club' => $club]);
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
