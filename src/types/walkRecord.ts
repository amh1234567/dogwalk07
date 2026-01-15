export interface WalkRecord {
  id?: number; // int8 (bigint)
  user_id?: string; // uuid
  date: string; // date
  start_time: string; // timestamp (ISO string format)
  course?: string; // text
  memo?: string; // text
  created_at?: string; // timestamp
}



