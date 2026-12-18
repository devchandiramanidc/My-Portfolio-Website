<?php

use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

Route::get('/health', fn () => response()->json(['status' => 'ok', 'db' => 'mongodb']));

Route::get('/portfolio', [PortfolioController::class, 'show']);
Route::put('/portfolio', [PortfolioController::class, 'update']);
Route::get('/github/repos', [PortfolioController::class, 'githubRepos']);
Route::post('/contact', [PortfolioController::class, 'storeContact']);
Route::get('/messages', [PortfolioController::class, 'listMessages']);
