<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Refund extends Model
{
    use HasUuids;

    protected $fillable = [
        'id',
        'bookingId',
        'userId',
        'reason',
        'detail',
        'amount',
        'status',
        'resolvedAt',
    ];

    protected $casts = [
        'amount' => 'integer',
        'resolvedAt' => 'datetime',
    ];

    public function booking()
    {
        return $this->belongsTo(Booking::class, 'bookingId');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'userId');
    }
}
