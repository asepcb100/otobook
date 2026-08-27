<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class ServiceItem extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'service_record_id',
        'nama_komponen',
        'biaya',
        'catatan',
    ];

    public function serviceRecord()
    {
        return $this->belongsTo(ServiceRecord::class);
    }
}
