"use client";

import { useRouter } from "next/navigation";
import WalkRecordForm from "./WalkRecordForm";

export function NewWalkRecordFormWrapper() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push("/dashboard/history");
    router.refresh();
  };

  const handleCancel = () => {
    router.push("/dashboard");
  };

  return (
    <WalkRecordForm onSuccess={handleSuccess} onCancel={handleCancel} />
  );
}


