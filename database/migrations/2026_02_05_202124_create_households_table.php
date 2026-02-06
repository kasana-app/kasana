<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('households', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->string('name');
            $blueprint->integer('type'); // HouseholdType enum
            $blueprint->string('address')->nullable();
            $blueprint->json('settings')->nullable();
        });
    }
};
