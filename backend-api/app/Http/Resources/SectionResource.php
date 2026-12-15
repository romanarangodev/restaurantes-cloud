<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SectionResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        //return parent::toArray($request);
        return [
            'id'=>$this->id,
            'titulo'=>$this->title,
            //'user'=>$this->user, //esta es la relacion definida en el modelo Task
            //'user'=>$this->whenLoaded('user'), // sin usar el UserResource
            //'items'=>ItemResource::collection($this->whenLoaded('items')),
             'menu_id'=>$this->menu_id, //esta es la relacion definida en el modelo Task
             //'menu'=>MenuResource::make($this->menu),
             'items' => ItemResource::collection($this->items),

             //'items'=>$this->whenLoaded('items'), // sin usar el UserResource
            //'created_at'=>$this->created_at,
            //'updated_at'=>$this->updated_at
        ];
    }
}
