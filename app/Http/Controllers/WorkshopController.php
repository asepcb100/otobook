<?php

namespace App\Http\Controllers;

use App\Models\Workshop;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WorkshopController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $workshops = Workshop::withCount('serviceRecords')->latest()->get();

        return Inertia::render('Workshops/Index', [
            'workshops' => $workshops,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Workshops/Form');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'alamat' => 'nullable|string',
            'telepon' => 'nullable|string|max:50',
            'kategori' => 'required|in:resmi,umum,spesialis',
            'catatan' => 'nullable|string',
        ]);

        Workshop::create($validated);

        return redirect()->route('workshops.index')->with('message', 'Data bengkel berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Workshop $workshop)
    {
        $workshop->load(['serviceRecords' => function($query) {
            $query->latest('tanggal')->with('vehicle');
        }]);

        return Inertia::render('Workshops/Show', [
            'workshop' => $workshop,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Workshop $workshop)
    {
        return Inertia::render('Workshops/Form', [
            'workshop' => $workshop,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Workshop $workshop)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'alamat' => 'nullable|string',
            'telepon' => 'nullable|string|max:50',
            'kategori' => 'required|in:resmi,umum,spesialis',
            'catatan' => 'nullable|string',
        ]);

        $workshop->update($validated);

        return redirect()->route('workshops.index')->with('message', 'Data bengkel berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Workshop $workshop)
    {
        if ($workshop->serviceRecords()->exists()) {
            return redirect()->route('workshops.index')->with('error', 'Gagal menghapus! Bengkel ini memiliki riwayat servis yang terhubung.');
        }

        $workshop->delete();

        return redirect()->route('workshops.index')->with('message', 'Data bengkel berhasil dihapus.');
    }
}
