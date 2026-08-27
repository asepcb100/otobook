<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class IncidentReportedNotification extends Notification
{
    use Queueable;

    public $incident;
    public $vehicle;
    public $user;

    /**
     * Create a new notification instance.
     */
    public function __construct($incident, $vehicle, $user)
    {
        $this->incident = $incident;
        $this->vehicle = $vehicle;
        $this->user = $user;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'incident_reported',
            'title' => 'Laporan Insiden Baru',
            'message' => "Pengemudi {$this->user->name} melaporkan insiden baru untuk kendaraan {$this->vehicle->plat_nomor}.",
            'url' => route('incidents.show', $this->incident->id),
            'icon' => 'alert-triangle',
            'color' => 'orange'
        ];
    }
}
