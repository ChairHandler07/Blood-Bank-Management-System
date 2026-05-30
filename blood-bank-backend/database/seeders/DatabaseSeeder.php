<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\User;
use App\Models\Inventory; // <-- We must import the Inventory model
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create the Core Roles
        $adminRole = Role::create(['name' => 'Admin']);
        $staffRole = Role::create(['name' => 'Staff']);
        $clientRole = Role::create(['name' => 'Client']);

        // 2. Create a default Master Admin Account
        User::create([
            'name' => 'Hospital Admin',
            'email' => 'admin@bloodbank.local',
            'password' => Hash::make('admin123'), 
            'role_id' => $adminRole->id,
        ]);

          User::create([
            'name' => 'John Angelo Concepcion',
            'email' => 'johnangeloconcepcion8@gmail.com',
            'password' => Hash::make('angelo711'), 
            'role_id' => $adminRole->id,
        ]);

        // 3. Create a sample Staff Account for testing
        User::create([
            'name' => 'Nurse: Sandra Mangalonzo',
            'email' => 'staff@bloodbank.local',
            'password' => Hash::make('staff123'),
            'role_id' => $staffRole->id,
        ]);

        // 4. Inject Dummy Blood Inventory
        // We use the now() helper to simulate realistic dates
        Inventory::create([
            'blood_group' => 'O-',
            'volume_ml' => 450,
            'donation_date' => now()->subDays(5), // Donated 5 days ago
            'expiry_date' => now()->addDays(37),  // Expires in 37 days
            'status' => 'Available',
        ]);

        Inventory::create([
            'blood_group' => 'A+',
            'volume_ml' => 450,
            'donation_date' => now()->subDays(2),
            'expiry_date' => now()->addDays(40),
            'status' => 'Available',
        ]);
        
        Inventory::create([
            'blood_group' => 'B+',
            'volume_ml' => 450,
            'donation_date' => now()->subDays(1),
            'expiry_date' => now()->addDays(41),
            'status' => 'Available',
        ]);
    }
}