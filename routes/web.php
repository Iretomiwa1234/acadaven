<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\WaitlistController;
use App\Http\Controllers\LiveClassController;
use App\Models\WaitlistEntry;
use App\Enums\UserRole;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

Route::get('/fix-sessions', function () {
    Artisan::call('session:table');
    Artisan::call('migrate', ['--force' => true]);
    Artisan::call('optimize:clear']);

    return 'done';
});

// Landing page
Route::get('/', function () {
    try {
        $totalWaitlist = WaitlistEntry::where('converted', false)->count()
            + (int) config('waitlist.count_padding', 0);
    } catch (\Exception $e) {
        $totalWaitlist = 0;
    }
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'totalWaitlist' => $totalWaitlist,
    ]);
});

// Referral landing — redirects to home with ref code in session
Route::get('/wl/{code}', function (string $code) {
    return redirect('/')->with('ref', $code);
})->name('waitlist.referral');

// Waitlist API
Route::middleware('throttle:6,1')->group(function () {
    Route::post('/waitlist/join', [WaitlistController::class, 'store'])->name('waitlist.join');
    Route::post('/waitlist/status', [WaitlistController::class, 'status'])->name('waitlist.status');
});
Route::get('/waitlist/count', [WaitlistController::class, 'count'])->name('waitlist.count')->middleware('throttle:30,1');

Route::get('/home', fn () =>
    Inertia::render('Home')
);

/*
|--------------------------------------------------------------------------
| Auth Pages (Inertia)
|--------------------------------------------------------------------------
*/

Route::get('/forgot-password', fn () =>
    Inertia::render('Auth/ForgotPassword')
);

Route::get('/student-registration', fn () =>
    Inertia::render('Auth/StudentRegistration')
);

Route::get('/tutor-registration', fn () =>
    Inertia::render('Auth/TutorsRegistration')
);

Route::get('/auth/verify-email', fn () =>
    Inertia::render('Auth/VerifyEmail')
);

Route::get('/debug-test', function () {
    return 'debug route works';
});

Route::get('/reset-password', fn () =>
    Inertia::render('Auth/ResetPassword')
);

Route::get('/loader', fn () =>
    Inertia::render('Loader')
)->name('loader');

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth'])->group(function () {

    /*
    |--------------------------------------
    | Role-based Dashboard Redirect
    |--------------------------------------
    */
    Route::get('/dashboard', function () {
        $user = auth()->user();

        if ($user->role === UserRole::STUDENT) {
            return redirect()->route('student.dashboard');
        }

        if ($user->role === UserRole::TUTOR) {
            return redirect()->route('tutor.dashboard');
        }

        abort(403);
    })->name('dashboard');

    /*
    |--------------------------------------
    | Student Routes
    |--------------------------------------
    */
    Route::prefix('student')->middleware('student')->name('student.')->group(function () {

        Route::get('/dashboard', fn () =>
            Inertia::render('Student/Dashboard')
        )->name('dashboard');

        Route::get('/settings', fn () =>
            Inertia::render('Student/Settings')
        )->name('settings');

        // placeholders
        Route::get('/feed', fn () => Inertia::render('Student/Dashboard'))->name('feed');
        Route::get('/progress', fn () => Inertia::render('Student/Dashboard'))->name('progress');
        Route::get('/tutors', fn () => Inertia::render('Student/Dashboard'))->name('tutors');
        Route::get('/sessions', fn () => Inertia::render('Student/StudentSessions'))->name('sessions');
        Route::get('/exam-practice', fn () => Inertia::render('Student/Dashboard'))->name('exam-practice');
        Route::get('/wallet', fn () => Inertia::render('Student/Dashboard'))->name('wallet');
        Route::get('/refer', fn () => Inertia::render('Student/Dashboard'))->name('refer');
    });

    /*
    |--------------------------------------
    | Tutor Routes
    |--------------------------------------
    */
    Route::prefix('tutor')->middleware('tutor')->name('tutor.')->group(function () {

        Route::get('/dashboard', fn () =>
            Inertia::render('Tutor/Dashboard')
        )->name('dashboard');

        Route::get('/settings', fn () =>
            Inertia::render('Tutor/Settings')
        )->name('settings');

        // placeholders
        Route::get('/feed', fn () => Inertia::render('Tutor/Dashboard'))->name('feed');
        Route::get('/sessions', fn () => Inertia::render('Tutor/TutorSessions'))->name('sessions');
        Route::get('/students', fn () => Inertia::render('Tutor/Dashboard'))->name('students');
        Route::get('/earnings', fn () => Inertia::render('Tutor/Dashboard'))->name('earnings');
        Route::get('/verification', fn () => Inertia::render('Tutor/Dashboard'))->name('verification');
        Route::get('/refer', fn () => Inertia::render('Tutor/Dashboard'))->name('refer');
    });

    Route::get('/live-class/{id}', [LiveClassController::class, 'show'])->name('live-class');
    Route::post('/live-class/{id}/message', [LiveClassController::class, 'sendMessage'])->name('live-class.message');
});

/*
|--------------------------------------------------------------------------
| Profile Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
