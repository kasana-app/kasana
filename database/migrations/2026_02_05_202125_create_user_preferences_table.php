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
        Schema::create('user_preferences', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignIdFor(User::class)->constrained();
            $blueprint->string('locale', 5);
            $blueprint->string('timezone', 50);
            $blueprint->json('notification_preferences');
            $blueprint->foreignIdFor(Household::class, 'default_household_id')->nullable()->constrained('households');
            $blueprint->unique('user_id');
        });
    }
};
