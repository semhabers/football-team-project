<?php

use App\Http\Controllers\ClubController;
use App\Http\Controllers\TeamController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->prefix('dashboard')->group(function () {
    Route::inertia('/', 'dashboard/index')->name('dashboard');

    Route::resource('clubs', ClubController::class);

    Route::prefix('clubs/{club}')->group(function () {
        Route::resource('teams', TeamController::class);
    });
});

require __DIR__.'/settings.php';
