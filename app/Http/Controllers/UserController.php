<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Role;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rules\Password;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = User::with(['role', 'company'])->latest();

        // Super Admin sees all users; others only see users from their own company
        if (!auth()->user()->isSuperAdmin()) {
            $query->where('company_id', auth()->user()->company_id);
        }

        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query->paginate(10)->withQueryString();

        return Inertia::render('Users/Index', [
            'users' => $users,
            'filters' => $request->only(['search'])
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $roles = Role::all();
        return Inertia::render('Users/Create', [
            'roles' => $roles
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'whatsapp' => 'nullable|string|max:20',
            'role_id' => 'required|exists:roles,id',
            'password' => ['required', \Illuminate\Validation\Rules\Password::defaults()],
            'image_avatar' => 'nullable|image|max:2048',
            'status' => 'nullable|string|in:Aktif,Nonaktif',
        ]);

        $validated['password'] = \Illuminate\Support\Facades\Hash::make($validated['password']);

        // Auto-assign company_id from the currently logged-in user (Admin creates users for their own company)
        if (!auth()->user()->isSuperAdmin()) {
            $validated['company_id'] = auth()->user()->company_id;
        }

        if ($request->hasFile('image_avatar')) {
            $file = $request->file('image_avatar');
            $image = @imagecreatefromstring(file_get_contents($file->getRealPath()));
            if ($image !== false) {
                $filename = 'avatars/' . uniqid() . '.webp';
                if (!\Illuminate\Support\Facades\Storage::disk('public')->exists('avatars')) {
                    \Illuminate\Support\Facades\Storage::disk('public')->makeDirectory('avatars');
                }
                imagewebp($image, storage_path('app/public/' . $filename), 85);
                imagedestroy($image);
                $validated['image_avatar'] = $filename;
            } else {
                $validated['image_avatar'] = $file->store('avatars', 'public');
            }
        }

        User::create($validated);

        return redirect()->route('users.index')->with('success', 'Pengguna berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        $user->load('role');
        return Inertia::render('Users/Show', [
            'user' => $user
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(User $user)
    {
        $roles = Role::all();
        return Inertia::render('Users/Edit', [
            'user' => $user,
            'roles' => $roles
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,'.$user->id,
            'whatsapp' => 'nullable|string|max:20',
            'role_id' => 'required|exists:roles,id',
            'password' => ['nullable', \Illuminate\Validation\Rules\Password::defaults()],
            'image_avatar' => 'nullable|image|max:2048',
            'status' => 'required|string|in:Aktif,Nonaktif',
        ]);

        if (empty($validated['password'])) {
            unset($validated['password']);
        } else {
            $validated['password'] = \Illuminate\Support\Facades\Hash::make($validated['password']);
        }

        if ($request->hasFile('image_avatar')) {
            if ($user->image_avatar) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($user->image_avatar);
            }
            $file = $request->file('image_avatar');
            $image = @imagecreatefromstring(file_get_contents($file->getRealPath()));
            if ($image !== false) {
                $filename = 'avatars/' . uniqid() . '.webp';
                if (!\Illuminate\Support\Facades\Storage::disk('public')->exists('avatars')) {
                    \Illuminate\Support\Facades\Storage::disk('public')->makeDirectory('avatars');
                }
                imagewebp($image, storage_path('app/public/' . $filename), 85);
                imagedestroy($image);
                $validated['image_avatar'] = $filename;
            } else {
                $validated['image_avatar'] = $file->store('avatars', 'public');
            }
        } elseif ($request->boolean('remove_avatar')) {
            if ($user->image_avatar) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($user->image_avatar);
            }
            $validated['image_avatar'] = null;
        }

        $user->update($validated);

        return redirect()->route('users.index')->with('success', 'Data pengguna berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        // Prevent self-deletion
        if ($user->id === auth()->id()) {
            return redirect()->back()->with('error', 'Anda tidak dapat menghapus akun Anda sendiri.');
        }

        $user->delete();
        return redirect()->back()->with('success', 'Pengguna berhasil dihapus.');
    }

    /**
     * Remove multiple resources from storage.
     */
    public function bulkDestroy(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'exists:users,id'
        ]);

        // Remove self from bulk delete list
        $ids = array_filter($request->ids, fn($id) => $id !== auth()->id());

        // Non-super-admin can only bulk delete users from their own company
        $query = User::whereIn('id', $ids);
        if (!auth()->user()->isSuperAdmin()) {
            $query->where('company_id', auth()->user()->company_id);
        }
        $query->delete();

        return redirect()->back()->with('success', count($ids) . ' pengguna berhasil dihapus massal.');
    }
}
