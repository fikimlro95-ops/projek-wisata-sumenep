<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Activity extends Model
{
    use HasUuids;

    protected $fillable = [
        'slug', 'name', 'category', 'description', 'price',
        'durationMin', 'capacityPerSlot', 'minParticipants',
        'rating', 'reviewCount', 'images', 'includes', 'safety',
        'badge', 'isFeatured', 'partnerId', 'destinationId'
    ];

    protected $casts = [
        'images' => 'array',
        'includes' => 'array',
        'safety' => 'array',
        'isFeatured' => 'boolean',
    ];

    public function destination()
    {
        return $this->belongsTo(Destination::class, 'destinationId');
    }

    public function partner()
    {
        return $this->belongsTo(Partner::class, 'partnerId');
    }

    public function schedules()
    {
        return $this->hasMany(Schedule::class, 'activityId');
    }

    public function reviews()
    {
        return $this->hasMany(Review::class, 'activityId');
    }
}
