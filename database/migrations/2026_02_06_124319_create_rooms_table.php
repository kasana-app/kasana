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
        Schema::create('rooms', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignIdFor(Household::class)->constrained();
            $table->string('name');
            $table->integer('room_category')->nullable(); // RoomCategory enum
            $table->string('icon')->nullable();
            $table->integer('sort_order');
        });
    }
};
