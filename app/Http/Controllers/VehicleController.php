<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class VehicleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Vehicle::with(['images' => function($q) {
            $q->orderBy('is_utama', 'desc')->oldest(); // Primary image first
        }])->latest();

        if ($request->has('search') && !empty($request->search)) {
            $search = $request->input('search');
            $query->where(function($q) use ($search) {
                $q->where('plat_nomor', 'like', "%{$search}%")
                  ->orWhere('merk', 'like', "%{$search}%")
                  ->orWhere('model', 'like', "%{$search}%");
            });
        }

        $vehicles = $query->paginate(10)->withQueryString();

        return Inertia::render('Vehicles/Index', [
            'vehicles' => $vehicles,
            'filters' => $request->only(['search'])
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        if (auth()->user()->isSuperAdmin()) abort(403, 'Unauthorized');
        return Inertia::render('Vehicles/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        if (auth()->user()->isSuperAdmin()) abort(403, 'Unauthorized');

        $validated = $request->validate([
            'plat_nomor' => 'required|string|max:20|unique:vehicles',
            'merk' => 'required|string|max:100',
            'model' => 'required|string|max:100',
            'warna' => 'nullable|string|max:50',
            'tahun' => 'required|integer|min:1990|max:' . (date('Y') + 1),
            'jenis' => 'required|string|max:100',
            'status' => 'required|string|in:Tersedia,Digunakan,Di Bengkel',
            'catatan' => 'nullable|string',
            'fotos' => 'nullable|array',
            'fotos.*' => 'nullable|image|max:3072',
            'is_utama_index' => 'nullable|integer',
        ]);

        $vehicle = Vehicle::create($validated);

        if ($request->hasFile('fotos')) {
            $files = $request->file('fotos');
            $isUtamaIndex = (int) $request->input('is_utama_index', 0);

            foreach ($files as $index => $file) {
                if (!$file) continue;

                $image = @imagecreatefromstring(file_get_contents($file->getRealPath()));
                if ($image !== false) {
                    $filename = 'vehicles/' . uniqid() . '.webp';
                    if (!Storage::disk('public')->exists('vehicles')) {
                        Storage::disk('public')->makeDirectory('vehicles');
                    }
                    imagewebp($image, storage_path('app/public/' . $filename), 85);
                    imagedestroy($image);
                    $path = $filename;
                } else {
                    $path = $file->store('vehicles', 'public');
                }

                $vehicle->images()->create([
                    'path' => $path,
                    'is_utama' => ($index === $isUtamaIndex),
                ]);
            }
        }

        return redirect()->route('vehicles.show', $vehicle->id)->with('success', 'Data Kendaraan berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Vehicle $vehicle)
    {
        $vehicle->load([
            'images' => fn($q) => $q->orderBy('is_utama', 'desc')->oldest(),
            'documents' => fn($q) => $q->orderBy('tanggal_expired', 'asc'),
            'documents.images' => fn($q) => $q->orderBy('is_utama', 'desc'),
        ]);

        return Inertia::render('Vehicles/Show', [
            'vehicle' => $vehicle
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Vehicle $vehicle)
    {
        if (auth()->user()->isSuperAdmin()) abort(403, 'Unauthorized');

        $vehicle->load(['images' => function($q) {
            $q->orderBy('is_utama', 'desc')->oldest();
        }]);

        return Inertia::render('Vehicles/Edit', [
            'vehicle' => $vehicle
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Vehicle $vehicle)
    {
        if (auth()->user()->isSuperAdmin()) abort(403, 'Unauthorized');

        $validated = $request->validate([
            'plat_nomor' => 'required|string|max:20|unique:vehicles,plat_nomor,'.$vehicle->id,
            'merk' => 'required|string|max:100',
            'model' => 'required|string|max:100',
            'warna' => 'nullable|string|max:50',
            'tahun' => 'required|integer|min:1990|max:' . (date('Y') + 1),
            'jenis' => 'required|string|max:100',
            'status' => 'required|string|in:Tersedia,Digunakan,Di Bengkel',
            'catatan' => 'nullable|string',
            'fotos' => 'nullable|array',
            'fotos.*' => 'nullable|image|max:3072',
            'remove_image_ids' => 'nullable|array',
            'utama_id' => 'nullable|string',
        ]);

        $vehicle->update($validated);

        // 1. Reset all images for this vehicle to is_utama = false first
        $vehicle->images()->update(['is_utama' => false]);

        $utamaId = $request->input('utama_id');
        // If the main image is an existing one
        if ($utamaId && !str_starts_with($utamaId, 'new_')) {
            $vehicle->images()->where('id', $utamaId)->update(['is_utama' => true]);
        }

        // 2. Remove deleted photos
        if ($request->has('remove_image_ids')) {
            $imagesToRemove = $vehicle->images()->whereIn('id', $request->remove_image_ids)->get();
            foreach ($imagesToRemove as $img) {
                if (Storage::disk('public')->exists($img->path)) {
                    Storage::disk('public')->delete($img->path);
                }
                $img->delete();
            }
        }

        // 3. Add new photos
        if ($request->hasFile('fotos')) {
            $files = $request->file('fotos');
            foreach ($files as $index => $file) {
                if (!$file) continue;

                $image = @imagecreatefromstring(file_get_contents($file->getRealPath()));
                if ($image !== false) {
                    $filename = 'vehicles/' . uniqid() . '.webp';
                    if (!Storage::disk('public')->exists('vehicles')) {
                        Storage::disk('public')->makeDirectory('vehicles');
                    }
                    imagewebp($image, storage_path('app/public/' . $filename), 85);
                    imagedestroy($image);
                    $path = $filename;
                } else {
                    $path = $file->store('vehicles', 'public');
                }

                $isThisUtama = ($utamaId === "new_{$index}");

                $vehicle->images()->create([
                    'path' => $path,
                    'is_utama' => $isThisUtama,
                ]);
            }
        }

        // Fallback: If no image is marked as utama, set the first available one as utama
        if ($vehicle->images()->where('is_utama', true)->count() === 0) {
            $firstImg = $vehicle->images()->first();
            if ($firstImg) {
                $firstImg->update(['is_utama' => true]);
            }
        }

        return redirect()->route('vehicles.show', $vehicle->id)->with('success', 'Data Kendaraan berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Vehicle $vehicle)
    {
        if (auth()->user()->isSuperAdmin()) abort(403, 'Unauthorized');

        $vehicle->load('images');
        foreach ($vehicle->images as $image) {
            if (Storage::disk('public')->exists($image->path)) {
                Storage::disk('public')->delete($image->path);
            }
        }
        $vehicle->delete();
        
        return redirect()->back()->with('success', 'Kendaraan berhasil dihapus.');
    }

    /**
     * Remove multiple resources from storage.
     */
    public function bulkDestroy(Request $request)
    {
        if (auth()->user()->isSuperAdmin()) abort(403, 'Unauthorized');

        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'exists:vehicles,id'
        ]);

        // TenantScope is active, so Vehicle::whereIn will only find vehicles from the user's own company
        $vehicles = Vehicle::with('images')->whereIn('id', $request->ids)->get();
        foreach ($vehicles as $vehicle) {
            foreach ($vehicle->images as $image) {
                if (Storage::disk('public')->exists($image->path)) {
                    Storage::disk('public')->delete($image->path);
                }
            }
            $vehicle->delete();
        }

        return redirect()->back()->with('success', count($request->ids) . ' kendaraan berhasil dihapus massal.');
    }
}
