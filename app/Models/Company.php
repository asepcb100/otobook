<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Company extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'nama_perusahaan',
        'logo',
        'alamat',
        'latitude',
        'longitude',
        'link_maps',
        'telepon',
        'email',
        'npwp',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'latitude' => 'decimal:7',
            'longitude' => 'decimal:7',
        ];
    }

    /**
     * Get all users belonging to this company.
     */
    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    /**
     * Get the admin user for this company.
     */
    public function adminUser()
    {
        return $this->hasOne(User::class)->whereHas('role', function($q) {
            $q->where('nama_role', 'Admin');
        });
    }

    /**
     * Get all vehicles belonging to this company.
     */
    public function vehicles(): HasMany
    {
        return $this->hasMany(Vehicle::class);
    }
}
