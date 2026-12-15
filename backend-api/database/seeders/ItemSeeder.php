<?php

namespace Database\Seeders;

use App\Models\Item;
use App\Models\Section;
use Illuminate\Database\Seeder;

class ItemSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            'Huevos' => [
                ['Huevos rancheros', 'Huevos con salsa roja y tortillas.', 95],
                ['Huevos a la mexicana', 'Huevos con jitomate, cebolla y chile.', 90],
            ],
            'Especialidades' => [
                ['Chilaquiles verdes', 'Totopos con salsa verde, crema y queso.', 110],
                ['Hot cakes', 'Tres hot cakes con miel y mantequilla.', 95],
            ],
            'Bebidas calientes' => [
                ['Café americano', 'Café recién preparado.', 40],
                ['Chocolate caliente', 'Chocolate tradicional con leche.', 55],
            ],
            'Entradas' => [
                ['Sopa de tortilla', 'Caldo de jitomate con tortilla crujiente.', 85],
                ['Guacamole', 'Aguacate fresco con totopos.', 95],
            ],
            'Platos fuertes' => [
                ['Enchiladas verdes', 'Enchiladas con pollo, crema y queso.', 145],
                ['Arrachera', 'Arrachera a la parrilla con guarnición.', 220],
            ],
            'Bebidas' => [
                ['Agua de jamaica', 'Agua fresca de jamaica.', 40],
                ['Limonada', 'Limonada natural.', 45],
            ],
        ];

        foreach ($items as $sectionTitle => $products) {
            $section = Section::withoutGlobalScopes()
                ->where('title', $sectionTitle)
                ->firstOrFail();

            foreach ($products as [$name, $description, $price]) {
                $item = Item::withoutGlobalScopes()->updateOrCreate(
                    ['name' => $name],
                    [
                        'description' => $description,
                        'price' => $price,
                        'image_path' => null,
                    ]
                );

                $section->items()->syncWithoutDetaching([$item->id]);
            }
        }
    }
}
