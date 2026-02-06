<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('task_templates', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('icon')->nullable();
            $table->integer('suggested_frequency');
            $table->integer('estimated_minutes')->nullable();
            $table->integer('room_category')->nullable();
            $table->integer('task_category')->nullable();
            $table->boolean('is_active');
        });
    }
};
