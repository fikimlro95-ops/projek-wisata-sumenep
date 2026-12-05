<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Destination extends Model
{
    use HasUuids;

    protected $fillable = [
        'slug', 'name', 'city', 'province', 'island', 
        'description', 'image', 'rating', 'reviewCount', 
        'lat', 'lng', 'maps_url', 'navigasi_url', 'status_koordinat'
    ];

    public function activities()
    {
        return $this->hasMany(Activity::class, 'destinationId');
    }
}
