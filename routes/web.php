<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Auto-copy the generated image to public directory if it doesn't exist
$sourceImg = 'C:\Users\Rocknroll\.gemini\antigravity-ide\brain\e2838ed5-02a7-47a0-b06a-6236c865fe43\hero_hijab_mockup_1783650923536.png';
$destImg = public_path('hero_image.png');
if (file_exists($sourceImg) && !file_exists($destImg)) {
    copy($sourceImg, $destImg);
}

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    $totalArmada = \App\Models\Vehicle::count();
    $sedangServis = \App\Models\Vehicle::where('status', 'Di Bengkel')->count();
    $dokumenLengkap = \App\Models\Vehicle::has('documents')->count(); // Example logic

    $tripsThisWeek = \App\Models\UsageLog::where('tanggal', '>=', now()->startOfWeek())->count();
    $recentTrips = \App\Models\UsageLog::with(['vehicle', 'user'])->latest('created_at')->take(3)->get();
    
    $recentFuelLogs = \App\Models\FuelLog::with(['vehicle', 'fuelType'])->latest('created_at')->take(4)->get();

    return Inertia::render('Dashboard', [
        'stats' => [
            'totalArmada' => $totalArmada,
            'sedangServis' => $sedangServis,
            'dokumenLengkap' => $dokumenLengkap,
        ],
        'tripsThisWeek' => $tripsThisWeek,
        'recentTrips' => $recentTrips,
        'recentFuelLogs' => $recentFuelLogs,
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    // Users and Company Management (Always accessible to manage settings/billing)
    Route::post('/users/bulk-delete', [\App\Http\Controllers\UserController::class, 'bulkDestroy'])->name('users.bulk_destroy');
    Route::resource('users', \App\Http\Controllers\UserController::class);

    Route::get('/company', [\App\Http\Controllers\CompanyController::class, 'show'])->name('company.show');
    Route::get('/company/{id}/detail', [\App\Http\Controllers\CompanyController::class, 'detail'])->name('company.detail');
    Route::post('/company/{id}/status', [\App\Http\Controllers\CompanyController::class, 'updateStatus'])->name('company.status.update');
    Route::get('/company/edit', [\App\Http\Controllers\CompanyController::class, 'edit'])->name('company.edit');
    Route::post('/company', [\App\Http\Controllers\CompanyController::class, 'update'])->name('company.update');

    // Operational Routes (Restricted by License)
    Route::middleware('license.active')->group(function () {
        // Vehicle Management Routes
        Route::post('/vehicles/bulk-delete', [\App\Http\Controllers\VehicleController::class, 'bulkDestroy'])->name('vehicles.bulk_destroy');
        Route::resource('vehicles', \App\Http\Controllers\VehicleController::class);

        // Vehicle Document Routes
        Route::get('/documents', [\App\Http\Controllers\VehicleDocumentController::class, 'index'])->name('documents.index');
        Route::post('/vehicles/{vehicle}/documents', [\App\Http\Controllers\VehicleDocumentController::class, 'store'])->name('vehicles.documents.store');
        Route::put('/vehicles/{vehicle}/documents/{document}', [\App\Http\Controllers\VehicleDocumentController::class, 'update'])->name('vehicles.documents.update');
        Route::delete('/vehicles/{vehicle}/documents/{document}', [\App\Http\Controllers\VehicleDocumentController::class, 'destroy'])->name('vehicles.documents.destroy');

        // Usage Log Routes
        Route::resource('usage-logs', \App\Http\Controllers\UsageLogController::class);

        // Workshop, Service Record & Incidents Routes
        Route::resource('workshops', \App\Http\Controllers\WorkshopController::class);
        Route::resource('service-records', \App\Http\Controllers\ServiceRecordController::class);
        Route::resource('incidents', \App\Http\Controllers\IncidentController::class);

        // Notifications
        Route::get('/notifications/{id}/read', [\App\Http\Controllers\NotificationController::class, 'markAsRead'])->name('notifications.read');
        Route::post('/notifications/read-all', [\App\Http\Controllers\NotificationController::class, 'markAllAsRead'])->name('notifications.readAll');

        // Modul BBM
        Route::resource('fuel-types', \App\Http\Controllers\FuelTypeController::class)->except(['create', 'show', 'edit']);
        Route::resource('fuel-logs', \App\Http\Controllers\FuelLogController::class);

        // Global Search
        Route::get('/search', [\App\Http\Controllers\SearchController::class, 'index'])->name('search.index');
    });

    // Help Center
    Route::get('/help', function () {
        return Inertia::render('Help');
    })->name('help');
});

require __DIR__.'/auth.php';
