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
        Schema::create('task_completions', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignIdFor(ScheduledTask::class)->constrained();
            $table->foreignIdFor(User::class, 'completed_by')->constrained('users');
            $table->foreignIdFor(Household::class)->constrained();
            $table->text('notes')->nullable();
            $table->integer('rating')->nullable();
            $table->timestamp('completed_at');
        });
    }
};
