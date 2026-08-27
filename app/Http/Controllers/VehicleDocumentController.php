<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use App\Models\VehicleDocument;
use App\Models\VehicleDocumentImage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class VehicleDocumentController extends Controller
{
    /**
     * Display a listing of all documents across all vehicles.
     */
    public function index(Request $request)
    {
        $query = VehicleDocument::with([
            'vehicle',
            'images' => fn($q) => $q->where('is_utama', true)
        ])->orderBy('tanggal_expired', 'asc');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('jenis', 'like', "%{$search}%")
                  ->orWhere('nomor', 'like', "%{$search}%")
                  ->orWhereHas('vehicle', fn($vq) => $vq->where('plat_nomor', 'like', "%{$search}%")->orWhere('merk', 'like', "%{$search}%"));
            });
        }

        if ($request->filled('status')) {
            $status = $request->input('status');
            $today = now()->toDateString();
            $warning = now()->addDays(30)->toDateString();

            if ($status === 'expired') {
                $query->whereDate('tanggal_expired', '<', $today);
            } elseif ($status === 'warning') {
                $query->whereDate('tanggal_expired', '>=', $today)
                      ->whereDate('tanggal_expired', '<=', $warning);
            } elseif ($status === 'active') {
                $query->whereDate('tanggal_expired', '>', $warning);
            }
        }

        if ($request->filled('jenis')) {
            $query->where('jenis', $request->input('jenis'));
        }

        $documents = $query->paginate(15)->withQueryString();

        return Inertia::render('Documents/Index', [
            'documents' => $documents,
            'filters' => $request->only(['search', 'status', 'jenis']),
        ]);
    }

    /**
     * Store a newly created document.
     */
    public function store(Request $request, Vehicle $vehicle)
    {
        $validated = $request->validate([
            'jenis' => 'required|string|max:100',
            'nomor' => 'nullable|string|max:100',
            'tanggal_terbit' => 'nullable|date',
            'tanggal_expired' => 'required|date',
            'catatan' => 'nullable|string',
            'fotos' => 'nullable|array',
            'fotos.*' => 'nullable|image|max:3072',
            'is_utama_index' => 'nullable|integer',
        ]);

        $document = $vehicle->documents()->create($validated);

        if ($request->hasFile('fotos')) {
            $this->handleImageUploads($request, $document);
        }

        return redirect()->route('vehicles.show', $vehicle->id)
            ->with('success', 'Dokumen berhasil ditambahkan.');
    }

    /**
     * Update the specified document.
     */
    public function update(Request $request, Vehicle $vehicle, VehicleDocument $document)
    {
        $validated = $request->validate([
            'jenis' => 'required|string|max:100',
            'nomor' => 'nullable|string|max:100',
            'tanggal_terbit' => 'nullable|date',
            'tanggal_expired' => 'required|date',
            'catatan' => 'nullable|string',
            'fotos' => 'nullable|array',
            'fotos.*' => 'nullable|image|max:3072',
            'remove_image_ids' => 'nullable|array',
            'utama_id' => 'nullable|string',
        ]);

        $document->update($validated);

        // Reset all utama flags
        $document->images()->update(['is_utama' => false]);

        $utamaId = $request->input('utama_id');
        if ($utamaId && !str_starts_with($utamaId, 'new_')) {
            $document->images()->where('id', $utamaId)->update(['is_utama' => true]);
        }

        // Remove deleted photos
        if ($request->has('remove_image_ids')) {
            $toRemove = $document->images()->whereIn('id', $request->remove_image_ids)->get();
            foreach ($toRemove as $img) {
                if (Storage::disk('public')->exists($img->path)) {
                    Storage::disk('public')->delete($img->path);
                }
                $img->delete();
            }
        }

        // Add new photos
        if ($request->hasFile('fotos')) {
            $this->handleImageUploads($request, $document, $utamaId);
        }

        // Fallback: set first image as utama if none selected
        if ($document->images()->where('is_utama', true)->count() === 0) {
            $first = $document->images()->first();
            if ($first) $first->update(['is_utama' => true]);
        }

        return redirect()->route('vehicles.show', $vehicle->id)
            ->with('success', 'Dokumen berhasil diperbarui.');
    }

    /**
     * Remove the specified document.
     */
    public function destroy(Vehicle $vehicle, VehicleDocument $document)
    {
        foreach ($document->images as $img) {
            if (Storage::disk('public')->exists($img->path)) {
                Storage::disk('public')->delete($img->path);
            }
        }
        $document->delete();

        return redirect()->back()->with('success', 'Dokumen berhasil dihapus.');
    }

    /**
     * Helper: upload images and convert to WebP
     */
    private function handleImageUploads(Request $request, VehicleDocument $document, ?string $utamaId = null): void
    {
        $files = $request->file('fotos');
        $isUtamaIndex = (int) $request->input('is_utama_index', 0);

        foreach ($files as $index => $file) {
            if (!$file) continue;

            $image = @imagecreatefromstring(file_get_contents($file->getRealPath()));
            if ($image !== false) {
                $filename = 'documents/' . uniqid() . '.webp';
                if (!Storage::disk('public')->exists('documents')) {
                    Storage::disk('public')->makeDirectory('documents');
                }
                imagewebp($image, storage_path('app/public/' . $filename), 85);
                imagedestroy($image);
                $path = $filename;
            } else {
                $path = $file->store('documents', 'public');
            }

            $isThisUtama = $utamaId
                ? ($utamaId === "new_{$index}")
                : ($index === $isUtamaIndex);

            $document->images()->create([
                'path' => $path,
                'is_utama' => $isThisUtama,
            ]);
        }
    }
}
