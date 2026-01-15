import { getUser } from "@/actions/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LogoutButton } from "@/components/features/auth/LogoutButton";

export default async function DashboardPage() {
  const { user, error } = await getUser();

  if (error || !user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">犬の散歩記録ダッシュボード</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user.email}</span>
              <LogoutButton />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">ようこそ、犬の散歩記録管理へ</h2>
            <div className="space-y-4">
              <div>
                <p className="text-gray-600 mb-2">アカウント情報</p>
                <div className="bg-gray-50 p-4 rounded-md">
                  <p className="text-sm">
                    <span className="font-medium">メールアドレス:</span> {user.email}
                  </p>
                  <p className="text-sm mt-2">
                    <span className="font-medium">ユーザーID:</span> {user.id}
                  </p>
                  <p className="text-sm mt-2">
                    <span className="font-medium">認証日時:</span>{" "}
                    {user.created_at
                      ? new Date(user.created_at).toLocaleString("ja-JP")
                      : "不明"}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-2">クイックアクション</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link
                    href="/dashboard/new"
                    className="block p-4 border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <h4 className="font-medium">新しい散歩記録</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      愛犬の散歩記録を追加
                    </p>
                  </Link>
                  <Link
                    href="/dashboard/history"
                    className="block p-4 border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <h4 className="font-medium">散歩記録履歴</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      過去の散歩記録を確認
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

