<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use App\Models\Scopes\TenantScope;

class ServiceRecord extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'company_id',
        'vehicle_id',
        'workshop_id',
        'tanggal',
        'jenis_servis',
        'km',
        'biaya',
        'catatan',
        'file_notas',
        'garansi_sampai',
        'user_id',
        'dokumentasi',
    ];

    protected $casts = [
        'tanggal' => 'date',
        'garansi_sampai' => 'date',
        'file_notas' => 'array',
        'dokumentasi' => 'array',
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

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function vehicle()
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function workshop()
    {
        return $this->belongsTo(Workshop::class);
    }

    public function items()
    {
        return $this->hasMany(ServiceItem::class);
    }
}
