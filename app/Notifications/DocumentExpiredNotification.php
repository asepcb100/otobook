<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class DocumentExpiredNotification extends Notification
{
    use Queueable;

    public $document;
    public $vehicle;

    /**
     * Create a new notification instance.
     */
    public function __construct($document, $vehicle)
    {
        $this->document = $document;
        $this->vehicle = $vehicle;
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
            'type' => 'document_expired',
            'title' => 'Dokumen Kedaluwarsa!',
            'message' => "Dokumen {$this->document->nama_dokumen} untuk kendaraan {$this->vehicle->plat_nomor} telah kedaluwarsa pada " . date('d M Y', strtotime($this->document->tanggal_kedaluwarsa)) . ".",
            'url' => route('vehicle-documents.show', $this->document->id),
            'icon' => 'alert-circle',
            'color' => 'red'
        ];
    }
}
