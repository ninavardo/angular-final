<?php

namespace Database\Seeders;

use App\Models\Car;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@hyperdash.com',
            'password' => 'admin123',
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Nina Student',
            'email' => 'user@hyperdash.com',
            'password' => 'user123',
            'role' => 'user',
        ]);

        $cars = [
            [
                'name' => 'Air X',
                'slug' => 'air-x',
                'category' => 'sedan',
                'price' => 54990,
                'range_miles' => 300,
                'acceleration' => '4.5s 0-60 mph',
                'top_speed' => 130,
                'power' => 400,
                'image' => '/images/airx.jpg',
                'description' => 'A quiet everyday sedan with a long range battery and a clean cabin. Built for city driving and weekend trips.',
                'bestseller' => true,
                'specs' => [
                    'range' => 'Up to 300 miles',
                    'power' => '400 hp',
                    'towing' => '2000 pounds',
                    'drag' => '0.28 cd',
                    'acceleration' => '4.5s 0-60 mph',
                    'wheels' => '19" or 20"',
                    'seating' => 'Up to 5',
                    'top_speed' => '130 mph',
                ],
            ],
            [
                'name' => 'Lexo Z',
                'slug' => 'lexo-z',
                'category' => 'coupe',
                'price' => 62400,
                'range_miles' => 340,
                'acceleration' => '3.8s 0-60 mph',
                'top_speed' => 145,
                'power' => 520,
                'image' => '/images/lexo.jpg',
                'description' => 'A sport coupe with sharper steering and a lower stance. Made for drivers who want more response on the road.',
                'bestseller' => true,
                'specs' => [
                    'range' => 'Up to 340 miles',
                    'power' => '520 hp',
                    'towing' => '1500 pounds',
                    'drag' => '0.24 cd',
                    'acceleration' => '3.8s 0-60 mph',
                    'wheels' => '20" or 21"',
                    'seating' => 'Up to 4',
                    'top_speed' => '145 mph',
                ],
            ],
            [
                'name' => 'Gravity 9',
                'slug' => 'gravity-9',
                'category' => 'suv',
                'price' => 71200,
                'range_miles' => 360,
                'acceleration' => '4.9s 0-60 mph',
                'top_speed' => 125,
                'power' => 480,
                'image' => '/images/gravity.jpg',
                'description' => 'A family SUV with extra space, higher seating and all wheel drive. Comfortable on long trips.',
                'bestseller' => true,
                'specs' => [
                    'range' => 'Up to 360 miles',
                    'power' => '480 hp',
                    'towing' => '3500 pounds',
                    'drag' => '0.30 cd',
                    'acceleration' => '4.9s 0-60 mph',
                    'wheels' => '20" or 22"',
                    'seating' => 'Up to 7',
                    'top_speed' => '125 mph',
                ],
            ],
            [
                'name' => 'Volt S',
                'slug' => 'volt-s',
                'category' => 'sedan',
                'price' => 48900,
                'range_miles' => 280,
                'acceleration' => '5.2s 0-60 mph',
                'top_speed' => 120,
                'power' => 350,
                'image' => '/images/volt.jpg',
                'description' => 'An affordable daily driver with a compact size and easy charging. Good for first time EV owners.',
                'bestseller' => false,
                'specs' => [
                    'range' => 'Up to 280 miles',
                    'power' => '350 hp',
                    'towing' => '1200 pounds',
                    'drag' => '0.27 cd',
                    'acceleration' => '5.2s 0-60 mph',
                    'wheels' => '18" or 19"',
                    'seating' => 'Up to 5',
                    'top_speed' => '120 mph',
                ],
            ],
            [
                'name' => 'Nova GT',
                'slug' => 'nova-gt',
                'category' => 'coupe',
                'price' => 79900,
                'range_miles' => 390,
                'acceleration' => '3.2s 0-60 mph',
                'top_speed' => 155,
                'power' => 610,
                'image' => '/images/nova.jpg',
                'description' => 'Our fastest model with dual motors and a track inspired setup. Limited yearly production.',
                'bestseller' => false,
                'specs' => [
                    'range' => 'Up to 390 miles',
                    'power' => '610 hp',
                    'towing' => '1000 pounds',
                    'drag' => '0.22 cd',
                    'acceleration' => '3.2s 0-60 mph',
                    'wheels' => '21"',
                    'seating' => 'Up to 4',
                    'top_speed' => '155 mph',
                ],
            ],
        ];

        foreach ($cars as $car) {
            Car::create($car);
        }
    }
}
