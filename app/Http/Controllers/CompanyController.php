<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class CompanyController extends Controller
{
    /**
     * Get or create the single company instance.
     */
    private function getCompany()
    {
        $user = auth()->user();
        if ($user && $user->company_id) {
            return Company::find($user->company_id);
        }

        $company = Company::first();
        if (!$company) {
            $company = Company::create([
                'nama_perusahaan' => 'My Fleet Company',
                'alamat' => '',
                'telepon' => '',
                'email' => '',
            ]);
        }
        return $company;
    }

    /**
     * Display the company profile or list of companies (if Super Admin).
     */
    public function show(Request $request)
    {
        $user = $request->user();
        
        if ($user && $user->role?->nama_role === 'Super Admin') {
            $query = Company::with('adminUser');
            
            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where('nama_perusahaan', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%");
            }
            
            $companies = $query->paginate(10)->withQueryString();
            
            return Inertia::render('Companies/Index', [
                'companies' => $companies,
                'filters' => $request->only(['search'])
            ]);
        }

        return Inertia::render('Companies/Show', [
            'company' => $this->getCompany()
        ]);
    }

    /**
     * Show detailed view of a specific company for Super Admin.
     */
    public function detail($id, Request $request)
    {
        $user = $request->user();
        if (!$user || $user->role?->nama_role !== 'Super Admin') {
            abort(403, 'Unauthorized action.');
        }

        $company = Company::findOrFail($id);
        
        $vehicles = Vehicle::where('company_id', $id)
            ->with(['documents'])
            ->get();

        return Inertia::render('Companies/Detail', [
            'company' => $company,
            'vehicles' => $vehicles,
        ]);
    }

    /**
     * Update company status (for Super Admin).
     */
    public function updateStatus(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || $user->role?->nama_role !== 'Super Admin') {
            abort(403, 'Unauthorized action.');
        }

        $validated = $request->validate([
            'status' => 'required|string|in:Aktif,Nonaktif',
        ]);

        $company = Company::findOrFail($id);
        $company->update(['status' => $validated['status']]);

        return redirect()->back()->with('success', 'Status perusahaan berhasil diperbarui.');
    }

    /**
     * Show the form for editing the company profile.
     */
    public function edit()
    {
        return Inertia::render('Companies/Edit', [
            'company' => $this->getCompany()
        ]);
    }

    /**
     * Update the company profile.
     */
    public function update(Request $request)
    {
        $company = $this->getCompany();

        $validated = $request->validate([
            'nama_perusahaan' => 'required|string|max:255',
            'email' => 'nullable|string|email|max:255',
            'telepon' => 'nullable|string|max:20',
            'alamat' => 'nullable|string',
            'npwp' => 'nullable|string|max:50',
            'logo' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('logo')) {
            if ($company->logo && Storage::disk('public')->exists($company->logo)) {
                Storage::disk('public')->delete($company->logo);
            }

            $file = $request->file('logo');
            $filename = time() . '_' . uniqid() . '.webp';

            if ($file->extension() !== 'webp' && extension_loaded('gd')) {
                $image = imagecreatefromstring(file_get_contents($file));
                if (!Storage::disk('public')->exists('companies')) {
                    Storage::disk('public')->makeDirectory('companies');
                }
                imagewebp($image, storage_path('app/public/companies/' . $filename), 85);
                imagedestroy($image);
                $validated['logo'] = 'companies/' . $filename;
            } else {
                $validated['logo'] = $file->store('companies', 'public');
            }
        }

        $company->update($validated);

        return redirect()->route('company.show')->with('success', 'Profil Perusahaan berhasil diperbarui.');
    }
}
