<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\Room;
use App\Models\TaskTemplate;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('scheduled_tasks', function (Blueprint $blueprint): void {
            $blueprint->uuid('id')->primary();
            $blueprint->timestamps();
            $blueprint->foreignIdFor(Household::class)->constrained();
            $blueprint->foreignIdFor(Room::class)->nullable()->constrained();
            $blueprint->foreignIdFor(TaskTemplate::class)->nullable()->constrained();
            $blueprint->foreignIdFor(User::class, 'assigned_to')->nullable()->constrained('users');
            $blueprint->string('name');
            $blueprint->text('description')->nullable();
            $blueprint->integer('frequency');
            $blueprint->string('recurrence_rule')->nullable();
            $blueprint->integer('estimated_minutes')->nullable();
            $blueprint->date('next_due_at');
            $blueprint->date('last_completed_at')->nullable();
            $blueprint->boolean('rotation_enabled');
            $blueprint->json('rotation_members')->nullable();
            $blueprint->integer('rotation_index');
            $blueprint->integer('trigger_event')->nullable();
            $blueprint->boolean('is_active');
        });
    }
};
