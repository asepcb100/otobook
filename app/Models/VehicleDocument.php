<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class VehicleDocument extends Model
{
    use HasFactory, HasUuids;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'vehicle_id',
        'jenis',
        'nomor',
        'tanggal_terbit',
        'tanggal_expired',
        'catatan',
    ];

    protected $casts = [
        'tanggal_terbit' => 'date',
        'tanggal_expired' => 'date',
    ];

    protected $appends = ['status', 'sisa_hari'];

    /**
     * Status accessor: expired, warning (<=30 hari), active
     */
    public function getStatusAttribute(): string
    {
        $today = Carbon::today();
        $expired = Carbon::parse($this->tanggal_expired);

        if ($expired->lt($today)) {
            return 'expired';
        }

        if ($expired->diffInDays($today) <= 30) {
            return 'warning';
        }

        return 'active';
    }

    /**
     * Sisa hari hingga expired
     */
    public function getSisaHariAttribute(): int
    {
        $today = Carbon::today();
        $expired = Carbon::parse($this->tanggal_expired);
        return $today->diffInDays($expired, false); // negative if already expired
    }

    public function vehicle()
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function images()
    {
        return $this->hasMany(VehicleDocumentImage::class)->orderBy('is_utama', 'desc');
    }
}
