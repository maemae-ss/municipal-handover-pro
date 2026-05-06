<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * 引継ぎ事項テーブルを作成する処理
     *
     * このテーブルには、市役所業務の引継ぎに必要な情報を保存します。
     * 例：業務名、カテゴリ、注意点、優先度、ステータス、AI整形後の文章など
     */
    public function up(): void
    {
        Schema::create('handover_items', function (Blueprint $table) {
            $table->id();

            // 登録したユーザーID
            // ログインしているユーザーごとに、自分の引継ぎ事項を管理できるようにする
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            // 業務の基本情報
            $table->string('title');
            $table->string('category')->nullable();
            $table->text('summary')->nullable();
            $table->text('notes')->nullable();
            $table->text('annual_schedule')->nullable();
            $table->string('related_department')->nullable();

            // 管理用の項目
            $table->string('priority')->default('中');
            $table->string('status')->default('未着手');
            $table->date('deadline')->nullable();

            // 引継ぎメモとAI整形後の文章
            $table->text('handover_memo')->nullable();
            $table->longText('ai_summary')->nullable();

            // 作成日時・更新日時
            $table->timestamps();
        });
    }

    /**
     * 引継ぎ事項テーブルを削除する処理
     *
     * migrationをやり直すときに使われます。
     */
    public function down(): void
    {
        Schema::dropIfExists('handover_items');
    }
};