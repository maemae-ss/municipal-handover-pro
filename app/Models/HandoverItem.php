<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HandoverItem extends Model
{
    use HasFactory;

    /**
     * 登録・編集を許可する項目
     *
     * ここに書いた項目だけが、画面からDBに保存できます。
     */
    protected $fillable = [
        'user_id',
        'title',
        'category',
        'summary',
        'notes',
        'annual_schedule',
        'related_department',
        'priority',
        'status',
        'deadline',
        'handover_memo',
        'ai_summary',
    ];

    /**
     * この引継ぎ事項を登録したユーザー
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}