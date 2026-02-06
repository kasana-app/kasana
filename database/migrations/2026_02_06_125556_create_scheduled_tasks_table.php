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
        Schema::create('scheduled_tasks', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignIdFor(Household::class)->constrained();
            $table->foreignIdFor(Room::class)->nullable()->constrained();
            $table->foreignIdFor(TaskTemplate::class)->nullable()->constrained();
            $table->foreignIdFor(User::class, 'assigned_to')->nullable()->constrained('users');
            $table->string('name');
            $table->text('description')->nullable();
            $table->integer('frequency');
            $table->string('recurrence_rule')->nullable();
            $table->integer('estimated_minutes')->nullable();
            $table->date('next_due_at');
            $table->date('last_completed_at')->nullable();
            $table->boolean('rotation_enabled');
            $table->json('rotation_members')->nullable();
            $table->integer('rotation_index');
            $table->integer('trigger_event')->nullable();
            $table->boolean('is_active');
        });
    }
};
