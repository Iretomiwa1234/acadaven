<?php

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
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('student')->after('email');
            $table->string('country')->nullable()->after('role');
            $table->string('referral_code')->nullable()->after('country');
            
            // Student specific
            $table->string('education_level')->nullable();
            $table->string('learning_goal')->nullable();
            $table->string('timezone')->nullable();

            // Tutor specific
            $table->text('bio')->nullable();
            $table->json('subjects')->nullable();
            $table->decimal('price', 10, 2)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'role', 'country', 'referral_code', 
                'education_level', 'learning_goal', 'timezone',
                'bio', 'subjects', 'price'
            ]);
        });
    }
};
