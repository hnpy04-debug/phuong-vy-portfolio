<?php
use Illuminate\Support\Facades\Route;
Route::get('/', fn () => response()->json(['name' => 'Phuong Vy Portfolio API', 'status' => 'ok']));
