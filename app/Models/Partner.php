<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Partner extends Model
{
    use HasUuids;

    protected $fillable = [
        'slug', 'name', 'ownerName', 'email', 'phone', 
        'location', 'description', 'status', 'rating', 
        'documentUrl', 'avatarUrl', 'logoColor',
        'bankName', 'bankAccountNumber', 'bankAccountName'
    ];

    public function activities()
    {
        return $this->hasMany(Activity::class, 'partnerId');
    }

    public function withdrawals()
    {
        return $this->hasMany(Withdrawal::class, 'partnerId')->orderBy('created_at', 'desc');
    }
}
