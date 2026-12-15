<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\Section;
use Illuminate\Database\Seeder;

class SectionSeeder extends Seeder
{
    public function run(): void
    {
        $sections = [
            'Desayunos' => [
                'Huevos',
                'Especialidades',
                'Bebidas calientes',
            ],
            'Comidas' => [
                'Entradas',
                'Platos fuertes',
                'Bebidas',
            ],
        ];

        foreach ($sections as $menuType => $titles) {
            $menu = Menu::withoutGlobalScopes()
                ->where('type', $menuType)
                ->firstOrFail();

            foreach ($titles as $title) {
                Section::withoutGlobalScopes()->firstOrCreate([
                    'menu_id' => $menu->id,
                    'title' => $title,
                ]);
            }
        }
    }
}
