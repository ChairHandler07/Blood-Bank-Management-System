<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Inventory extends Model
{
    use HasFactory;

    // ADD THIS ARRAY: This tells Laravel it is safe to insert data here
    protected $fillable = [
        'blood_group',
        'volume_ml',
        'donation_date',
        'expiry_date',
        'status',
    ];
}