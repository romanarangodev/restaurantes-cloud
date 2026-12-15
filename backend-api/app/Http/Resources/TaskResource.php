<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TaskResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'=>$this->id,
            'body'=>$this->body,
            //'user'=>$this->user, //esta es la relacion definida en el modelo Task
            //'user'=>$this->whenLoaded('user'), // sin usar el UserResource
            'user'=>UserResource::make($this->whenLoaded('user')),
            'created_at'=>$this->created_at,
            'updated_at'=>$this->updated_at
        ];
    }
}
