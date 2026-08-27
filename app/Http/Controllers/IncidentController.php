<?php

namespace App\Http\Controllers;

use App\Models\Incident;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class IncidentController extends Controller
{
    public function index()
    {
        $incidents = Incident::with(['vehicle', 'user'])->latest('tanggal_kejadian')->get();

        return Inertia::render('Incidents/Index', [
            'incidents' => $incidents,
        ]);
    }

    public function create(Request $request)
    {
        $vehicles = Vehicle::orderBy('merk')->get();

        return Inertia::render('Incidents/Form', [
            'vehicles' => $vehicles,
            'defaultVehicleId' => $request->vehicle_id,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'tanggal_kejadian' => 'required|date',
            'lokasi' => 'required|string|max:255',
            'jenis_insiden' => 'required|in:kecelakaan,kerusakan_ringan,tilang,lain_lain',
            'keparahan' => 'required|in:ringan,sedang,berat',
            'deskripsi' => 'nullable|string',
            'status_klaim' => 'required|in:tidak_diklaim,diajukan,diproses,selesai,ditolak',
            'biaya_kerugian' => 'nullable|numeric|min:0',
            'foto' => 'nullable|array',
            'foto.*' => 'image|mimes:jpeg,png,jpg|max:5120',
        ]);

        DB::beginTransaction();
        try {
            if ($request->hasFile('foto')) {
                $paths = [];
                foreach ($request->file('foto') as $file) {
                    $paths[] = $file->store('incidents', 'public');
                }
                $validated['foto'] = $paths;
            }

            $validated['user_id'] = auth()->id();

            $incident = Incident::create($validated);

            DB::commit();
            return redirect()->route('incidents.show', $incident->id)->with('message', 'Insiden berhasil dicatat.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Terjadi kesalahan saat menyimpan data: ' . $e->getMessage());
        }
    }

    public function show(Incident $incident)
    {
        $incident->load(['vehicle', 'user']);

        return Inertia::render('Incidents/Show', [
            'incident' => $incident,
        ]);
    }

    public function edit(Incident $incident)
    {
        $vehicles = Vehicle::orderBy('merk')->get();

        return Inertia::render('Incidents/Form', [
            'vehicles' => $vehicles,
            'incident' => $incident,
        ]);
    }

    public function update(Request $request, Incident $incident)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'tanggal_kejadian' => 'required|date',
            'lokasi' => 'required|string|max:255',
            'jenis_insiden' => 'required|in:kecelakaan,kerusakan_ringan,tilang,lain_lain',
            'keparahan' => 'required|in:ringan,sedang,berat',
            'deskripsi' => 'nullable|string',
            'status_klaim' => 'required|in:tidak_diklaim,diajukan,diproses,selesai,ditolak',
            'biaya_kerugian' => 'nullable|numeric|min:0',
            'existing_foto' => 'nullable|array',
            'foto' => 'nullable|array',
            'foto.*' => 'image|mimes:jpeg,png,jpg|max:5120',
        ]);

        DB::beginTransaction();
        try {
            $validated['foto'] = $request->existing_foto ?? [];
            
            if ($request->hasFile('foto')) {
                foreach ($request->file('foto') as $file) {
                    $validated['foto'][] = $file->store('incidents', 'public');
                }
            }

            unset($validated['existing_foto']);

            $incident->update($validated);

            DB::commit();
            return redirect()->route('incidents.show', $incident->id)->with('message', 'Data insiden berhasil diperbarui.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Terjadi kesalahan saat memperbarui data: ' . $e->getMessage());
        }
    }

    public function destroy(Incident $incident)
    {
        if (!empty($incident->foto)) {
            foreach ($incident->foto as $path) {
                Storage::disk('public')->delete($path);
            }
        }
        $incident->delete();

        return redirect()->route('incidents.index')->with('message', 'Data insiden berhasil dihapus.');
    }
}
