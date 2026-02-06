<?php

declare(strict_types=1);

use App\Models\Household;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rooms', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignIdFor(Household::class)->constrained();
            $blueprint->string('name');
            $blueprint->integer('room_category')->nullable(); // RoomCategory enum
            $blueprint->string('icon')->nullable();
            $blueprint->integer('sort_order');
        });
    }
};
