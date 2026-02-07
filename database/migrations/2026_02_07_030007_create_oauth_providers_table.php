<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('o_auth_providers', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignUuid('user_id')->constrained('users')->cascadeOnDelete();
            $blueprint->string('provider');
            $blueprint->string('provider_id');
            $blueprint->string('avatar')->nullable();

            $blueprint->unique(['provider', 'provider_id']);
            $blueprint->index('user_id');
        });
    }
};
