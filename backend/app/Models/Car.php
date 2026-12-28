<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Car extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'category',
        'price',
        'range_miles',
        'acceleration',
        'top_speed',
        'power',
        'image',
        'description',
        'specs',
        'bestseller',
    ];

    protected function casts(): array
    {
        return [
            'specs' => 'array',
            'bestseller' => 'boolean',
            'price' => 'float',
        ];
    }

    public function testDrives(): HasMany
    {
        return $this->hasMany(TestDrive::class);
    }
}
