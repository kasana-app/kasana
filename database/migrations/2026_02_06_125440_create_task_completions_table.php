<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\ScheduledTask;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('task_completions', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignIdFor(ScheduledTask::class)->constrained();
            $blueprint->foreignIdFor(User::class, 'completed_by')->constrained('users');
            $blueprint->foreignIdFor(Household::class)->constrained();
            $blueprint->text('notes')->nullable();
            $blueprint->integer('rating')->nullable();
            $blueprint->timestamp('completed_at');
        });
    }
};
