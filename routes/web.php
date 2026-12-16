<?php

use App\Http\Controllers\ClubController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->prefix('dashboard')->group(function () {
    Route::inertia('/', 'dashboard/index')->name('dashboard');

    Route::resource('clubs', ClubController::class);
});

require __DIR__.'/settings.php';
