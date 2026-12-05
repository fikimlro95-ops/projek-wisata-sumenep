<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Review extends Model
{
    use HasUuids;

    protected $fillable = [
        'id',
        'activityId',
        'userId',
        'bookingId',
        'rating',
        'comment',
        'photos',
    ];

    protected $casts = [
        'photos' => 'array',
        'rating' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'userId');
    }

    public function activity()
    {
        return $this->belongsTo(Activity::class, 'activityId');
    }

    public function booking()
    {
        return $this->belongsTo(Booking::class, 'bookingId');
    }
}
