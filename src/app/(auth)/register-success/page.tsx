import Link from "next/link";

export default function RegisterSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-lg shadow-md text-center">
        <div className="space-y-4">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-center">登録が完了しました</h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              愛犬の散歩記録管理を始める準備ができました。
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-md p-4 text-left">
            <p className="text-sm text-blue-800">
              <strong>次のステップ:</strong>
            </p>
            <p className="text-sm text-blue-700 mt-2">
              登録時にご入力いただいたメールアドレスに確認メールを送信しました。
              メール内のリンクをクリックして、メールアドレスを確認してください。
            </p>
          </div>

          <div className="text-sm text-gray-600">
            <p>メールが届かない場合:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-left">
              <li>迷惑メールフォルダを確認してください</li>
              <li>メールアドレスが正しいか確認してください</li>
              <li>数分待ってから再度お試しください</li>
            </ul>
          </div>

          <div className="space-y-3">
            <Link
              href="/login"
              className="block w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 text-center"
            >
              ログインページへ
            </Link>
            <Link
              href="/"
              className="block w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 text-center"
            >
              トップページへ戻る
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

