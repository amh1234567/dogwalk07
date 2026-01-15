"use client";

import { useState, useEffect } from "react";
import { createWalkRecord, updateWalkRecord } from "@/actions/walkRecords";
import type { WalkRecord } from "@/types/walkRecord";

interface WalkRecordFormProps {
  record?: WalkRecord;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function WalkRecordForm({
  record,
  onSuccess,
  onCancel,
}: WalkRecordFormProps) {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [course, setCourse] = useState("");
  const [memo, setMemo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isEditMode = !!record;

  useEffect(() => {
    if (record) {
      setDate(record.date);
      // start_timeをdatetime-local形式に変換
      if (record.start_time) {
        const dateTime = new Date(record.start_time);
        const localDateTime = new Date(
          dateTime.getTime() - dateTime.getTimezoneOffset() * 60000
        )
          .toISOString()
          .slice(0, 16);
        setStartTime(localDateTime);
      }
      setCourse(record.course || "");
      setMemo(record.memo || "");
    } else {
      // 新規作成時は今日の日付をデフォルトに
      const today = new Date().toISOString().split("T")[0];
      setDate(today);
      // 現在時刻をデフォルトに
      const now = new Date();
      const localDateTime = new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
      )
        .toISOString()
        .slice(0, 16);
      setStartTime(localDateTime);
    }
  }, [record]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!startTime) {
      setError("開始時刻を入力してください");
      setLoading(false);
      return;
    }

    // datetime-local形式をISO文字列に変換
    const startTimeISO = new Date(startTime).toISOString();

    try {
      if (isEditMode && record?.id) {
        const result = await updateWalkRecord(record.id, {
          date,
          start_time: startTimeISO,
          course: course.trim() || undefined,
          memo: memo.trim() || undefined,
        });

        if (result.error) {
          setError(result.error);
          setLoading(false);
        } else {
          onSuccess?.();
        }
      } else {
        const result = await createWalkRecord({
          date,
          start_time: startTimeISO,
          course: course.trim() || undefined,
          memo: memo.trim() || undefined,
        });

        if (result.error) {
          setError(result.error);
          setLoading(false);
        } else {
          // フォームをリセット
          const today = new Date().toISOString().split("T")[0];
          setDate(today);
          const now = new Date();
          const localDateTime = new Date(
            now.getTime() - now.getTimezoneOffset() * 60000
          )
            .toISOString()
            .slice(0, 16);
          setStartTime(localDateTime);
          setCourse("");
          setMemo("");
          onSuccess?.();
        }
      }
    } catch (err) {
      setError("エラーが発生しました");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="date" className="block text-sm font-medium mb-1">
          日付 <span className="text-red-500">*</span>
        </label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="start_time" className="block text-sm font-medium mb-1">
          開始時刻 <span className="text-red-500">*</span>
        </label>
        <input
          id="start_time"
          type="datetime-local"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="course" className="block text-sm font-medium mb-1">
          コース
        </label>
        <input
          id="course"
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="散歩したコースを入力してください（例：公園一周、河原沿いなど）"
        />
      </div>

      <div>
        <label htmlFor="memo" className="block text-sm font-medium mb-1">
          メモ
        </label>
        <textarea
          id="memo"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="散歩の感想や愛犬の様子、気づいたことなどをメモしてください"
        />
      </div>

      {error && (
        <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading
            ? isEditMode
              ? "更新中..."
              : "登録中..."
            : isEditMode
            ? "更新"
            : "登録"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            キャンセル
          </button>
        )}
      </div>
    </form>
  );
}
