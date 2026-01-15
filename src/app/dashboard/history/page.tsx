import { redirect } from "next/navigation";
import { getUser } from "@/actions/auth";
import { getWalkRecords, deleteWalkRecord } from "@/actions/walkRecords";
import Link from "next/link";
import { DeleteButton } from "@/components/features/walk/DeleteButton";

export default async function HistoryPage() {
  const { user, error } = await getUser();

  if (error || !user) {
    redirect("/login");
  }

  const { data: records, error: recordsError } = await getWalkRecords();

  if (recordsError) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-800">エラー: {recordsError}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-gray-900"
              >
                ← ダッシュボード
              </Link>
              <h1 className="text-xl font-semibold">犬の散歩記録履歴</h1>
            </div>
            <div className="flex items-center">
              <Link
                href="/dashboard/new"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                新しい記録を追加
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {!records || records.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-600 mb-4">まだ散歩記録がありません</p>
              <Link
                href="/dashboard/new"
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                最初の散歩記録を作成
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {records.map((record) => {
                const startTime = record.start_time
                  ? new Date(record.start_time).toLocaleString("ja-JP", {
                      year: "numeric",
                      month: "2-digit",
                      day: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "-";

                return (
                  <div
                    key={record.id}
                    className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 mb-2">
                          <h3 className="text-lg font-semibold">
                            {new Date(record.date).toLocaleDateString("ja-JP", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              weekday: "short",
                            })}
                          </h3>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>
                            <span className="font-medium">開始時刻:</span>{" "}
                            {startTime}
                          </p>
                          {record.course && (
                            <p>
                              <span className="font-medium">コース:</span>{" "}
                              {record.course}
                            </p>
                          )}
                          {record.memo && (
                            <p className="mt-2">
                              <span className="font-medium">メモ:</span>{" "}
                              {record.memo}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link
                          href={`/dashboard/edit/${record.id}`}
                          className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
                        >
                          編集
                        </Link>
                        <DeleteButton recordId={record.id!} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

