"use client";

import { useRouter } from "next/navigation";
import { signOut } from "@/actions/auth";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    const result = await signOut();
    
    if (result.error) {
      alert(result.error);
      setLoading(false);
    } else {
      router.push("/login");
      router.refresh();
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="px-4 py-2 text-sm text-white bg-red-600 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? "ログアウト中..." : "ログアウト"}
    </button>
  );
}


