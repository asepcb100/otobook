<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UsageLog extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'company_id',
        'vehicle_id',
        'user_id',
        'tanggal',
        'tujuan',
        'keperluan',
        'km_awal',
        'km_akhir',
        'status',
        'catatan',
    ];

    protected $casts = [
        'tanggal' => 'date',
        'km_awal' => 'integer',
        'km_akhir' => 'integer',
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function vehicle(): BelongsTo
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
