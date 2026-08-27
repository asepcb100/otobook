<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Vehicle;
use App\Models\VehicleDocument;

class SearchController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function index(Request $request)
    {
        $query = $request->input('q', '');

        $vehicles = collect();
        $documents = collect();

        if (!empty($query)) {
            // Search in Vehicles (Plat Nomor, Merk, Tipe, Status)
            $vehicles = Vehicle::query()
                ->where(function($q) use ($query) {
                    $q->where('plat_nomor', 'like', "%{$query}%")
                      ->orWhere('merk', 'like', "%{$query}%")
                      ->orWhere('tipe', 'like', "%{$query}%")
                      ->orWhere('status', 'like', "%{$query}%");
                })
                ->take(10)
                ->get();

            // Search in Documents (Nama Dokumen, Nomor Dokumen)
            $documents = VehicleDocument::with('vehicle')
                ->where(function($q) use ($query) {
                    $q->where('nama_dokumen', 'like', "%{$query}%")
                      ->orWhere('nomor_dokumen', 'like', "%{$query}%");
                })
                ->take(10)
                ->get();
        }

        return Inertia::render('Search', [
            'query' => $query,
            'results' => [
                'vehicles' => $vehicles,
                'documents' => $documents,
            ],
        ]);
    }
}
