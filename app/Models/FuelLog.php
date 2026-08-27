<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use App\Models\Scopes\TenantScope;

class FuelLog extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'company_id',
        'vehicle_id',
        'fuel_type_id',
        'user_id',
        'tanggal',
        'liter',
        'harga_per_liter',
        'total_biaya',
        'km',
        'lokasi_spbu',
        'foto_struk',
        'catatan',
    ];

    protected $casts = [
        'tanggal' => 'date',
        'liter' => 'float',
    ];

    /**
     * The "booted" method of the model.
     */
    protected static function booted(): void
    {
        static::addGlobalScope(new TenantScope());
        
        static::creating(function ($model) {
            if (auth()->check() && !$model->company_id) {
                $model->company_id = auth()->user()->company_id;
            }
        });
    }

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function vehicle()
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function fuelType()
    {
        return $this->belongsTo(FuelType::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
