<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Booking extends Model
{
    use HasUuids;

    protected $fillable = [
        'id', 'code', 'userId', 'activityId', 'date', 'time',
        'participants', 'contactName', 'contactPhone', 'contactEmail',
        'notes', 'insurance', 'amount', 'adminFee', 'insuranceFee',
        'total', 'status', 'checkedInAt'
    ];

    public function activity()
    {
        return $this->belongsTo(Activity::class, 'activityId');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'userId');
    }

    public function ticket()
    {
        return $this->hasOne(Ticket::class, 'bookingId');
    }

    public function payment()
    {
        return $this->hasOne(Payment::class, 'bookingId');
    }

    public function review()
    {
        return $this->hasOne(Review::class, 'bookingId');
    }
}
