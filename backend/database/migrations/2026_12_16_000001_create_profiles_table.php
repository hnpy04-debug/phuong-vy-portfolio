<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void { Schema::create('profiles', function (Blueprint $table) {
        $table->id(); $table->string('name'); $table->string('short_name'); $table->string('role'); $table->string('tagline'); $table->text('intro'); $table->string('email'); $table->string('github')->nullable(); $table->string('linkedin')->nullable(); $table->string('cv_url')->nullable(); $table->timestamps();
    }); }
    public function down(): void { Schema::dropIfExists('profiles'); }
};
