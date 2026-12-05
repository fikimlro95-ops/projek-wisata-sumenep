<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Withdrawal extends Model
{
    use HasUuids;

    protected $fillable = [
        'partnerId',
        'referenceCode',
        'amount',
        'adminFee',
        'netAmount',
        'bankName',
        'bankAccountNumber',
        'bankAccountName',
        'status',
        'notes',
        'disbursedAt',
    ];

    protected $casts = [
        'disbursedAt' => 'datetime',
        'amount' => 'integer',
        'adminFee' => 'integer',
        'netAmount' => 'integer',
    ];

    public function partner()
    {
        return $this->belongsTo(Partner::class, 'partnerId');
    }
}
