"use client";
import { useParams, useRouter } from "next/navigation";
import { users } from "../../../users/index";
import Header from "../../../components/header";
import UserDetail from "../../../components/user-detail";

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const user = users.find((u) => u.id === id);

  return (
    <>
      <Header />
      <main className="p-4 max-w-xl mx-auto">
        <button
          className="mb-4 text-blue-600 hover:underline"
          onClick={() => router.back()}
        >
          ← Back to User List
        </button>
        {user ? (
          <UserDetail user={user} />
        ) : (
          <div className="bg-red-50 text-red-700 rounded p-4 shadow text-center">
            User not found.
          </div>
        )}
      </main>
    </>
  );
}