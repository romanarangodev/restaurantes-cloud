<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Models\Scopes\FilterScope;
use App\Models\Scopes\IncludeScope;
use App\Models\Scopes\SelectScope;
use App\Models\Scopes\SortScope;
use Illuminate\Database\Eloquent\Builder;

class ApiBaseModel extends Model
{
    protected static function booted():void{
        static::addGlobalScopes([
            FilterScope::class,
            SelectScope::class,
            SortScope::class,
            IncludeScope::class
        ]);
    }

    //SCOPE LOCAL
    /*
    Defining a Local Scope:
    To define a local scope, you create a public method within your Eloquent model. The method name must be prefixed with scope, followed by the desired name of your scope in camel case. This method will automatically receive an instance of the Illuminate\Database\Eloquent\Builder class as its first argument, allowing you to chain query builder methods.
    */
    public function scopeGetOrPaginate(Builder $query){
        if(request('perPage')){
            return $query->paginate(request('perPage'));
        }

        return $query->get();
    }

}
