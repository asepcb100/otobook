<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckLicenseActive
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        // If user is not logged in, let standard auth handle it
        if (!$user) {
            return $next($request);
        }

        // Allow Super Admin to bypass this check entirely
        if ($user->role && $user->role->nama_role === 'Super Admin') {
            return $next($request);
        }

        // If user belongs to a company, check the company's status
        if ($user->company && $user->company->status !== 'Aktif') {
            // Block access if it's an API/AJAX request
            if ($request->wantsJson() || $request->isXmlHttpRequest()) {
                return response()->json(['message' => 'Akses ditolak. Masa berlangganan perusahaan Anda telah berakhir atau dinonaktifkan.'], 403);
            }

            // Redirect back to dashboard for web requests
            return redirect()->route('dashboard')->with('error', 'Akses dibatasi. Harap perbarui paket langganan Anda untuk kembali menggunakan fitur ini.');
        }

        return $next($request);
    }
}
