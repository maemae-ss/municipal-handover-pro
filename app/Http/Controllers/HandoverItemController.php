<?php

namespace App\Http\Controllers;

use App\Models\HandoverItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class HandoverItemController extends Controller
{
    /**
     * 引継ぎ事項の一覧画面を表示する
     *
     * 検索キーワード、カテゴリ、ステータス、優先度で絞り込みできるようにしています。
     */
    public function index(Request $request)
    {
        $query = HandoverItem::query()
            ->where('user_id', Auth::id())
            ->latest();

        if ($request->filled('keyword')) {
            $keyword = $request->keyword;

            $query->where(function ($q) use ($keyword) {
                $q->where('title', 'like', "%{$keyword}%")
                    ->orWhere('summary', 'like', "%{$keyword}%")
                    ->orWhere('notes', 'like', "%{$keyword}%")
                    ->orWhere('handover_memo', 'like', "%{$keyword}%");
            });
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('priority')) {
            $query->where('priority', $request->priority);
        }

        $items = $query->get();

        $stats = [
            'total' => HandoverItem::where('user_id', Auth::id())->count(),
            'not_started' => HandoverItem::where('user_id', Auth::id())->where('status', '未着手')->count(),
            'in_progress' => HandoverItem::where('user_id', Auth::id())->where('status', '対応中')->count(),
            'completed' => HandoverItem::where('user_id', Auth::id())->where('status', '完了')->count(),
            'high_priority' => HandoverItem::where('user_id', Auth::id())->where('priority', '高')->count(),
        ];

        return Inertia::render('HandoverItems/Index', [
            'items' => $items,
            'stats' => $stats,
            'filters' => [
                'keyword' => $request->keyword,
                'category' => $request->category,
                'status' => $request->status,
                'priority' => $request->priority,
            ],
        ]);
    }

    /**
     * 新規登録画面を表示する
     */
    public function create()
    {
        return Inertia::render('HandoverItems/Create');
    }

    /**
     * 引継ぎ事項を保存する
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:255'],
            'summary' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
            'annual_schedule' => ['nullable', 'string'],
            'related_department' => ['nullable', 'string', 'max:255'],
            'priority' => ['required', 'string'],
            'status' => ['required', 'string'],
            'deadline' => ['nullable', 'date'],
            'handover_memo' => ['nullable', 'string'],
            'ai_summary' => ['nullable', 'string'],
        ]);

        $validated['user_id'] = Auth::id();

        HandoverItem::create($validated);

        return redirect()
            ->route('handover-items.index')
            ->with('success', '引継ぎ事項を登録しました。');
    }

    /**
     * 詳細画面を表示する
     */
    public function show(HandoverItem $handoverItem)
    {
        $this->authorizeOwner($handoverItem);

        return Inertia::render('HandoverItems/Show', [
            'item' => $handoverItem,
        ]);
    }

    /**
     * 編集画面を表示する
     */
    public function edit(HandoverItem $handoverItem)
    {
        $this->authorizeOwner($handoverItem);

        return Inertia::render('HandoverItems/Edit', [
            'item' => $handoverItem,
        ]);
    }

    /**
     * 引継ぎ事項を更新する
     */
    public function update(Request $request, HandoverItem $handoverItem)
    {
        $this->authorizeOwner($handoverItem);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:255'],
            'summary' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
            'annual_schedule' => ['nullable', 'string'],
            'related_department' => ['nullable', 'string', 'max:255'],
            'priority' => ['required', 'string'],
            'status' => ['required', 'string'],
            'deadline' => ['nullable', 'date'],
            'handover_memo' => ['nullable', 'string'],
            'ai_summary' => ['nullable', 'string'],
        ]);

        $handoverItem->update($validated);

        return redirect()
            ->route('handover-items.index')
            ->with('success', '引継ぎ事項を更新しました。');
    }

    /**
     * 引継ぎ事項を削除する
     */
    public function destroy(HandoverItem $handoverItem)
    {
        $this->authorizeOwner($handoverItem);

        $handoverItem->delete();

        return redirect()
            ->route('handover-items.index')
            ->with('success', '引継ぎ事項を削除しました。');
    }

    /**
     * ログイン中のユーザー本人のデータか確認する
     *
     * 他人の引継ぎ事項を見たり編集したりできないようにするための処理です。
     */
    private function authorizeOwner(HandoverItem $handoverItem): void
    {
        abort_if($handoverItem->user_id !== Auth::id(), 403);
    }
}