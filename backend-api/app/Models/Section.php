<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Section extends ApiBaseModel
{
    protected $fillable = [
        'title',
        'menu_id'
    ];

    public function items(){
        return $this->belongsToMany(Item::class)->withTimestamps();
    }

    public function menu()
    {
        return $this->belongsTo(Menu::class);
    }

    /* public function items()
    {
        return $this->belongsToMany(Item::class)
                    ->withPivot('order');
    } */
}
