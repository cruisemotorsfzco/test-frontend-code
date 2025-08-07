import { useEffect, useState } from "react";

type UserDetailProps = {
  user: { id: string; name: string; email: string };
};

const UserDetail = ({ user }: UserDetailProps) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, [user.id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center bg-white rounded-lg shadow p-6 min-h-[180px]">
        <svg className="animate-spin h-10 w-10 text-blue-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
        <span className="text-blue-700 font-semibold">Loading user details...</span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">{user.name}</h2>
      <div className="mb-2">
        <span className="font-semibold">ID:</span> {user.id}
      </div>
      <div className="mb-2">
        <span className="font-semibold">Email:</span> {user.email}
      </div>
    </div>
  );
};

export default UserDetail;