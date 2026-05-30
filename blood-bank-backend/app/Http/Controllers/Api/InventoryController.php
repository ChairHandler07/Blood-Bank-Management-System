<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inventory;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    public function getAvailableBlood()
    {
        // Fetch all inventory items for now
        $inventory = Inventory::all();

        // Return the data as a JSON response
        return response()->json([
            'success' => true,
            'message' => 'Inventory fetched successfully',
            'data' => $inventory
        ], 200);
    }

    public function store(Request $request)
    {
        // 1. Validate the incoming data
        $request->validate([
            'blood_group' => 'required|string',
            'volume_ml' => 'required|integer',
        ]);

        // 2. Save it to the database
        $inventory = Inventory::create([
            'blood_group' => $request->blood_group,
            'volume_ml' => $request->volume_ml,
            'donation_date' => now(), // Automatically set today
            'expiry_date' => now()->addDays(42), // Standard 42-day lifespan
            'status' => 'Available',
        ]);

        return response()->json(['success' => true, 'message' => 'Blood bag added!'], 201);
    }
}