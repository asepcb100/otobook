<?php

namespace App\Http\Controllers;

use App\Models\ServiceRecord;
use App\Models\Vehicle;
use App\Models\Workshop;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class ServiceRecordController extends Controller
{
    public function index()
    {
        $serviceRecords = ServiceRecord::with(['vehicle', 'workshop', 'user'])->latest('tanggal')->get();

        return Inertia::render('ServiceRecords/Index', [
            'serviceRecords' => $serviceRecords,
        ]);
    }

    public function create(Request $request)
    {
        $vehicles = Vehicle::orderBy('merk')->get();
        $workshops = Workshop::orderBy('nama')->get();

        return Inertia::render('ServiceRecords/Form', [
            'vehicles' => $vehicles,
            'workshops' => $workshops,
            'defaultVehicleId' => $request->vehicle_id,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'workshop_id' => 'nullable|exists:workshops,id',
            'tanggal' => 'required|date',
            'jenis_servis' => 'required|in:rutin,insidental,suku_cadang,lain_lain',
            'km' => 'required|integer|min:0',
            'biaya' => 'required|numeric|min:0',
            'catatan' => 'nullable|string',
            'garansi_sampai' => 'nullable|date',
            'file_notas' => 'nullable|array',
            'file_notas.*' => 'image|mimes:jpeg,png,jpg|max:5120',
            'dokumentasi' => 'nullable|array',
            'dokumentasi.*' => 'image|mimes:jpeg,png,jpg|max:5120',
            'items' => 'nullable|array',
            'items.*.nama_komponen' => 'required|string',
            'items.*.biaya' => 'required|numeric|min:0',
            'items.*.catatan' => 'nullable|string',
        ]);

        DB::beginTransaction();
        try {
            if ($request->hasFile('file_notas')) {
                $paths = [];
                foreach ($request->file('file_notas') as $file) {
                    $paths[] = $file->store('service_notes', 'public');
                }
                $validated['file_notas'] = $paths;
            }

            if ($request->hasFile('dokumentasi')) {
                $docPaths = [];
                foreach ($request->file('dokumentasi') as $file) {
                    $docPaths[] = $file->store('service_docs', 'public');
                }
                $validated['dokumentasi'] = $docPaths;
            }

            $validated['user_id'] = auth()->id();

            $serviceRecord = ServiceRecord::create($validated);

            if (!empty($validated['items'])) {
                foreach ($validated['items'] as $item) {
                    $serviceRecord->items()->create($item);
                }
            }

            DB::commit();
            return redirect()->route('service-records.show', $serviceRecord->id)->with('message', 'Riwayat servis berhasil dicatat.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Terjadi kesalahan saat menyimpan data: ' . $e->getMessage());
        }
    }

    public function edit(ServiceRecord $serviceRecord)
    {
        $serviceRecord->load('items');
        $vehicles = Vehicle::orderBy('merk')->get();
        $workshops = Workshop::orderBy('nama')->get();

        return Inertia::render('ServiceRecords/Form', [
            'vehicles' => $vehicles,
            'workshops' => $workshops,
            'serviceRecord' => $serviceRecord,
        ]);
    }

    public function update(Request $request, ServiceRecord $serviceRecord)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'workshop_id' => 'nullable|exists:workshops,id',
            'tanggal' => 'required|date',
            'jenis_servis' => 'required|in:rutin,insidental,suku_cadang,lain_lain',
            'km' => 'required|integer|min:0',
            'biaya' => 'required|numeric|min:0',
            'catatan' => 'nullable|string',
            'garansi_sampai' => 'nullable|date',
            'existing_file_notas' => 'nullable|array',
            'existing_dokumentasi' => 'nullable|array',
            'file_notas' => 'nullable|array',
            'file_notas.*' => 'image|mimes:jpeg,png,jpg|max:5120',
            'dokumentasi' => 'nullable|array',
            'dokumentasi.*' => 'image|mimes:jpeg,png,jpg|max:5120',
            'items' => 'nullable|array',
            'items.*.nama_komponen' => 'required|string',
            'items.*.biaya' => 'required|numeric|min:0',
            'items.*.catatan' => 'nullable|string',
        ]);

        DB::beginTransaction();
        try {
            $validated['dokumentasi'] = $request->existing_dokumentasi ?? [];
            if ($request->hasFile('dokumentasi')) {
                foreach ($request->file('dokumentasi') as $file) {
                    $validated['dokumentasi'][] = $file->store('service_docs', 'public');
                }
            }

            $validated['file_notas'] = $request->existing_file_notas ?? [];
            if ($request->hasFile('file_notas')) {
                foreach ($request->file('file_notas') as $file) {
                    $validated['file_notas'][] = $file->store('service_notes', 'public');
                }
            }

            unset($validated['existing_file_notas']);
            unset($validated['existing_dokumentasi']);

            $serviceRecord->update($validated);

            // Resync items
            $serviceRecord->items()->delete();
            if (!empty($validated['items'])) {
                foreach ($validated['items'] as $item) {
                    $serviceRecord->items()->create($item);
                }
            }

            DB::commit();
            return redirect()->route('service-records.show', $serviceRecord->id)->with('message', 'Riwayat servis berhasil diperbarui.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Terjadi kesalahan saat memperbarui data: ' . $e->getMessage());
        }
    }

    public function show(ServiceRecord $serviceRecord)
    {
        $serviceRecord->load(['vehicle', 'workshop', 'items']);

        return Inertia::render('ServiceRecords/Show', [
            'serviceRecord' => $serviceRecord,
        ]);
    }

    public function destroy(ServiceRecord $serviceRecord)
    {
        if ($serviceRecord->file_notas) {
            foreach ($serviceRecord->file_notas as $path) {
                Storage::disk('public')->delete($path);
            }
        }
        $serviceRecord->delete();

        return redirect()->route('service-records.index')->with('message', 'Riwayat servis berhasil dihapus.');
    }
}
