<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class TaskController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('auth:api', except: ['index','show','destroy']),
        ];
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //usamos el helper request para extraer los paranetros de la url
        //$tasks=Task::all();

        //se usaba esto antes de usar los scopes
        //$tasks=Task::query();

        /*
        Using a Local Scope:
Once defined, you can apply local scopes to your Eloquent queries by simply calling the scope method on your model or query builder instance. When calling a local scope, you omit the scope prefix.
In this case I created a method in Task model with the name scopeGetOrPaginate()
        */
        $tasks=Task::getOrPaginate();

        //carga los datos de las relaciones
        //par este caso se creo una relacion con users y se le llamo user
        //ese es el nombre que se uso
        //$tasks=$tasks->with('user');

        //Aplicar filtros
        /* if (request('filters')) {

            $filters=request('filters');

            foreach ($filters as $field => $conditions) {

                foreach ($conditions as $operator => $value) {
                    if (in_array($operator,['=','>','<','>=','<=','!='])) {
                         $tasks->where($field,$operator,$value);
                    }
                    if ($operator=='like') {
                        $tasks->where($field,'like',"%$value%");
                    }


                }

            }

        } */

        //Aplicar selects
        /* if (request('select')) {
            $select=request('select');
            $selectArray=explode(',',$select);
            $tasks->select($selectArray);
        } */

        //aplicar ordenamiento
        /* if (request('sort')) {
            $sortfields=explode(',',request('sort'));
            foreach ($sortfields as $sortField) {
                $direction='asc';
                if (substr($sortField,0,1)=='-') {
                    $direction='desc';
                    $sortField=substr($sortField,1);
                }
                $tasks->orderBy($sortField,$direction);
            }
        } */

        //aplicar relaciones
        /* if (request('include')) {
            $include=explode(',',request('include'));
            $tasks=$tasks->with($include);
        } */

        //aplicar paginacion
        /* if (request('perPage')) {
            $tasks=$tasks->paginate(request('perPage'));
        } else {
            $tasks=$tasks->get();
        } */

        //sin usar el TaskResource
        //return response()->json($tasks);

        //return TaskResource::collection($tasks);
        $data=[
            'status'=>'success',
            'code'=>200,
            'data'=>TaskResource::collection($tasks)
        ];

        return response()->json($data,200);

        /* va a devolver
        la salida de los datos estan configurados en TaskResource y UserResource
        {
            "data": [
                {
                    "id": 101,
                    "body": "Este es un contenido de prueba desde postman con api y auth",
                    "user": {
                        "id": 2,
                        "name": "zeus",
                        "email": "zeus@gmail.com",
                        "created_at": "2025-08-26T21:18:47.000000Z",
                        "updated_at": "2025-08-26T21:18:47.000000Z"
                    },
                    "created_at": null,
                    "updated_at": null
                },
                {
                    "id": 103,
                    "body": "Este es un contenido de prueba2 desde postman",
                    "user": {
                        "id": 1,
                        "name": "Roman",
                        "email": "roman@example.com",
                        "created_at": "2025-08-26T19:53:05.000000Z",
                        "updated_at": "2025-08-26T19:53:05.000000Z"
                    },
                    "created_at": null,
                    "updated_at": null
                },
            ]
        } */

    }

    /**
     * Store a newly created resource in storage.
     */
    //public function store(Request $request)
    public function store(StoreTaskRequest $request)
    {
        /* $request->validate([
            'body'=>'required',
            'user_id'=>'required|exists:users,id'
        ]); */
        //return auth()->user()->id;

        //$task=Task::create($request->all());
        /* $task=Task::create([
            'body'=>$request['body'],
            'user_id'=>$request['user_id']
        ]); */

        //de esta manera toma el id del usuario autenticado
        //la info del usuario se toma del parametro authorized=token generado con jwt
        //que se envia en la cabecera
        //la validacion del body se creo en el StoreTaskRequest
        $task=Task::create([
            'body'=>$request['body'],
            'user_id'=>auth()->user()->id
        ]);

        return response()->json($task,201);
    }

    /**
     * Display the specified resource.
     */
    //sin usar model binding
    //public function show($task)
    //ademas debemos usar el metodo find($task) para encontrar la tarea con ese id
    //usando model binding
    //no se necesita buscar primero la tarea
    public function show(Task $task)
    {
        //return $task;

        //$returnedTask=Task::find($task);
        //sin usar el TaskResource
        //return response()->json($returnedTask);

        //la tarea se pasa automaticamente gracias al model binding
        //return TaskResource::make($task);
        $data=[
            'status'=>'success',
            'code'=>200,
            'data'=>TaskResource::make($task)
        ];

        return response()->json($data,200);

       /*  Devuelve un objeto con esta estructura, la cual se configura en el TaskResource
        {
        "data": {
            "id": 100,
            "body": "Officiis facilis iste distinctio harum similique.",
            "created_at": "2025-08-26T19:53:06.000000Z",
            "updated_at": "2025-08-26T19:53:06.000000Z"
                }
        } */
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskRequest $request, $task)
    {
        //return $request->all();

       /*  $request->validate([
            'body'=>'required',
            'user_id'=>'nullable|exists:users,id'
        ]); */

        $task=Task::find($task);
        //$task->update($request->all());
        $task->update([
            'body'=>$request['body'],
            'user_id'=>$request['user_id']
        ]);
        return response()->json($task);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($task)
    {
        //return $task;
        $task=Task::find($task);
        $task->delete();

        return response()->json(null,204);
    }
}
