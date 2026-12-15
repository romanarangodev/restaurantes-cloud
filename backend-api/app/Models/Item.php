<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Item extends ApiBaseModel
{
    protected $fillable = [
        'name',
        'description',
        'price',
        'image_path'
    ];

     public function sections()
    {
        return $this->belongsToMany(Section::class);
    }
}
