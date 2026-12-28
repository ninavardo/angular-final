<?php

namespace App\Http\Controllers;

use App\Models\Car;
use Illuminate\Http\Request;

class CarController extends Controller
{
    public function index(Request $request)
    {
        $query = Car::query();

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        if ($request->boolean('bestseller')) {
            $query->where('bestseller', true);
        }

        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        return response()->json($query->orderBy('id')->get());
    }

    public function show(string $slug)
    {
        $car = Car::where('slug', $slug)->firstOrFail();

        return response()->json($car);
    }
}
