<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ItemResource;
use App\Models\Item;
use Illuminate\Http\Request;
use App\Events\MenuUpdated;

class ItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $items=Item::getOrPaginate();
         $data=[
            'status'=>'success',
            'code'=>200,
            'data'=>ItemResource::collection($items)
        ];

        return response()->json($data,200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $datos=$request->validate([
            'name'=>'required|string|max:255|unique:items,name',
            'description'=>'string|nullable',
            'price'=>'numeric|nullable',
            'image_path'=>'string|nullable'
        ]);
        //return $data;
        $item=Item::create($datos);
        //return new ItemResource($item);
        //return ItemResource::make($item);

        $data=[
            'status'=>'success',
            'code'=>201,
            'data'=>ItemResource::make($item)
        ];

        return response()->json($data,201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Item $item)
    {
        $data=[
            'status'=>'success',
            'code'=>200,
            'data'=>ItemResource::make($item)
        ];

        return response()->json($data,200);
        //return ItemResource::make($item);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Item $item)
    {
       $datos=$request->validate([
            'name'=>'required|string|max:255',
            'description'=>'string|nullable',
            'price'=>'numeric|nullable',
            'image_path'=>'string|nullable'
        ]);
        $item->update($datos);


        $section = $item->sections()
        ->with('menu')
        ->first();

        if ($section) {
            event(new MenuUpdated($section->menu_id));
        }

        $data=[
            'status'=>'success',
            'code'=>200,
            'data'=>ItemResource::make($item)
        ];

        return response()->json($data,200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Item $item)
    {
        $item->delete();
        return response()->noContent();
    }
}
