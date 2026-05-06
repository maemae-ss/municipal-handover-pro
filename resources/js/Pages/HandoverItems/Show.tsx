import { Head, Link } from '@inertiajs/react';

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

type Props = {
    item: HandoverItem;
};

export default function Show({ item }: Props) {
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

    const displayText = (value: string | null) => {
        return value && value.trim() !== '' ? value : '未入力';
    };

    return (
        <>
            <Head title={`${item.title} - 詳細`} />

            <div className="min-h-screen bg-slate-100">
                <header className="bg-slate-900 text-white">
                    <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
                        <div>
                            <h1 className="text-2xl font-bold">詳細確認</h1>
                            <p className="mt-1 text-sm text-slate-300">
                                登録した引継ぎ事項の内容を確認します。
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <Link
                                href={`/handover-items/${item.id}/edit`}
                                className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-white hover:bg-orange-600"
                            >
                                編集する
                            </Link>

                            <Link
                                href="/handover-items"
                                className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-200"
                            >
                                一覧へ戻る
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-5xl px-6 py-8">
                    <section className="rounded-xl bg-white p-6 shadow">
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
                            <div>
                                <p className="text-sm font-bold text-slate-500">業務名</p>
                                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                    {item.title}
                                </h2>
                            </div>

                            <div className="flex gap-2">
                                <span className={`rounded-full px-4 py-2 text-sm font-bold ${priorityStyle(item.priority)}`}>
                                    優先度：{item.priority}
                                </span>
                                <span className={`rounded-full px-4 py-2 text-sm font-bold ${statusStyle(item.status)}`}>
                                    {item.status}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 grid gap-5 md:grid-cols-2">
                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-sm font-bold text-slate-500">カテゴリ</p>
                                <p className="mt-2 text-slate-900">{displayText(item.category)}</p>
                            </div>

                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-sm font-bold text-slate-500">関係部署</p>
                                <p className="mt-2 text-slate-900">{displayText(item.related_department)}</p>
                            </div>

                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-sm font-bold text-slate-500">期限</p>
                                <p className="mt-2 text-slate-900">{displayText(item.deadline)}</p>
                            </div>

                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-sm font-bold text-slate-500">登録日時</p>
                                <p className="mt-2 text-slate-900">{new Date(item.created_at).toLocaleString('ja-JP')}</p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-5">
                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-sm font-bold text-slate-500">業務概要</p>
                                <p className="mt-2 whitespace-pre-wrap text-slate-900">
                                    {displayText(item.summary)}
                                </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-sm font-bold text-slate-500">注意点</p>
                                <p className="mt-2 whitespace-pre-wrap text-slate-900">
                                    {displayText(item.notes)}
                                </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-sm font-bold text-slate-500">年間スケジュール</p>
                                <p className="mt-2 whitespace-pre-wrap text-slate-900">
                                    {displayText(item.annual_schedule)}
                                </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 p-4">
                                <p className="text-sm font-bold text-slate-500">引継ぎメモ</p>
                                <p className="mt-2 whitespace-pre-wrap text-slate-900">
                                    {displayText(item.handover_memo)}
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="mt-8 rounded-xl border border-orange-200 bg-orange-50 p-6 shadow">
                        <h2 className="text-xl font-bold text-slate-900">
                            AI整形風 引継ぎ文
                        </h2>
                        <p className="mt-1 text-sm text-slate-600">
                            雑多なメモを、後任者が読みやすい引継ぎ文として整形した内容です。
                        </p>

                        <div className="mt-4 rounded-lg bg-white p-5">
                            <p className="whitespace-pre-wrap leading-7 text-slate-900">
                                {displayText(item.ai_summary)}
                            </p>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}