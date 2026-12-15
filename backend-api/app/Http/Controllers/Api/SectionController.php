<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\SectionResource;
use App\Models\Item;
use App\Models\Section;
use Illuminate\Http\Request;
use App\Events\MenuUpdated;

class SectionController extends Controller
{

public function addItems(Request $request, Section $section){
    $datos=$request->validate([
        'items'=>'required|array|min:1',
        'items.*' => ['integer', 'exists:items,id'],
    ]);

    $section->items()->syncWithoutDetaching($request->items);
    event(new MenuUpdated($section->menu_id));

    //\Log::info('MenuUpdated enviado');
//event(new MenuUpdated($section->menu_id));

    //$section->load('items');
    //return SectionResource::make($section);
    return response()->json([
        'status' => 'success',
        'message' => 'Items agregados correctamente'
    ]);

    //return $datos;
}

public function removeItem(Section $section, Item $item)
{
    $section->items()->detach($item->id);
    event(new MenuUpdated($section->menu_id));

    return response()->json([
        'status' => 'success',
        'message' => 'Item eliminado de la sección correctamente'
    ]);
}
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
         $sections=Section::getOrPaginate();
         $data=[
            'status'=>'success',
            'code'=>200,
            'data'=>SectionResource::collection($sections)
        ];

        return response()->json($data,200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Section $section)
    {
        return SectionResource::make($section);
        $data=[
            'status'=>'success',
            'code'=>200,
            'data'=>SectionResource::make($section)
        ];

        return response()->json($data,200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Section $section)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Section $section)
    {
        //
    }
}
