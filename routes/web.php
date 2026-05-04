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

Route::middleware(['auth', 'verified'])->group(function () {
    // Generic Dashboard redirect (you can add logic here to redirect based on role)
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    // Student Routes
    Route::prefix('student')->name('student.')->group(function () {
        Route::get('/dashboard', function () {
            return Inertia::render('Student/Dashboard');
        })->name('dashboard');

        Route::get('/settings', function () {
            return Inertia::render('Student/Settings');
        })->name('settings');

        // Placeholder routes for other student nav items
        Route::get('/feed', function () { return Inertia::render('Dashboard'); })->name('feed');
        Route::get('/progress', function () { return Inertia::render('Dashboard'); })->name('progress');
        Route::get('/tutors', function () { return Inertia::render('Dashboard'); })->name('tutors');
        Route::get('/sessions', function () { return Inertia::render('Dashboard'); })->name('sessions');
        Route::get('/exam-practice', function () { return Inertia::render('Dashboard'); })->name('exam-practice');
        Route::get('/wallet', function () { return Inertia::render('Dashboard'); })->name('wallet');
        Route::get('/refer', function () { return Inertia::render('Dashboard'); })->name('refer');
    });

    // Tutor Routes
    Route::prefix('tutor')->name('tutor.')->group(function () {
        Route::get('/dashboard', function () {
            return Inertia::render('Tutor/Dashboard');
        })->name('dashboard');

        Route::get('/settings', function () {
            return Inertia::render('Tutor/Settings');
        })->name('settings');

        // Placeholder routes for other tutor nav items
        Route::get('/feed', function () { return Inertia::render('Dashboard'); })->name('feed');
        Route::get('/sessions', function () { return Inertia::render('Dashboard'); })->name('sessions');
        Route::get('/students', function () { return Inertia::render('Dashboard'); })->name('students');
        Route::get('/earnings', function () { return Inertia::render('Dashboard'); })->name('earnings');
        Route::get('/verification', function () { return Inertia::render('Dashboard'); })->name('verification');
        Route::get('/refer', function () { return Inertia::render('Dashboard'); })->name('refer');
    });
});

/*
|--------------------------------------------------------------------------
| Authenticated User Routes (Profile)
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

