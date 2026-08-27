<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Role;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class RegisterCompanyController extends Controller
{
    /**
     * Show the company registration form.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/RegisterCompany');
    }

    /**
     * Handle company registration:
     * 1. Create the Company
     * 2. Create the Admin user linked to that company
     * 3. Auto-login the new admin
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'nama_perusahaan'  => 'required|string|max:255',
            'nama_admin'       => 'required|string|max:255',
            'email'            => 'required|string|email|max:255|unique:users',
            'password'         => ['required', 'confirmed', Password::defaults()],
        ]);

        // 1. Create Company
        $company = Company::create([
            'nama_perusahaan' => $request->nama_perusahaan,
        ]);

        // 2. Find Admin role
        $adminRole = Role::where('nama_role', 'Admin')->first();

        // 3. Create Admin user for this company
        $user = User::create([
            'name'       => $request->nama_admin,
            'email'      => $request->email,
            'password'   => Hash::make($request->password),
            'company_id' => $company->id,
            'role_id'    => $adminRole?->id,
        ]);

        event(new Registered($user));

        // 4. Auto-login
        Auth::login($user);

        return redirect()->route('dashboard')->with('success', 'Selamat datang! Perusahaan Anda berhasil didaftarkan.');
    }
}
