<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('household_user', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignUuid('user_id')->constrained();
            $blueprint->foreignUuid('household_id')->constrained();
            $blueprint->integer('role');
            $blueprint->timestamp('joined_at');
            $blueprint->foreignUuid('invited_by')->nullable()->constrained('users');

            $blueprint->unique(['user_id', 'household_id']);
        });
    }
};
