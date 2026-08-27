<?php

namespace App\Http\Controllers;

use App\Models\FuelType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FuelTypeController extends Controller
{
    public function index()
    {
        $fuelTypes = FuelType::orderBy('nama')->get();
        return Inertia::render('FuelTypes/Index', [
            'fuelTypes' => $fuelTypes,
        ]);
    }

    public function store(Request $request)
    {
        if ($request->has('harga_per_liter')) {
            $request->merge([
                'harga_per_liter' => str_replace('.', '', $request->input('harga_per_liter'))
            ]);
        }

        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'harga_per_liter' => 'required|numeric|min:0',
            'keterangan' => 'nullable|string',
        ]);

        FuelType::create($validated);

        return redirect()->route('fuel-types.index')->with('message', 'Master BBM berhasil ditambahkan.');
    }

    public function update(Request $request, FuelType $fuelType)
    {
        if ($request->has('harga_per_liter')) {
            $request->merge([
                'harga_per_liter' => str_replace('.', '', $request->input('harga_per_liter'))
            ]);
        }

        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'harga_per_liter' => 'required|numeric|min:0',
            'keterangan' => 'nullable|string',
        ]);

        $fuelType->update($validated);

        return redirect()->route('fuel-types.index')->with('message', 'Master BBM berhasil diperbarui.');
    }

    public function destroy(FuelType $fuelType)
    {
        $fuelType->delete();
        return redirect()->route('fuel-types.index')->with('message', 'Master BBM berhasil dihapus.');
    }
}
