<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MenuResource extends JsonResource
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
            'tipo'=>$this->type,
            'horario'=>$this->schedule,
            //'user'=>$this->user, //esta es la relacion definida en el modelo Task
            //'user'=>$this->whenLoaded('user'), // sin usar el UserResource
            //'sections'=>SectionResource::make($this->whenLoaded('sections')),
            //'sections'=>$this->sections, //esta es la relacion definida en el modelo Task
             //'sections' => SectionResource::collection($this->whenLoaded('sections')),
             'secciones' => SectionResource::collection($this->sections),
            //'created_at'=>$this->created_at,
            //'updated_at'=>$this->updated_at
        ];
    }
}
