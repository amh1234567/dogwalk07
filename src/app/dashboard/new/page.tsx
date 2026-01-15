import { redirect } from "next/navigation";
import { getUser } from "@/actions/auth";
import WalkRecordForm from "@/components/features/walk/WalkRecordForm";
import Link from "next/link";
import { NewWalkRecordFormWrapper } from "@/components/features/walk/NewWalkRecordFormWrapper";

export default async function NewWalkRecordPage() {
  const { user, error } = await getUser();

  if (error || !user) {
    redirect("/login");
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
              <h1 className="text-xl font-semibold">新規犬の散歩記録</h1>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow p-6">
            <NewWalkRecordFormWrapper />
          </div>
        </div>
      </main>
    </div>
  );
}

