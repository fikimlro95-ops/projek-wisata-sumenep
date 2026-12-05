<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Schedule extends Model
{
    use HasUuids;

    protected $fillable = [
        'activityId', 'date', 'time', 'capacity', 'booked', 'price', 'status'
    ];

    public function activity()
    {
        return $this->belongsTo(Activity::class, 'activityId');
    }
}
