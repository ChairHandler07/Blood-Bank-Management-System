<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\InventoryController;
use App\Http\Controllers\Api\AuthController;

// PUBLIC ROUTE: Anyone can try to log in
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// PROTECTED ROUTES: You must have a token to enter this group
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/inventory', [InventoryController::class, 'getAvailableBlood']);
    Route::post('/inventory', [InventoryController::class, 'store']);
});