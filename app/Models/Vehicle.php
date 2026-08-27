<?php

namespace App\Models;

use App\Models\Scopes\TenantScope;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Vehicle extends Model
{
    use HasFactory, HasUuids;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'company_id',
        'plat_nomor',
        'merk',
        'model',
        'warna',
        'tahun',
        'jenis',
        'status',
        'catatan',
    ];

    /**
     * Apply TenantScope automatically on all queries.
     */
    protected static function booted(): void
    {
        static::addGlobalScope(new TenantScope());
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function images()
    {
        return $this->hasMany(VehicleImage::class);
    }

    public function documents()
    {
        return $this->hasMany(VehicleDocument::class)->orderBy('tanggal_expired', 'asc');
    }

    public function usageLogs()
    {
        return $this->hasMany(UsageLog::class)->orderBy('tanggal', 'desc');
    }
}
