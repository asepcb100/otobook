<?php

namespace App\Http\Controllers;

use App\Models\UsageLog;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class UsageLogController extends Controller
{
    public function index(Request $request)
    {
        $query = UsageLog::with(['vehicle', 'user'])->latest('tanggal');

        // Staff/Driver can only see their own logs
        if (Auth::user()->hasRole('Staff/Driver')) {
            $query->where('user_id', Auth::id());
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('tujuan', 'like', "%{$search}%")
                  ->orWhere('keperluan', 'like', "%{$search}%")
                  ->orWhereHas('user', function($uq) use ($search) {
                      $uq->where('name', 'like', "%{$search}%");
                  })
                  ->orWhereHas('vehicle', function($vq) use ($search) {
                      $vq->where('plat_nomor', 'like', "%{$search}%")
                         ->orWhere('merk', 'like', "%{$search}%");
                  });
            });
        }

        $logs = $query->paginate(10)->withQueryString();

        return Inertia::render('UsageLogs/Index', [
            'logs' => $logs,
            'filters' => $request->only('search')
        ]);
    }

    public function create()
    {
        $vehicles = Vehicle::orderBy('plat_nomor')->get(['id', 'plat_nomor', 'merk', 'model']);

        return Inertia::render('UsageLogs/Create', [
            'vehicles' => $vehicles
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'tanggal' => 'required|date',
            'tujuan' => 'required|string|max:255',
            'keperluan' => 'required|string|in:Operasional,Pribadi,Service',
            'km_awal' => 'required|integer|min:0',
            'catatan' => 'nullable|string'
        ]);

        $validated['user_id'] = Auth::id();
        $validated['company_id'] = Auth::user()->company_id;
        $validated['status'] = 'Sedang Berjalan';

        UsageLog::create($validated);

        return redirect()->route('usage-logs.index')->with('success', 'Log pemakaian berhasil ditambahkan.');
    }

    public function show(UsageLog $usageLog)
    {
        if (Auth::user()->hasRole('Staff/Driver') && $usageLog->user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        $usageLog->load(['vehicle.images', 'user']);

        return Inertia::render('UsageLogs/Show', [
            'usageLog' => $usageLog
        ]);
    }

    public function edit(UsageLog $usageLog)
    {
        if (Auth::user()->hasRole('Staff/Driver') && $usageLog->user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        $vehicles = Vehicle::orderBy('plat_nomor')->get(['id', 'plat_nomor', 'merk', 'model']);

        return Inertia::render('UsageLogs/Edit', [
            'usageLog' => $usageLog,
            'vehicles' => $vehicles
        ]);
    }

    public function update(Request $request, UsageLog $usageLog)
    {
        if (Auth::user()->hasRole('Staff/Driver') && $usageLog->user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'tanggal' => 'required|date',
            'tujuan' => 'required|string|max:255',
            'keperluan' => 'required|string|in:Operasional,Pribadi,Service',
            'km_awal' => 'required|integer|min:0',
            'km_akhir' => 'nullable|integer|gte:km_awal',
            'catatan' => 'nullable|string'
        ]);

        if (isset($validated['km_akhir']) && $validated['km_akhir'] > 0) {
            $validated['status'] = 'Selesai';
        } else {
            $validated['status'] = 'Sedang Berjalan';
        }

        $usageLog->update($validated);

        return redirect()->route('usage-logs.index')->with('success', 'Log pemakaian berhasil diperbarui.');
    }

    public function destroy(UsageLog $usageLog)
    {
        if (Auth::user()->hasRole('Staff/Driver') && $usageLog->user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        $usageLog->delete();

        return redirect()->route('usage-logs.index')->with('success', 'Log pemakaian berhasil dihapus.');
    }
}
