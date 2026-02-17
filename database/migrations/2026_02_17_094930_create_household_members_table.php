<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('household_members', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->timestamp('invited_at')
                ->nullable();
            $blueprint->timestamp('joined_at')
                ->nullable();
            $blueprint->foreignIdFor(Household::class)
                ->constrained();
            $blueprint->foreignIdFor(User::class)
                ->nullable()
                ->constrained();
            $blueprint->foreignIdFor(User::class, 'invited_by_id')
                ->nullable()
                ->constrained('users');
            $blueprint->foreignIdFor(User::class, 'managed_by_id')
                ->nullable()
                ->constrained('users');
            $blueprint->string('name');
            $blueprint->string('avatar_emoji')
                ->nullable();
            $blueprint->string('avatar')
                ->nullable();
            $blueprint->unsignedTinyInteger('role');
            $blueprint->unsignedSmallInteger('birth_year')
                ->nullable();
            $blueprint->boolean('is_minor');
            $blueprint->unsignedTinyInteger('status')
                ->nullable();
            $blueprint->string('invite_email')
                ->nullable();
            $blueprint->string('invite_token')
                ->nullable();
            $blueprint->string('kid_pin')
                ->nullable();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('household_members');
    }
};
