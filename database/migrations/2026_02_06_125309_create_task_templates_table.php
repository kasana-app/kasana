<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('task_templates', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->string('name');
            $blueprint->text('description')->nullable();
            $blueprint->string('icon')->nullable();
            $blueprint->integer('suggested_frequency');
            $blueprint->integer('estimated_minutes')->nullable();
            $blueprint->integer('room_category')->nullable();
            $blueprint->integer('task_category')->nullable();
            $blueprint->boolean('is_active');
        });
    }
};
