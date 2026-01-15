import { getUser } from "@/actions/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Home() {
  const { user, error } = await getUser();

  // 認証済みの場合はダッシュボードへリダイレクト
  if (!error && user) {
    redirect("/dashboard");
  }

  // 未認証の場合はランディングページを表示
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-2xl space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">
            犬の散歩記録管理アプリ
          </h1>
          <p className="text-xl text-gray-600">
            愛犬の散歩記録を簡単に管理できます
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/login"
              className="rounded-md bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition-colors"
            >
              ログイン
            </Link>
            <Link
              href="/register"
              className="rounded-md border border-gray-300 bg-white px-6 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              新規登録
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">記録管理</h3>
            <p className="text-sm text-gray-600">
              散歩の日時、コース、メモを記録
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">履歴確認</h3>
            <p className="text-sm text-gray-600">
              過去の散歩記録を一覧で確認
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">簡単操作</h3>
            <p className="text-sm text-gray-600">
              シンプルで使いやすいインターフェース
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

