import { getUser } from "@/actions/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const { user, error } = await getUser();

  // 認証状態をチェックしてリダイレクト
  if (error || !user) {
    // 未認証の場合はログインページへ
    redirect("/login");
  } else {
    // 認証済みの場合はダッシュボードへ
    redirect("/dashboard");
  }
}

