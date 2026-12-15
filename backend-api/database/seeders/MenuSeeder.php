<?php

namespace Database\Seeders;

use App\Models\Menu;
use Illuminate\Database\Seeder;

class MenuSeeder extends Seeder
{
    public function run(): void
    {
        $menus = [
            [
                'type' => 'Desayunos',
                'schedule' => '08:00 - 12:00',
            ],
            [
                'type' => 'Comidas',
                'schedule' => '13:00 - 18:00',
            ],
        ];

        foreach ($menus as $menu) {
            Menu::withoutGlobalScopes()->updateOrCreate(
                ['type' => $menu['type']],
                ['schedule' => $menu['schedule']]
            );
        }
    }
}
