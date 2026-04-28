<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public Routes (NO AUTH REQUIRED)
|--------------------------------------------------------------------------
*/

// Landing page
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

/*
|--------------------------------------------------------------------------
| Custom Auth Flow (YOUR APP PAGES)
| IMPORTANT: Avoid Breeze route conflicts like /verify-email
|--------------------------------------------------------------------------
*/

Route::get('/forgot-password', function () {
    return Inertia::render('Auth/ForgotPassword');
});

Route::get('/student-registration', function () {
    return Inertia::render('Auth/StudentRegistration');
});

Route::get('/tutor-registration', function () {
    return Inertia::render('Auth/TutorsRegistration');
});

Route::get('/auth/verify-email', function () {
    return Inertia::render('Auth/VerifyEmail');
});

Route::get('/reset-password', function () {
    return Inertia::render('Auth/ResetPassword');
});

/*
|--------------------------------------------------------------------------
| Dashboard (Protected)
|--------------------------------------------------------------------------
*/

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

/*
|--------------------------------------------------------------------------
| Authenticated User Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/loader', function () {
    return Inertia::render('Loader');
});

Route::get('/tutor/settings', function () {
    return Inertia::render('Tutor/Settings');
});

Route::get('/student/settings', function () {
    return Inertia::render('Student/Settings');
});

require __DIR__.'/auth.php';
