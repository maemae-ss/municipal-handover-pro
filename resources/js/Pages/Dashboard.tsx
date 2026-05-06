import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';

export default function Dashboard({ auth }: PageProps) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    ダッシュボード
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h1 className="text-2xl font-bold">
                                自治体業務 引継ぎ整理アプリ Pro
                            </h1>

                            <p className="mt-3 text-gray-600">
                                市役所の異動時に発生する引継ぎ情報を、カテゴリ・優先度・ステータスで整理するWebアプリです。
                            </p>

                            <Link
                                href="/handover-items"
                                className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-3 font-bold text-white hover:bg-slate-700"
                            >
                                引継ぎ事項一覧へ
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}