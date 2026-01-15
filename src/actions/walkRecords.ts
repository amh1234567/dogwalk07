"use server";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { WalkRecord } from "@/types/walkRecord";

function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          // Next.js 16のcookies()はReadonlyRequestCookiesを返す
          // getAll()メソッドが存在することを確認
          if (cookieStore && typeof cookieStore.getAll === 'function') {
            return cookieStore.getAll();
          }
          // フォールバック: 空配列を返す
          return [];
        },
        setAll(cookiesToSet) {
          try {
            if (cookieStore && typeof cookieStore.set === 'function') {
              cookiesToSet.forEach(({ name, value, options }) => {
                cookieStore.set(name, value, options);
              });
            }
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  );
}

export async function createWalkRecord(data: {
  date: string;
  start_time: string;
  course?: string;
  memo?: string;
}) {
  const supabase = createClient();

  // ユーザー認証確認
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "認証が必要です" };
  }

  const { data, error } = await supabase
    .from("dogwalk07-table")
    .insert([
      {
        ...data,
        user_id: user.id,
      },
    ])
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/history");
  return { data };
}

export async function getWalkRecords() {
  const supabase = createClient();

  // ユーザー認証確認
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "認証が必要です" };
  }

  const { data, error } = await supabase
    .from("dogwalk07-table")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false });

  if (error) {
    return { error: error.message };
  }

  return { data };
}

export async function getWalkRecord(id: number) {
  const supabase = createClient();

  // ユーザー認証確認
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "認証が必要です" };
  }

  const { data, error } = await supabase
    .from("dogwalk07-table")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error) {
    return { error: error.message };
  }

  return { data };
}

export async function updateWalkRecord(
  id: number,
  data: {
    date: string;
    start_time: string;
    course?: string;
    memo?: string;
  }
) {
  const supabase = createClient();

  // ユーザー認証確認
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "認証が必要です" };
  }

  const { data: record, error: fetchError } = await supabase
    .from("dogwalk07-table")
    .select("user_id")
    .eq("id", id)
    .single();

  if (fetchError || !record) {
    return { error: "記録が見つかりません" };
  }

  if (record.user_id !== user.id) {
    return { error: "権限がありません" };
  }

  const { data, error } = await supabase
    .from("dogwalk07-table")
    .update(data)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/history");
  return { data };
}

export async function deleteWalkRecord(id: number) {
  const supabase = createClient();

  // ユーザー認証確認
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "認証が必要です" };
  }

  const { data: record, error: fetchError } = await supabase
    .from("dogwalk07-table")
    .select("user_id")
    .eq("id", id)
    .single();

  if (fetchError || !record) {
    return { error: "記録が見つかりません" };
  }

  if (record.user_id !== user.id) {
    return { error: "権限がありません" };
  }

  const { error } = await supabase
    .from("dogwalk07-table")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/history");
  return { success: true };
}
