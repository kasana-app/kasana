<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('household_invites', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignIdFor(Household::class)->constrained();
            $blueprint->foreignIdFor(User::class, 'invited_by')->constrained('users');
            $blueprint->string('email');
            $blueprint->string('token')->unique();
            $blueprint->integer('role'); // HouseholdRole enum
            $blueprint->integer('status'); // InviteStatus enum
            $blueprint->timestamp('accepted_at')->nullable();
            $blueprint->timestamp('expires_at');
        });
    }
};
