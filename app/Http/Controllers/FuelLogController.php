<?php

namespace App\Http\Controllers;

use App\Models\FuelLog;
use App\Models\FuelType;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class FuelLogController extends Controller
{
    public function index()
    {
        $fuelLogs = FuelLog::with(['vehicle', 'fuelType', 'user'])->latest('tanggal')->get();
        return Inertia::render('FuelLogs/Index', [
            'fuelLogs' => $fuelLogs,
        ]);
    }

    public function create(Request $request)
    {
        $vehicles = Vehicle::orderBy('merk')->get();
        $fuelTypes = FuelType::orderBy('nama')->get();

        return Inertia::render('FuelLogs/Form', [
            'vehicles' => $vehicles,
            'fuelTypes' => $fuelTypes,
            'defaultVehicleId' => $request->vehicle_id,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'fuel_type_id' => 'required|exists:fuel_types,id',
            'tanggal' => 'required|date',
            'liter' => 'required|numeric|min:0.01',
            'harga_per_liter' => 'required|integer|min:0',
            'total_biaya' => 'required|integer|min:0',
            'km' => 'required|integer|min:0',
            'lokasi_spbu' => 'nullable|string|max:255',
            'foto_struk' => 'nullable|image|mimes:jpeg,png,jpg|max:5120',
            'catatan' => 'nullable|string',
        ]);

        $validated['user_id'] = auth()->id();

        if ($request->hasFile('foto_struk')) {
            $validated['foto_struk'] = $request->file('foto_struk')->store('fuel_receipts', 'public');
        }

        FuelLog::create($validated);

        return redirect()->route('fuel-logs.index')->with('message', 'Riwayat BBM berhasil dicatat.');
    }

    public function edit(FuelLog $fuelLog)
    {
        $vehicles = Vehicle::orderBy('merk')->get();
        $fuelTypes = FuelType::orderBy('nama')->get();

        return Inertia::render('FuelLogs/Form', [
            'vehicles' => $vehicles,
            'fuelTypes' => $fuelTypes,
            'fuelLog' => $fuelLog,
        ]);
    }

    public function update(Request $request, FuelLog $fuelLog)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'fuel_type_id' => 'required|exists:fuel_types,id',
            'tanggal' => 'required|date',
            'liter' => 'required|numeric|min:0.01',
            'harga_per_liter' => 'required|integer|min:0',
            'total_biaya' => 'required|integer|min:0',
            'km' => 'required|integer|min:0',
            'lokasi_spbu' => 'nullable|string|max:255',
            'foto_struk' => 'nullable|image|mimes:jpeg,png,jpg|max:5120',
            'catatan' => 'nullable|string',
        ]);

        if ($request->hasFile('foto_struk')) {
            if ($fuelLog->foto_struk) {
                Storage::disk('public')->delete($fuelLog->foto_struk);
            }
            $validated['foto_struk'] = $request->file('foto_struk')->store('fuel_receipts', 'public');
        }

        $fuelLog->update($validated);

        return redirect()->route('fuel-logs.index')->with('message', 'Riwayat BBM berhasil diperbarui.');
    }

    public function show(FuelLog $fuelLog)
    {
        $fuelLog->load(['vehicle', 'fuelType', 'user']);
        return Inertia::render('FuelLogs/Show', [
            'fuelLog' => $fuelLog,
        ]);
    }

    public function destroy(FuelLog $fuelLog)
    {
        if ($fuelLog->foto_struk) {
            Storage::disk('public')->delete($fuelLog->foto_struk);
        }
        $fuelLog->delete();
        return redirect()->route('fuel-logs.index')->with('message', 'Riwayat BBM berhasil dihapus.');
    }
}
