<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;

class Task extends ApiBaseModel
{
    use HasFactory;
    protected $fillable=[
        'body',
        'user_id'
    ];


    //relaciones con la tabla Users
    //tiene una relacion de uno con usuarios
    public function user(){
        return $this->belongsTo(User::class);
    }
}
