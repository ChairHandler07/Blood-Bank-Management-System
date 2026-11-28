<?php

namespace Database\Seeders;

use App\Models\Inventory;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::firstOrCreate(['name' => 'Admin']);
        Role::firstOrCreate(['name' => 'Staff']);
        Role::firstOrCreate(['name' => 'Client']);

        // Create an administrator only when local credentials are provided
        // through the developer's private .env file.
        $adminName = env('BLOODBANK_ADMIN_NAME');
        $adminEmail = env('BLOODBANK_ADMIN_EMAIL');
        $adminPassword = env('BLOODBANK_ADMIN_PASSWORD');

        if ($adminName && $adminEmail && $adminPassword) {
            User::updateOrCreate(
                ['email' => $adminEmail],
                [
                    'name' => $adminName,
                    'password' => Hash::make($adminPassword),
                    'role_id' => $adminRole->id,
                ]
            );
        }

        // Development-only sample inventory. Use synthetic data only.
        Inventory::firstOrCreate(
            ['blood_group' => 'O-', 'volume_ml' => 450],
            [
                'donation_date' => now()->subDays(5),
                'expiry_date' => now()->addDays(37),
                'status' => 'Available',
            ]
        );

        Inventory::firstOrCreate(
            ['blood_group' => 'A+', 'volume_ml' => 450],
            [
                'donation_date' => now()->subDays(2),
                'expiry_date' => now()->addDays(40),
                'status' => 'Available',
            ]
        );

        Inventory::firstOrCreate(
            ['blood_group' => 'B+', 'volume_ml' => 450],
            [
                'donation_date' => now()->subDays(1),
                'expiry_date' => now()->addDays(41),
                'status' => 'Available',
            ]
        );
    }
}
