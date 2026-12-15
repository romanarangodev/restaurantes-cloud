<?php

use App\Http\Controllers\Api\ItemController;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\SectionController;
use App\Http\Controllers\Api\TaskController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Auth\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/* Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum'); */

//para acceder se pone
//http://localhost:8080/api/
//porque estamos usando el archivo api.php

Route::post('auth/register', [AuthController::class, 'register']);
Route::post('auth/login', [AuthController::class, 'login']);
Route::post('auth/logout', [AuthController::class, 'logout']);
Route::post('auth/refresh', [AuthController::class, 'refresh']);
Route::post('auth/me', [AuthController::class, 'me']);

Route::get('/', function () {
    return response()->json([
        'mesage' => 'Hola desde la API de Laravel'
    ]);
});


//estas 5 rutas son generadas si usamos una Route de tipo apiResource
//solamente que en lugar de decir que recibe un id, lo cambia por user

/* Route::get('/users', [UserController::class, 'index']);
Route::post('/users', [UserController::class, 'store']);
Route::get('users/{id}', [UserController::class, 'show']);
Route::put('users/{id}', [UserController::class, 'update']);
Route::delete('users/{id}', [UserController::class, 'destroy']); */


//Si usamos el comando php artisan r:l, nos muestra las rutas que han sido creadas
//en el proyecto: en los archivos web.php y api.php y otras rutasclear

Route::apiResource('users', UserController::class);
Route::apiResource('tasks', TaskController::class);
Route::apiResource('menus', MenuController::class);
Route::apiResource('sections', SectionController::class);
Route::post('sections/{section}/items',[SectionController::class,'addItems']);
Route::delete(
    'sections/{section}/items/{item}',
    [SectionController::class, 'removeItem']
);
Route::apiResource('items', ItemController::class)->missing(function () {
        return response()->json([
            'status' => 'error',
            'message' => 'El item solicitado no existe.',
            'data' => null
        ], 404);
    });

//para poder usar el versionado del API
//se usaria esta url para acceder http://localhost:8000/api/v1/tasks
/* Route::prefix('v1')->group(function () {
        // V1 API routes
        Route::apiResource('tasks', TaskController::class);
    }); */

