import { Head, Link, router } from '@inertiajs/react';

type HandoverItem = {
    id: number;
    title: string;
    category: string | null;
    summary: string | null;
    notes: string | null;
    annual_schedule: string | null;
    related_department: string | null;
    priority: string;
    status: string;
    deadline: string | null;
    handover_memo: string | null;
    ai_summary: string | null;
    created_at: string;
    updated_at: string;
};

type Stats = {
    total: number;
    not_started: number;
    in_progress: number;
    completed: number;
    high_priority: number;
};

type Filters = {
    keyword?: string;
    category?: string;
    status?: string;
    priority?: string;
};

type Props = {
    items: HandoverItem[];
    stats: Stats;
    filters: Filters;
};

export default function Index({ items, stats, filters }: Props) {
    const handleDelete = (id: number) => {
        if (confirm('この引継ぎ事項を削除しますか？')) {
            router.delete(`/handover-items/${id}`);
        }
    };

    const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        router.get('/handover-items', {
            keyword: formData.get('keyword') as string,
            category: formData.get('category') as string,
            status: formData.get('status') as string,
            priority: formData.get('priority') as string,
        });
    };

    const priorityStyle = (priority: string) => {
        if (priority === '高') return 'bg-red-100 text-red-700';
        if (priority === '中') return 'bg-yellow-100 text-yellow-700';
        return 'bg-blue-100 text-blue-700';
    };

    const statusStyle = (status: string) => {
        if (status === '完了') return 'bg-green-100 text-green-700';
        if (status === '対応中') return 'bg-orange-100 text-orange-700';
        return 'bg-gray-100 text-gray-700';
    };

    return (
        <>
            <Head title="自治体業務 引継ぎ整理アプリ Pro" />

            <div className="min-h-screen bg-slate-100">
                <header className="bg-slate-900 text-white">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                        <div>
                            <h1 className="text-2xl font-bold">
                                自治体業務 引継ぎ整理アプリ Pro
                            </h1>
                            <p className="mt-1 text-sm text-slate-300">
                                口頭・紙・個人メモに分散しがちな引継ぎ情報を、Web上で整理する業務改善アプリ
                            </p>
                        </div>

                        <Link
                            href="/handover-items/create"
                            className="rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow hover:bg-orange-600"
                        >
                            ＋ 新規登録
                        </Link>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-6 py-8">
                    <section className="grid gap-4 md:grid-cols-5">
                        <div className="rounded-xl bg-white p-5 shadow">
                            <p className="text-sm text-slate-500">登録件数</p>
                            <p className="mt-2 text-3xl font-bold text-slate-900">{stats.total}</p>
                        </div>

                        <div className="rounded-xl bg-white p-5 shadow">
                            <p className="text-sm text-slate-500">未着手</p>
                            <p className="mt-2 text-3xl font-bold text-slate-900">{stats.not_started}</p>
                        </div>

                        <div className="rounded-xl bg-white p-5 shadow">
                            <p className="text-sm text-slate-500">対応中</p>
                            <p className="mt-2 text-3xl font-bold text-orange-600">{stats.in_progress}</p>
                        </div>

                        <div className="rounded-xl bg-white p-5 shadow">
                            <p className="text-sm text-slate-500">完了</p>
                            <p className="mt-2 text-3xl font-bold text-green-600">{stats.completed}</p>
                        </div>

                        <div className="rounded-xl bg-white p-5 shadow">
                            <p className="text-sm text-slate-500">高優先度</p>
                            <p className="mt-2 text-3xl font-bold text-red-600">{stats.high_priority}</p>
                        </div>
                    </section>

                    <section className="mt-8 rounded-xl bg-white p-6 shadow">
                        <h2 className="text-lg font-bold text-slate-900">検索・絞り込み</h2>

                        <form onSubmit={handleSearch} className="mt-4 grid gap-4 md:grid-cols-5">
                            <input
                                name="keyword"
                                defaultValue={filters.keyword ?? ''}
                                placeholder="キーワード検索"
                                className="rounded-lg border border-slate-300 px-3 py-2"
                            />

                            <select
                                name="category"
                                defaultValue={filters.category ?? ''}
                                className="rounded-lg border border-slate-300 px-3 py-2"
                            >
                                <option value="">カテゴリすべて</option>
                                <option value="税務">税務</option>
                                <option value="福祉">福祉</option>
                                <option value="土木">土木</option>
                                <option value="環境">環境</option>
                                <option value="窓口">窓口</option>
                                <option value="庶務">庶務</option>
                            </select>

                            <select
                                name="status"
                                defaultValue={filters.status ?? ''}
                                className="rounded-lg border border-slate-300 px-3 py-2"
                            >
                                <option value="">ステータスすべて</option>
                                <option value="未着手">未着手</option>
                                <option value="対応中">対応中</option>
                                <option value="完了">完了</option>
                            </select>

                            <select
                                name="priority"
                                defaultValue={filters.priority ?? ''}
                                className="rounded-lg border border-slate-300 px-3 py-2"
                            >
                                <option value="">優先度すべて</option>
                                <option value="高">高</option>
                                <option value="中">中</option>
                                <option value="低">低</option>
                            </select>

                            <button
                                type="submit"
                                className="rounded-lg bg-slate-900 px-4 py-2 font-bold text-white hover:bg-slate-700"
                            >
                                検索する
                            </button>
                        </form>
                    </section>

                    <section className="mt-8 rounded-xl bg-white p-6 shadow">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900">引継ぎ事項一覧</h2>
                            <p className="text-sm text-slate-500">
                                登録・編集・削除・検索ができるCRUD画面
                            </p>
                        </div>

                        <div className="mt-5 overflow-x-auto">
                            <table className="w-full border-collapse text-left text-sm">
                                <thead>
                                    <tr className="border-b bg-slate-50 text-slate-600">
                                        <th className="px-4 py-3">業務名</th>
                                        <th className="px-4 py-3">カテゴリ</th>
                                        <th className="px-4 py-3">概要</th>
                                        <th className="px-4 py-3">優先度</th>
                                        <th className="px-4 py-3">ステータス</th>
                                        <th className="px-4 py-3">期限</th>
                                        <th className="px-4 py-3">操作</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {items.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                                                まだ引継ぎ事項が登録されていません。
                                            </td>
                                        </tr>
                                    ) : (
                                        items.map((item) => (
                                            <tr key={item.id} className="border-b hover:bg-slate-50">
                                                <td className="px-4 py-4 font-bold text-slate-900">
                                                    {item.title}
                                                </td>
                                                <td className="px-4 py-4">
                                                    {item.category ?? '-'}
                                                </td>
                                                <td className="max-w-xs px-4 py-4 text-slate-600">
                                                    {item.summary ?? '-'}
                                                </td>
                                                <td className="px-4 py-4">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${priorityStyle(item.priority)}`}>
                                                        {item.priority}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-4">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle(item.status)}`}>
                                                        {item.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-4">
                                                    {item.deadline ?? '-'}
                                                </td>
                                                <td className="px-4 py-4">
                                                    <div className="flex gap-2">
                                                        <Link
                                                            href={`/handover-items/${item.id}`}
                                                            className="rounded bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200"
                                                        >
                                                            詳細
                                                        </Link>
                                                        <Link
                                                            href={`/handover-items/${item.id}/edit`}
                                                            className="rounded bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-200"
                                                        >
                                                            編集
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(item.id)}
                                                            className="rounded bg-red-100 px-3 py-1 text-xs font-bold text-red-700 hover:bg-red-200"
                                                        >
                                                            削除
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}