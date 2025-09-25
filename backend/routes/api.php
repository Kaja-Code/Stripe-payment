<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');




use App\Http\Controllers\StripeController;

Route::post('/create-checkout-session', [StripeController::class, 'createCheckoutSession']);
