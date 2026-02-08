<?php

declare(strict_types=1);

use App\Models\HouseholdOnboarding;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('household_onboarding_house_types', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignIdFor(HouseholdOnboarding::class, 'household_onboarding_id')
                ->constrained('household_onboardings');
            $blueprint->integer('type');
            $blueprint->jsonb('metadata')->nullable();

            $blueprint->unique('household_onboarding_id');
        });
    }
};
