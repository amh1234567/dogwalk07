"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteWalkRecord } from "@/actions/walkRecords";

interface DeleteButtonProps {
  recordId: number;
}

export function DeleteButton({ recordId }: DeleteButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const handleDelete = async () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }

    setLoading(true);
    const result = await deleteWalkRecord(recordId);

    if (result.error) {
      alert(result.error);
      setLoading(false);
      setConfirming(false);
    } else {
      router.refresh();
    }
  };

  const handleCancel = () => {
    setConfirming(false);
  };

  if (confirming) {
    return (
      <div className="flex items-center space-x-2">
        <button
          onClick={handleDelete}
          disabled={loading}
          className="px-3 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "削除中..." : "確定"}
        </button>
        <button
          onClick={handleCancel}
          disabled={loading}
          className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
        >
          キャンセル
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleDelete}
      className="px-3 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
    >
      削除
    </button>
  );
}


