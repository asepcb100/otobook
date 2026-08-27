<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Incident extends Model
{
    use HasFactory, HasUuids;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'vehicle_id',
        'user_id',
        'tanggal_kejadian',
        'lokasi',
        'jenis_insiden',
        'keparahan',
        'deskripsi',
        'status_klaim',
        'biaya_kerugian',
        'foto',
    ];

    protected $casts = [
        'tanggal_kejadian' => 'date',
        'foto' => 'array',
    ];

    public function vehicle()
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
