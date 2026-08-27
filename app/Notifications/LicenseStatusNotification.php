<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class LicenseStatusNotification extends Notification
{
    use Queueable;

    public $company;
    public $status;

    /**
     * Create a new notification instance.
     */
    public function __construct($company, $status)
    {
        $this->company = $company;
        $this->status = $status;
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
        $messages = [
            'suspended' => 'Lisensi perusahaan Anda telah ditangguhkan. Fitur operasional dibatasi.',
            'inactive' => 'Lisensi perusahaan Anda nonaktif. Segera perbarui langganan Anda.',
            'active' => 'Lisensi perusahaan Anda telah diaktifkan kembali. Terima kasih!',
        ];

        return [
            'type' => 'license_status',
            'title' => 'Pembaruan Status Lisensi',
            'message' => $messages[$this->status] ?? 'Status lisensi perusahaan Anda telah berubah.',
            'url' => route('dashboard'), // Should point to a billing/profile page but dashboard is fine
            'icon' => 'shield',
            'color' => $this->status === 'active' ? 'green' : 'red'
        ];
    }
}
