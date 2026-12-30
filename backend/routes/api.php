<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PortfolioController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\CvRequestController;

Route::get('/portfolio', [PortfolioController::class, 'index']);
Route::get('/projects', [PortfolioController::class, 'projects']);
Route::get('/skills', [PortfolioController::class, 'skills']);
Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:5,1');
Route::post('/cv-request', [CvRequestController::class, 'store'])->middleware('throttle:5,1');
Route::get('/cv-download', [CvRequestController::class, 'download'])->name('cv.download');
