<?php

declare(strict_types=1);

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('household_onboardings', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignIdFor(User::class)->constrained();
            $blueprint->string('current_step');
            $blueprint->timestamp('completed_at')->nullable();

            $blueprint->index('user_id');
            $blueprint->index('completed_at');
        });
    }
};
