<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use \Illuminate\Database\Eloquent\Concerns\HasUuids;

    protected $guarded = [];

    protected $casts = [
        'amount' => 'integer',
        'paidAt' => 'datetime',
        'expiresAt' => 'datetime',
    ];

    public function booking()
    {
        return $this->belongsTo(Booking::class, 'bookingId');
    }
}
