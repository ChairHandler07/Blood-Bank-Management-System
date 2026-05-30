<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Donation extends Model
{
    public function client()
{
    return $this->belongsTo(User::class, 'client_id');
}

public function staff()
{
    return $this->belongsTo(User::class, 'staff_id');
}

}
