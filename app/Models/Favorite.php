<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Favorite extends Model
{
    protected $table = 'favorites';
    public $incrementing = false;

    protected $fillable = [
        'userId',
        'activityId',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'userId');
    }

    public function activity()
    {
        return $this->belongsTo(Activity::class, 'activityId');
    }
}
