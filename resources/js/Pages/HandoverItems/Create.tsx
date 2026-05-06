import { Head, Link, useForm } from '@inertiajs/react';

type FormData = {
    title: string;
    category: string;
    summary: string;
    notes: string;
    annual_schedule: string;
    related_department: string;
    priority: string;
    status: string;
    deadline: string;
    handover_memo: string;
    ai_summary: string;
};

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<FormData>({
        title: '',
        category: '税務',
        summary: '',
        notes: '',
        annual_schedule: '',
        related_department: '',
        priority: '中',
        status: '未着手',
        deadline: '',
        handover_memo: '',
        ai_summary: '',
    });

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/handover-items');
    };

    const generateLocalAiSummary = () => {
        const result = `【業務名】
${data.title || '未入力'}

【カテゴリ】
${data.category || '未入力'}

【業務概要】
${data.summary || '未入力'}

【注意点】
${data.notes || '未入力'}

【年間スケジュール】
${data.annual_schedule || '未入力'}

【関係部署】
${data.related_department || '未入力'}

【優先度・ステータス】
優先度：${data.priority}
ステータス：${data.status}

【後任者への引継ぎメモ】
${data.handover_memo || '未入力'}

【補足】
本件は、対応漏れや確認漏れを防ぐため、必要に応じて関係部署と連携しながら進めること。`;

        setData('ai_summary', result);
    };

    return (
        <>
            <Head title="新規登録 - 自治体業務 引継ぎ整理アプリ Pro" />

            <div className="min-h-screen bg-slate-100">
                <header className="bg-slate-900 text-white">
                    <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
                        <div>
                            <h1 className="text-2xl font-bold">新規登録</h1>
                            <p className="mt-1 text-sm text-slate-300">
                                市役所業務の引継ぎ事項を、後任者が確認しやすい形で登録します。
                            </p>
                        </div>

                        <Link
                            href="/handover-items"
                            className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-200"
                        >
                            一覧へ戻る
                        </Link>
                    </div>
                </header>

                <main className="mx-auto max-w-5xl px-6 py-8">
                    <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow">
                        <section>
                            <h2 className="text-xl font-bold text-slate-900">基本情報</h2>

                            <div className="mt-5 grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        業務名 <span className="text-red-500">必須</span>
                                    </label>
                                    <input
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                                        placeholder="例：住民税申告受付"
                                    />
                                    {errors.title && (
                                        <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        カテゴリ
                                    </label>
                                    <select
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                                    >
                                        <option value="税務">税務</option>
                                        <option value="福祉">福祉</option>
                                        <option value="土木">土木</option>
                                        <option value="環境">環境</option>
                                        <option value="窓口">窓口</option>
                                        <option value="庶務">庶務</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        関係部署
                                    </label>
                                    <input
                                        value={data.related_department}
                                        onChange={(e) => setData('related_department', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                                        placeholder="例：税務課、市民課、環境課"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        期限
                                    </label>
                                    <input
                                        type="date"
                                        value={data.deadline}
                                        onChange={(e) => setData('deadline', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        優先度
                                    </label>
                                    <select
                                        value={data.priority}
                                        onChange={(e) => setData('priority', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                                    >
                                        <option value="高">高</option>
                                        <option value="中">中</option>
                                        <option value="低">低</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        ステータス
                                    </label>
                                    <select
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                                    >
                                        <option value="未着手">未着手</option>
                                        <option value="対応中">対応中</option>
                                        <option value="完了">完了</option>
                                    </select>
                                </div>
                            </div>
                        </section>

                        <section className="mt-8">
                            <h2 className="text-xl font-bold text-slate-900">業務内容</h2>

                            <div className="mt-5 space-y-5">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        業務概要
                                    </label>
                                    <textarea
                                        value={data.summary}
                                        onChange={(e) => setData('summary', e.target.value)}
                                        className="mt-2 h-24 w-full rounded-lg border border-slate-300 px-3 py-2"
                                        placeholder="例：住民税申告の受付、必要書類の確認、申告内容の聞き取りを行う。"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        注意点
                                    </label>
                                    <textarea
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        className="mt-2 h-24 w-full rounded-lg border border-slate-300 px-3 py-2"
                                        placeholder="例：扶養や所得の確認漏れに注意。必要書類が不足している場合は後日提出案内を行う。"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        年間スケジュール
                                    </label>
                                    <textarea
                                        value={data.annual_schedule}
                                        onChange={(e) => setData('annual_schedule', e.target.value)}
                                        className="mt-2 h-24 w-full rounded-lg border border-slate-300 px-3 py-2"
                                        placeholder="例：1月〜3月に申告受付、6月に通知確認、繁忙期は窓口対応を優先。"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700">
                                        引継ぎメモ
                                    </label>
                                    <textarea
                                        value={data.handover_memo}
                                        onChange={(e) => setData('handover_memo', e.target.value)}
                                        className="mt-2 h-28 w-full rounded-lg border border-slate-300 px-3 py-2"
                                        placeholder="例：口頭で補足したい内容、後任者が最初に確認すべきこと、未完了事項など。"
                                    />
                                </div>
                            </div>
                        </section>

                        <section className="mt-8 rounded-xl border border-orange-200 bg-orange-50 p-5">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">
                                        AI整形風 引継ぎ文
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-600">
                                        入力内容をもとに、後任者向けの引継ぎ文として整形します。
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={generateLocalAiSummary}
                                    className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-white hover:bg-orange-600"
                                >
                                    引継ぎ文を整形
                                </button>
                            </div>

                            <textarea
                                value={data.ai_summary}
                                onChange={(e) => setData('ai_summary', e.target.value)}
                                className="mt-4 h-64 w-full rounded-lg border border-orange-200 bg-white px-3 py-2"
                                placeholder="ここに整形後の引継ぎ文が表示されます。"
                            />
                        </section>

                        <div className="mt-8 flex justify-end gap-3">
                            <Link
                                href="/handover-items"
                                className="rounded-lg border border-slate-300 px-5 py-3 font-bold text-slate-700 hover:bg-slate-100"
                            >
                                キャンセル
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-slate-900 px-5 py-3 font-bold text-white hover:bg-slate-700 disabled:opacity-50"
                            >
                                登録する
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </>
    );
}