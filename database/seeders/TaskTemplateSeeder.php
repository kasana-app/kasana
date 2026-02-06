<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\RoomCategory;
use App\Enums\TaskCategory;
use App\Enums\TaskFrequency;
use App\Models\TaskTemplate;
use Illuminate\Database\Seeder;

final class TaskTemplateSeeder extends Seeder
{
    public function run(): void
    {
        $tasks = [
            // Kitchen Tasks
            [
                'name' => 'Wipe down countertops',
                'description' => 'Clean and disinfect all kitchen countertops and backsplash',
                'room_category' => RoomCategory::Kitchen,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Daily,
                'estimated_minutes' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'Clean kitchen sink',
                'description' => 'Scrub sink basin, faucet, and drain area',
                'room_category' => RoomCategory::Kitchen,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Daily,
                'estimated_minutes' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'Sweep and mop kitchen floor',
                'description' => 'Sweep debris and mop with appropriate cleaner',
                'room_category' => RoomCategory::Kitchen,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 15,
                'is_active' => true,
            ],
            [
                'name' => 'Clean microwave inside and out',
                'description' => 'Wipe interior, exterior, and turntable',
                'room_category' => RoomCategory::Kitchen,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 10,
                'is_active' => true,
            ],
            [
                'name' => 'Clean refrigerator interior',
                'description' => 'Remove expired items, wipe shelves and drawers',
                'room_category' => RoomCategory::Kitchen,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Monthly,
                'estimated_minutes' => 30,
                'is_active' => true,
            ],
            [
                'name' => 'Clean oven and stovetop',
                'description' => 'Deep clean oven interior, stovetop, and burner grates',
                'room_category' => RoomCategory::Kitchen,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Monthly,
                'estimated_minutes' => 45,
                'is_active' => true,
            ],

            // Bathroom Tasks
            [
                'name' => 'Scrub toilet',
                'description' => 'Clean toilet bowl, seat, lid, and exterior',
                'room_category' => RoomCategory::Bathroom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'Clean shower and tub',
                'description' => 'Scrub tiles, glass doors, fixtures, and drain',
                'room_category' => RoomCategory::Bathroom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 20,
                'is_active' => true,
            ],
            [
                'name' => 'Wipe bathroom mirrors',
                'description' => 'Clean mirrors with glass cleaner for streak-free shine',
                'room_category' => RoomCategory::Bathroom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 3,
                'is_active' => true,
            ],
            [
                'name' => 'Clean bathroom sink and counters',
                'description' => 'Wipe sink, faucet, countertops, and declutter',
                'room_category' => RoomCategory::Bathroom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'Mop bathroom floor',
                'description' => 'Sweep and mop floor, especially around toilet base',
                'room_category' => RoomCategory::Bathroom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 10,
                'is_active' => true,
            ],
            [
                'name' => 'Replace bathroom towels',
                'description' => 'Swap out used towels with fresh clean ones',
                'room_category' => RoomCategory::Bathroom,
                'task_category' => TaskCategory::General,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 3,
                'is_active' => true,
            ],

            // Bedroom Tasks
            [
                'name' => 'Change bed sheets',
                'description' => 'Strip bed and replace with clean sheets and pillowcases',
                'room_category' => RoomCategory::Bedroom,
                'task_category' => TaskCategory::General,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 15,
                'is_active' => true,
            ],
            [
                'name' => 'Vacuum bedroom floor',
                'description' => 'Vacuum entire floor including under bed if accessible',
                'room_category' => RoomCategory::Bedroom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 10,
                'is_active' => true,
            ],
            [
                'name' => 'Dust bedroom surfaces',
                'description' => 'Dust nightstands, dressers, shelves, and decorations',
                'room_category' => RoomCategory::Bedroom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 10,
                'is_active' => true,
            ],
            [
                'name' => 'Organize closet',
                'description' => 'Tidy clothes, shoes, and accessories in closet',
                'room_category' => RoomCategory::Bedroom,
                'task_category' => TaskCategory::Organizing,
                'suggested_frequency' => TaskFrequency::Monthly,
                'estimated_minutes' => 30,
                'is_active' => true,
            ],

            // Living Room Tasks
            [
                'name' => 'Vacuum living room',
                'description' => 'Vacuum floors, rugs, and under furniture',
                'room_category' => RoomCategory::LivingRoom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 15,
                'is_active' => true,
            ],
            [
                'name' => 'Dust living room furniture',
                'description' => 'Dust all surfaces including shelves, TV stand, and decor',
                'room_category' => RoomCategory::LivingRoom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 15,
                'is_active' => true,
            ],
            [
                'name' => 'Clean TV and electronics',
                'description' => 'Wipe down TV screen, remote controls, and devices',
                'room_category' => RoomCategory::LivingRoom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'Organize living room clutter',
                'description' => 'Put away items, straighten pillows, fold blankets',
                'room_category' => RoomCategory::LivingRoom,
                'task_category' => TaskCategory::Organizing,
                'suggested_frequency' => TaskFrequency::Daily,
                'estimated_minutes' => 10,
                'is_active' => true,
            ],
            [
                'name' => 'Vacuum upholstery and cushions',
                'description' => 'Vacuum sofas, chairs, and cushions to remove dust and crumbs',
                'room_category' => RoomCategory::LivingRoom,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Monthly,
                'estimated_minutes' => 20,
                'is_active' => true,
            ],

            // Laundry Tasks
            [
                'name' => 'Do laundry',
                'description' => 'Wash, dry, and fold clothes',
                'room_category' => RoomCategory::Laundry,
                'task_category' => TaskCategory::Laundry,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 90,
                'is_active' => true,
            ],
            [
                'name' => 'Clean lint trap',
                'description' => 'Remove lint from dryer trap after each use',
                'room_category' => RoomCategory::Laundry,
                'task_category' => TaskCategory::Maintenance,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 2,
                'is_active' => true,
            ],
            [
                'name' => 'Clean washing machine',
                'description' => 'Run cleaning cycle and wipe gasket and dispenser',
                'room_category' => RoomCategory::Laundry,
                'task_category' => TaskCategory::Maintenance,
                'suggested_frequency' => TaskFrequency::Monthly,
                'estimated_minutes' => 15,
                'is_active' => true,
            ],

            // General Tasks
            [
                'name' => 'Take out trash',
                'description' => 'Empty all trash bins and replace liners',
                'room_category' => RoomCategory::General,
                'task_category' => TaskCategory::Trash,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'Take out recycling',
                'description' => 'Empty recycling bins and take to collection area',
                'room_category' => RoomCategory::General,
                'task_category' => TaskCategory::Trash,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'Vacuum all floors',
                'description' => 'Vacuum all rooms, hallways, and stairs',
                'room_category' => RoomCategory::General,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 30,
                'is_active' => true,
            ],
            [
                'name' => 'Clean windows',
                'description' => 'Wash interior and exterior windows throughout house',
                'room_category' => RoomCategory::General,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Monthly,
                'estimated_minutes' => 45,
                'is_active' => true,
            ],
            [
                'name' => 'Dust ceiling fans and light fixtures',
                'description' => 'Remove dust from all ceiling fans and light fixtures',
                'room_category' => RoomCategory::General,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Monthly,
                'estimated_minutes' => 20,
                'is_active' => true,
            ],
            [
                'name' => 'Clean baseboards',
                'description' => 'Wipe down or vacuum baseboards throughout the house',
                'room_category' => RoomCategory::General,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Quarterly,
                'estimated_minutes' => 30,
                'is_active' => true,
            ],
            [
                'name' => 'Replace air filters',
                'description' => 'Change HVAC air filters for better air quality',
                'room_category' => RoomCategory::General,
                'task_category' => TaskCategory::Maintenance,
                'suggested_frequency' => TaskFrequency::Quarterly,
                'estimated_minutes' => 10,
                'is_active' => true,
            ],

            // Outdoor/Balcony Tasks
            [
                'name' => 'Sweep balcony or patio',
                'description' => 'Sweep outdoor living spaces and remove debris',
                'room_category' => RoomCategory::Balcony,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 10,
                'is_active' => true,
            ],
            [
                'name' => 'Water plants',
                'description' => 'Water indoor and outdoor plants as needed',
                'room_category' => RoomCategory::General,
                'task_category' => TaskCategory::Gardening,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 10,
                'is_active' => true,
            ],
            [
                'name' => 'Mow lawn',
                'description' => 'Cut grass to appropriate height',
                'room_category' => RoomCategory::Outdoor,
                'task_category' => TaskCategory::Gardening,
                'suggested_frequency' => TaskFrequency::Weekly,
                'estimated_minutes' => 60,
                'is_active' => true,
            ],

            // Pet Tasks
            [
                'name' => 'Clean litter box',
                'description' => 'Scoop litter box and replace litter as needed',
                'room_category' => RoomCategory::Pet,
                'task_category' => TaskCategory::Pet,
                'suggested_frequency' => TaskFrequency::Daily,
                'estimated_minutes' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'Vacuum pet hair',
                'description' => 'Focus on areas where pets shed the most',
                'room_category' => RoomCategory::Pet,
                'task_category' => TaskCategory::Cleaning,
                'suggested_frequency' => TaskFrequency::TwiceWeekly,
                'estimated_minutes' => 15,
                'is_active' => true,
            ],
        ];

        foreach ($tasks as $task) {
            TaskTemplate::query()->create($task);
        }
    }
}
