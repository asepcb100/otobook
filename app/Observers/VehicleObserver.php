<?php

namespace App\Observers;

use App\Models\Vehicle;

class VehicleObserver
{
    /**
     * Handle the Vehicle "creating" event.
     * Auto-assign company_id from the currently authenticated user.
     */
    public function creating(Vehicle $vehicle): void
    {
        if (auth()->check() && !$vehicle->company_id) {
            $vehicle->company_id = auth()->user()->company_id;
        }
    }
}
