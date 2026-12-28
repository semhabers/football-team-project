<?php

use App\Http\Controllers\ClubController;
use App\Http\Controllers\PlayerController;
use App\Http\Controllers\TeamController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->prefix('dashboard')->group(function () {
    Route::inertia('/', 'dashboard/index')->name('dashboard');

    Route::resource('clubs', ClubController::class);

    // Route::prefix('clubs/{club}')->group(function () {
        Route::resource('clubs.teams', TeamController::class)->scoped();
        // Route::prefix('team/{team}')->group(function () {
            Route::resource('clubs.teams.players', PlayerController::class)->scoped();
        // });
    // });
});

require __DIR__.'/settings.php';
